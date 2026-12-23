// Run with: npm test
// Uses throwaway folders and a pretend GitHub, so nothing real is touched.
const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('fs')
const os = require('os')
const path = require('path')
const { execFileSync } = require('child_process')
const pub = require('../electron/publish.cjs')

const reply = (status, location) => ({ status, headers: { get: (h) => (h === 'location' ? location || null : null) } })
const web = ({ repo = 404, family = [302, 'https://team.cloudflareaccess.com/cdn-cgi/access/login/x'], news = family } = {}) => async (url) =>
  url.includes('api.github.com') ? reply(repo) : url.endsWith('news.json') ? reply(...news) : reply(...family)

function world(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'hobo-'))
  t.after(() => fs.rmSync(root, { recursive: true, force: true }))
  const origin = path.join(root, 'origin.git'), site = path.join(root, 'site')
  const git = (cwd, ...a) => execFileSync('git', a, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim()
  git(root, 'init', '-q', '--bare', '-b', 'main', origin)
  git(root, 'clone', '-q', origin, site)
  git(site, 'checkout', '-q', '-B', 'main')
  git(site, 'config', 'user.name', 'Test'); git(site, 'config', 'user.email', 't@example.com')
  fs.mkdirSync(path.join(site, 'public/family/newsletters'), { recursive: true })
  fs.writeFileSync(path.join(site, 'public/family/news.json'), JSON.stringify({ posts: [{ date: '2026-01-01', title: 'OLD', body: '', photos: [] }] }, null, 2) + '\n')
  fs.writeFileSync(path.join(site, 'public/index.html'), 'hello')
  git(site, 'add', '-A'); git(site, 'commit', '-qm', 'start'); git(site, 'push', '-q', 'origin', 'main')
  // Looks like GitHub to HoboPress, but really goes to the folder above.
  const fake = 'https://github.com/Someone/site.git'
  git(site, 'config', `url.${origin}.insteadOf`, fake)
  git(site, 'config', 'remote.origin.url', fake)
  return { root, origin, site, git, staged: path.join(root, 'staged') }
}
const issue = (w, extra = {}) => ({ site: w.site, staged: w.staged, folder: '2026-12-25-christmas', date: '2026-12-25', title: 'Christmas', body: 'Hi', ...extra })
const stage = (w, html = '<p>v1</p>', images = [{ name: 'photo-01.jpg', base64: 'aGk=' }], pdf = Buffer.from('pdf')) => pub.writeIssue(w.staged, { html, images, pdf })
const online = (w, file) => w.git(w.origin, 'show', `main:${file}`)

test('reads the GitHub project name from any address style', () => {
  for (const u of ['https://github.com/A/b_c.git', 'https://github.com/A/b_c', 'git@github.com:A/b_c.git', 'ssh://git@github.com/A/b_c.git']) assert.equal(pub.repoFromUrl(u), 'A/b_c')
  assert.equal(pub.repoFromUrl('/some/folder'), null)
})

test('makes safe folder names', () => {
  assert.equal(pub.folderFor('2026-12-25', "Mom's Garden: ../../ Issue #2!"), '2026-12-25-mom-s-garden-issue-2')
  assert.ok(pub.FOLDER_OK.test(pub.folderFor('2026-12-25', '🎄🎄')))
  assert.ok(!pub.FOLDER_OK.test('../evil'))
})

test('publishes an issue and adds a news post', async (t) => {
  const w = world(t)
  await stage(w)
  const res = await pub.publishIssue({ ...issue(w), fetchFn: web() })
  assert.equal(res.isUpdate, false)
  assert.equal(online(w, 'public/family/newsletters/2026-12-25-christmas/newsletter.html'), '<p>v1</p>')
  assert.equal(online(w, 'public/family/newsletters/2026-12-25-christmas/img/photo-01.jpg'), 'hi')
  const { posts } = JSON.parse(online(w, 'public/family/news.json'))
  assert.deepEqual(posts.map((p) => p.title), ['Christmas', 'OLD'])
  assert.equal(posts[0].links.length, 2)
})

test('publishing again updates the same post, drops old photos and keeps links added by hand', async (t) => {
  const w = world(t)
  await stage(w)
  await pub.publishIssue({ ...issue(w), fetchFn: web() })
  const f = path.join(w.site, 'public/family/news.json')
  const news = JSON.parse(fs.readFileSync(f))
  news.posts[0].links.push({ label: 'VIDEO', href: 'https://example.com/v' })
  fs.writeFileSync(f, JSON.stringify(news, null, 2) + '\n')
  w.git(w.site, 'commit', '-qam', 'by hand'); w.git(w.site, 'push', '-q', 'origin', 'main')
  await stage(w, '<p>v2</p>', [], null)
  const res = await pub.publishIssue({ ...issue(w, { title: 'Christmas!' }), fetchFn: web() })
  assert.equal(res.isUpdate, true)
  const { posts } = JSON.parse(online(w, 'public/family/news.json'))
  assert.equal(posts.length, 2)
  assert.equal(posts[0].title, 'Christmas!')
  assert.deepEqual(posts[0].links.map((l) => l.label), ['LOAD "NEWSLETTER",8,1', 'VIDEO'])
  assert.throws(() => online(w, 'public/family/newsletters/2026-12-25-christmas/img/photo-01.jpg'))
})

