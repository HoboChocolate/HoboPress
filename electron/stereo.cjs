// Turns two photos into a 3D photo by asking Stereogram Studio, which already
// knows how to line them up and measure depth. HoboPress only starts it and
// reads what it leaves behind. No Electron code here, so Node can test it.
const fs = require('fs/promises')
const os = require('os')
const path = require('path')
const { spawn } = require('child_process')

const FILES = { left: ['left.jpg', 'image/jpeg'], right: ['right.jpg', 'image/jpeg'], depthLeft: ['depth-left.png', 'image/png'], depthRight: ['depth-right.png', 'image/png'] }

const python = (dir) => (process.platform === 'win32' ? path.join(dir, '.venv', 'Scripts', 'python.exe') : path.join(dir, '.venv', 'bin', 'python'))
const read = (f) => fs.readFile(f, 'utf8').catch(() => '')

/** Is Stereogram Studio in this folder, and ready? A plain problem, or null. */
async function studioProblem(dir) {
  const cli = await read(path.join(dir, 'stereostudio', 'cli.py'))
  if (!cli) return 'Stereogram Studio is not in that folder.'
  if (!cli.includes('"press"')) return 'Your copy of Stereogram Studio is older than its 3D photo feature. Update it, then try again.'
  if (!(await fs.access(python(dir)).then(() => true, () => false))) return 'Stereogram Studio has not been set up yet. Start it once by itself, then try again.'
  return null
}

/** The first folder that works; otherwise the most useful problem. */
async function findStudio(places) {
  let problem = null
  for (const dir of places) {
    const p = await studioProblem(dir)
    if (!p) return { dir, problem: null }
    if (!problem && !p.includes('not in that folder')) problem = p
  }
  return { dir: null, problem: problem || 'HoboPress could not find Stereogram Studio on this computer.' }
}

/**
 * Makes a 3D photo. `first` is 'left', 'right' or null (work it out).
 * Returns the pictures and measurements; `job.cancel()` stops it.
 */
function makeStereo({ dir, photos, first, onStep = () => {}, command }) {
  const [cmd, ...pre] = command || [python(dir), '-m', 'stereostudio.cli']
  let child
  let cancelled = false
  const run = async () => {
    const out = await fs.mkdtemp(path.join(os.tmpdir(), 'hobopress-3d-'))
    try {
      const done = await new Promise((resolve, reject) => {
        // "--" keeps a photo whose name starts with a dash from being read as an option.
        child = spawn(cmd, [...pre, 'press', '-o', out, ...(first ? ['--first', first] : []), '--', ...photos], { cwd: dir, stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true })
        const timer = setTimeout(() => child.kill(), 180000)
        let line = ''
        let errors = ''
        let result = null
        child.stdout.setEncoding('utf8')
        child.stdout.on('data', (chunk) => {
          line += chunk
          const parts = line.split('\n')
          line = parts.pop()
          for (const p of parts) {
            let msg
            try {
              msg = JSON.parse(p)
            } catch {
              continue
            }
            if (msg.step) onStep(msg.step)
            else if (msg.done || msg.error) result = msg
          }
        })
        child.stderr.on('data', (d) => (errors = (errors + d).slice(-2000)))
        child.on('error', (err) => {
          clearTimeout(timer)
          reject(new Error(`Stereogram Studio would not start (${err.message}).`))
        })
        child.on('close', () => {
          clearTimeout(timer)
          if (cancelled) reject(Object.assign(new Error('Stopped.'), { cancelled: true }))
          else if (result?.done) resolve(result.done)
          else reject(new Error(result?.error || `Stereogram Studio stopped unexpectedly. ${errors.trim().split('\n').pop()}`.trim()))
        })
      })
      const pics = {}
      for (const [key, [name, type]] of Object.entries(FILES)) pics[key] = `data:${type};base64,${(await fs.readFile(path.join(out, name))).toString('base64')}`
      return { ...done, ...pics }
    } finally {
      await fs.rm(out, { recursive: true, force: true })
    }
  }
  return {
    result: run(),
    cancel() {
      cancelled = true
      child?.kill()
    },
  }
}

module.exports = { findStudio, studioProblem, makeStereo }
