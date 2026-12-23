// "Publish to Family": puts a finished newsletter into the website's folder,
// adds a news post, and sends it to GitHub, which updates the site.
//
// Nothing here knows any passwords. It uses the same git sign-in you already
// use for the website folder. No Electron code lives in this file, so it can
// be tested with plain Node (see test/publish.test.cjs).
const fs = require('fs/promises')
const path = require('path')
const { execFile } = require('child_process')

const SITE_URL = 'https://hobochocolate.com'
const BRANCH = 'main'
// Cloudflare won't take a single file bigger than 25 MiB.
const MAX_FILE = 25 * 1024 * 1024

const FOLDER_OK = /^\d{4}-\d{2}-\d{2}-[a-z0-9-]+$/
const IMAGE_OK = /^photo-\d+(-3d-(left|right|depthLeft|depthRight))?\.(jpg|png|gif|webp|svg)$/

const exists = (p) => fs.access(p).then(() => true, () => false)
const familyDir = (site) => path.join(site, 'public', 'family')
const newsPath = (site) => path.join(familyDir(site), 'news.json')

const slugify = (s) =>
  (s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60).replace(/-$/, '') || 'newsletter'
const folderFor = (date, title) => `${date}-${slugify(title)}`

function git(cwd, args) {
  return new Promise((resolve, reject) => {
    execFile(
      'git',
      args,
      {
        cwd,
        timeout: 120000,
        maxBuffer: 10 * 1024 * 1024,
        // Fail with a message instead of waiting forever for a password
        // in a window nobody can see.
        env: { ...process.env, GIT_TERMINAL_PROMPT: '0', GIT_SSH_COMMAND: process.env.GIT_SSH_COMMAND || 'ssh -o BatchMode=yes' },
      },
      (err, stdout, stderr) => {
        if (!err) return resolve(stdout.trim())
        const e = new Error((stderr || stdout || err.message).trim())
        e.git = args[0]
        reject(e)
      },
    )
  })
}

/** Is this folder really the website? Returns a plain-English problem, or null. */
async function siteProblem(site) {
  if (!site) return 'Choose your website folder first.'
  if (!(await exists(path.join(site, '.git')))) return 'That folder is not connected to GitHub (there is no .git inside it).'
  if (!(await exists(newsPath(site)))) return 'That folder has no public/family/news.json, so it does not look like the website.'
  return null
}

/** owner/name from a GitHub address, or null. */
function repoFromUrl(url) {
  const m = /github\.com[:/]+([^/\s]+)\/([^/\s]+?)(?:\.git)?\/?$/i.exec(url || '')
  return m ? `${m[1]}/${m[2]}` : null
}

/**
 * Family news should only ever be seen by family. Before anything goes out,
 * look at the site the way a stranger would:
 *   1. Can a stranger read the site's files on GitHub?
 *   2. Can a stranger open /family without signing in?
 * state: 'ok' | 'bad' (stop) | 'unknown' (could not tell)
 */