for (const [name, opts, says] of [
  ['the website files are public', { repo: 200 }, /is public/],
  ['the family page is open', { family: [200] }, /without signing in/],
  ['only the news file is open', { news: [200] }, /without signing in/],
  ['a redirect goes somewhere else', { family: [302, 'https://hobochocolate.com/family/'] }, /Could not tell/],
  ['a look-alike sign-in address is used', { family: [302, 'https://evil.example/?x=.cloudflareaccess.com/'] }, /Could not tell/],
  ['GitHub will not say', { repo: 403 }, /did not say/],
])
  test(`refuses to publish when ${name}`, async (t) => {
    const w = world(t)
    await stage(w)
    const before = w.git(w.origin, 'rev-parse', 'main')
    await assert.rejects(pub.publishIssue({ ...issue(w), fetchFn: web(opts) }), says)
    assert.equal(w.git(w.origin, 'rev-parse', 'main'), before)
    assert.equal(w.git(w.site, 'status', '--porcelain'), '')
  })

test('refuses when the internet is down', async (t) => {
  const w = world(t)
  await stage(w)
  await assert.rejects(pub.publishIssue({ ...issue(w), fetchFn: async () => { throw new Error('offline') } }), /Nothing was published/)
})

test('leaves other half-finished website work alone', async (t) => {
  const w = world(t)
  await stage(w)
  fs.writeFileSync(path.join(w.site, 'public/index.html'), 'half finished')
  fs.writeFileSync(path.join(w.site, 'public/new.html'), 'staged')
  w.git(w.site, 'add', 'public/new.html')
  await pub.publishIssue({ ...issue(w), fetchFn: web() })
  assert.equal(online(w, 'public/index.html'), 'hello')
  assert.throws(() => online(w, 'public/new.html'))
  assert.equal(fs.readFileSync(path.join(w.site, 'public/index.html'), 'utf8'), 'half finished')
})

test('will not send other waiting changes online', async (t) => {
  const w = world(t)
  await stage(w)
  w.git(w.site, 'commit', '-q', '--allow-empty', '-m', 'secret plan')
  await assert.rejects(pub.publishIssue({ ...issue(w), fetchFn: web() }), /secret plan/)
})

test('a failed upload can simply be tried again', async (t) => {
  const w = world(t)
  await stage(w)
  const hook = path.join(w.origin, 'hooks/pre-receive')
  fs.writeFileSync(hook, '#!/bin/sh\nexit 1\n', { mode: 0o755 })
  await assert.rejects(pub.publishIssue({ ...issue(w), fetchFn: web() }), (e) => e.saved && /not online yet/.test(e.message))
  fs.rmSync(hook)
  await pub.publishIssue({ ...issue(w), fetchFn: web() })
  assert.equal(JSON.parse(online(w, 'public/family/news.json')).posts.length, 2)
})

test('picks up newer changes from GitHub first', async (t) => {
  const w = world(t)
  await stage(w)
  const other = path.join(w.root, 'other')
  w.git(w.root, 'clone', '-q', w.origin, other)
  fs.writeFileSync(path.join(other, 'public/index.html'), 'newer')
  w.git(other, '-c', 'user.name=x', '-c', 'user.email=x@x', 'commit', '-qam', 'phone edit'); w.git(other, 'push', '-q')
  await pub.publishIssue({ ...issue(w), fetchFn: web() })
  assert.equal(online(w, 'public/index.html'), 'newer')
})

test('puts everything back if saving fails part way', async (t) => {
  const w = world(t)
  await stage(w)
  fs.writeFileSync(path.join(w.site, '.git/hooks/pre-commit'), '#!/bin/sh\nexit 1\n', { mode: 0o755 })
  await assert.rejects(pub.publishIssue({ ...issue(w), fetchFn: web() }), /Nothing was published/)
  assert.equal(w.git(w.site, 'status', '--porcelain'), '')
})

test('stops on the wrong branch, a broken news file, or unsaved news', async (t) => {
  const w = world(t)
  await stage(w)
  w.git(w.site, 'checkout', '-qb', 'tryout')
  await assert.rejects(pub.publishIssue({ ...issue(w), fetchFn: web() }), /tryout/)
  w.git(w.site, 'checkout', '-q', 'main')
  fs.writeFileSync(path.join(w.site, 'public/family/news.json'), '{ "posts": [ oops ]')
  await assert.rejects(pub.publishIssue({ ...issue(w), fetchFn: web() }), /never saved/)
  w.git(w.site, 'commit', '-qam', 'typo'); w.git(w.site, 'push', '-q', 'origin', 'main')
  await assert.rejects(pub.publishIssue({ ...issue(w), fetchFn: web() }), /typo/)
})

test('refuses files too big for the website, and odd file names', async (t) => {
  const w = world(t)
  await assert.rejects(stage(w, 'x', [], Buffer.alloc(26 * 1024 * 1024)), /26\.0 MB/)
  await assert.rejects(stage(w, 'x', [{ name: '../../evil.jpg', base64: '' }]), /did not expect/)
})