async function privacyCheck(site, fetchFn = fetch) {
  const out = []
  const get = (url) => fetchFn(url, { redirect: 'manual', cache: 'no-store', signal: AbortSignal.timeout(15000), headers: { 'User-Agent': 'HoboPress' } })

  const repo = repoFromUrl(await git(site, ['config', '--get', 'remote.origin.url']).catch(() => ''))
  if (!repo) out.push({ id: 'repo', state: 'unknown', text: "Could not tell where the website's files are kept online." })
  else {
    try {
      const { status } = await get(`https://api.github.com/repos/${repo}`)
      if (status === 200) out.push({ id: 'repo', state: 'bad', text: `Your website's GitHub project (${repo}) is public, so anyone could read this newsletter there. Make it private first.` })
      else if (status === 404) out.push({ id: 'repo', state: 'ok', text: 'The website files on GitHub are private.' })
      else out.push({ id: 'repo', state: 'unknown', text: 'GitHub did not say whether the website files are private.' })
    } catch {
      out.push({ id: 'repo', state: 'unknown', text: 'Could not reach GitHub to check that the website files are private.' })
    }
  }

  // The front page and a file behind it, since a rule can cover one and miss the other.
  const doors = []
  for (const page of ['/family', '/family/news.json']) {
    try {
      const res = await get(SITE_URL + page)
      const to = res.headers.get('location') || ''
      if (res.status === 200) doors.push('open')
      else if ((res.status >= 300 && res.status < 400 && /^https:\/\/[^/]+\.cloudflareaccess\.com\//i.test(to)) || res.status === 401 || res.status === 403) doors.push('locked')
      else doors.push('unknown')
    } catch {
      doors.push('unknown')
    }
  }
  if (doors.includes('open')) out.push({ id: 'login', state: 'bad', text: 'Your family pages open without signing in. Turn Cloudflare Access back on for /family first.' })
  else if (doors.every((d) => d === 'locked')) out.push({ id: 'login', state: 'ok', text: 'The family pages ask people to sign in.' })
  else out.push({ id: 'login', state: 'unknown', text: 'Could not tell whether the family pages ask people to sign in. Are you connected to the internet?' })
  return out
}

/** Writes the newsletter's files into an empty folder (used for the preview). */
async function writeIssue(dir, { html, images, pdf }) {
  await fs.rm(dir, { recursive: true, force: true })
  await fs.mkdir(path.join(dir, 'img'), { recursive: true })
  const files = [['newsletter.html', Buffer.from(html, 'utf8')]]
  for (const im of images || []) {
    if (!IMAGE_OK.test(im.name)) throw new Error('A photo had a file name HoboPress did not expect.')
    files.push([path.join('img', im.name), Buffer.from(im.base64, 'base64')])
  }
  if (pdf) files.push(['newsletter.pdf', pdf])
  for (const [name, data] of files) {
    if (data.length > MAX_FILE) throw new Error(`${name} is ${(data.length / 1048576).toFixed(1)} MB. The website can't take a file over 25 MB, so try fewer or smaller photos${name.endsWith('.pdf') ? ', or leave out the PDF' : ''}.`)
    await fs.writeFile(path.join(dir, name), data)
  }
  return files.reduce((n, [, d]) => n + d.length, 0)
}

/** Adds this issue's post to the news, or replaces it when publishing again. */
function mergePost(news, { folder, date, title, body, hasPdf }) {
  const base = `newsletters/${folder}/`
  const links = [{ label: 'LOAD "NEWSLETTER",8,1', href: `${base}newsletter.html` }]
  if (hasPdf) links.push({ label: 'LOAD "NEWSLETTER.PDF",8,1', href: `${base}newsletter.pdf` })
  const posts = Array.isArray(news?.posts) ? [...news.posts] : []
  const i = posts.findIndex((p) => Array.isArray(p?.links) && p.links.some((l) => String(l?.href || '').startsWith(base)))
  if (i >= 0) {
    // Keep any links or photos that were added to the post by hand.
    const extra = posts[i].links.filter((l) => !String(l?.href || '').startsWith(base))
    posts[i] = { ...posts[i], date, title, body, links: [...links, ...extra] }
  } else posts.unshift({ date, title, body, links, photos: [] })
  return { ...news, posts }
}

function explainGit(err) {
  const m = err.message || ''
  if (/could not resolve host|unable to access|timed out|network is unreachable/i.test(m)) return 'Could not reach GitHub. Check your internet connection and try again.'
  if (/could not read username|authentication failed|permission denied|publickey|403/i.test(m)) return "GitHub did not accept this computer's sign-in. Try 'git push' once in a Terminal inside the website folder, then publish again."
  if (/tell me who you are|empty ident/i.test(m)) return 'Git does not know your name on this computer yet. Set it once in a Terminal with git config --global user.name and user.email.'
  if (/not possible to fast-forward|non-fast-forward|fetch first|diverg/i.test(m)) return 'The website folder and GitHub have different changes. Bring the website folder up to date, then publish again.'
  if (/would be overwritten/i.test(m)) return 'The website folder has unsaved changes that clash with newer ones on GitHub. Save or undo those, then publish again.'
  return m.split('\n').slice(-3).join(' ')
}

/**
 * Copies the previewed issue into the website, updates the news and pushes.
 * Only this issue's folder and news.json are ever committed, so half-finished
 * work elsewhere in the website folder is left alone.
 */
async function publishIssue({ site, staged, folder, date, title, body, fetchFn }) {
  if (!FOLDER_OK.test(folder)) throw new Error('That date or title will not work as a web address.')
  const problem = await siteProblem(site)
  if (problem) throw new Error(problem)
  const checks = await privacyCheck(site, fetchFn)
  const bad = checks.find((c) => c.state !== 'ok')
  if (bad) throw new Error(`Nothing was published. ${bad.text}`)

  const rel = ['public/family/newsletters/' + folder, 'public/family/news.json']
  const on = await git(site, ['rev-parse', '--abbrev-ref', 'HEAD'])
  if (on !== BRANCH) throw new Error(`The website folder is on "${on}" instead of "${BRANCH}". Switch it back, then publish again.`)
  if (await git(site, ['status', '--porcelain', '--', 'public/family/news.json'])) throw new Error('news.json in the website folder has changes that were never saved to GitHub. Commit or undo those first, so they are not mixed in.')
  try {
    await git(site, ['pull', '--quiet', '--ff-only', 'origin', BRANCH])
  } catch (err) {
    throw new Error(`Nothing was published. ${explainGit(err)}`)
  }
  // Commits made here earlier would go online along with the newsletter.
  const waiting = await git(site, ['log', '--format=%s', `origin/${BRANCH}..HEAD`])
  const others = waiting.split('\n').filter((s) => s && !s.startsWith('Family newsletter: '))
  if (others.length) throw new Error(`The website folder has other changes waiting to go online ("${others[0]}"${others.length > 1 ? ` and ${others.length - 1} more` : ''}). Push those first, then publish again.`)

  const target = path.join(familyDir(site), 'newsletters', folder)
  let news
  try {
    news = JSON.parse(await fs.readFile(newsPath(site), 'utf8'))
  } catch {
    throw new Error('news.json in the website folder has a typo in it (often a missing comma), so HoboPress left it alone.')
  }
  const isUpdate = await exists(target)
  const hasPdf = await exists(path.join(staged, 'newsletter.pdf'))
  let committed = false
  try {
    await fs.rm(target, { recursive: true, force: true })
    await fs.cp(staged, target, { recursive: true })
    await fs.writeFile(newsPath(site), JSON.stringify(mergePost(news, { folder, date, title, body, hasPdf }), null, 2) + '\n')
    await git(site, ['add', '-A', '--', ...rel])
    if (await git(site, ['diff', '--cached', '--name-only', '--', ...rel])) {
      await git(site, ['commit', '--quiet', '-m', `Family newsletter: ${title}`, '--', ...rel])
    }
    committed = true
    await git(site, ['push', '--quiet', 'origin', BRANCH])
  } catch (err) {
    if (!committed) {
      // Put both back the way they were.
      await git(site, ['reset', '--quiet', '--', ...rel]).catch(() => {})
      await fs.rm(target, { recursive: true, force: true })
      await git(site, ['checkout', '--quiet', '--', rel[1]]).catch(() => {})
      if (isUpdate) await git(site, ['checkout', '--quiet', '--', rel[0]]).catch(() => {})
      throw new Error(`Nothing was published. ${explainGit(err)}`)
    }
    const e = new Error(`The newsletter is saved in your website folder but is not online yet. ${explainGit(err)}`)
    e.saved = true // so trying again later updates this issue
    throw e
  }
  return { folder, isUpdate, url: `${SITE_URL}/family/newsletters/${folder}/newsletter.html`, newsUrl: `${SITE_URL}/family/news` }
}

const issueExists = (site, folder) => exists(path.join(familyDir(site), 'newsletters', folder))

module.exports = { issueExists, SITE_URL, FOLDER_OK, folderFor, slugify, repoFromUrl, siteProblem, privacyCheck, writeIssue, mergePost, publishIssue, explainGit }
