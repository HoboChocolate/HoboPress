// Run with: npm test. Uses a stand-in for Stereogram Studio.
const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('fs')
const os = require('os')
const path = require('path')
const stereo = require('../electron/stereo.cjs')

const temp = (t) => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'hobo3d-'))
  t.after(() => fs.rmSync(d, { recursive: true, force: true }))
  return d
}
const studio = (dir, { press = true, venv = true } = {}) => {
  fs.mkdirSync(path.join(dir, 'stereostudio'), { recursive: true })
  fs.writeFileSync(path.join(dir, 'stereostudio/cli.py'), press ? 'add("press")' : 'add("card")')
  if (venv) {
    const py = process.platform === 'win32' ? '.venv/Scripts/python.exe' : '.venv/bin/python'
    fs.mkdirSync(path.join(dir, path.dirname(py)), { recursive: true })
    fs.writeFileSync(path.join(dir, py), '')
  }
  return dir
}
const fake = (t, body) => {
  const f = path.join(temp(t), 'fake.cjs')
  fs.writeFileSync(f, `const fs=require('fs'),path=require('path'),a=process.argv.slice(2),out=a[a.indexOf('-o')+1],say=(o)=>console.log(JSON.stringify(o));${body}`)
  return [process.execPath, f]
}
const works = `for(const n of ['left.jpg','right.jpg','depth-left.png','depth-right.png'])fs.writeFileSync(path.join(out,n),n);console.log('some chatter');say({step:'Measuring'});say({done:{w:10,h:5,args:a}})`

test('finds a Studio that is ready, or says what is wrong', async (t) => {
  const d = temp(t)
  const old = studio(path.join(d, 'old'), { press: false }), bare = studio(path.join(d, 'bare'), { venv: false }), good = studio(path.join(d, 'good'))
  assert.deepEqual(await stereo.findStudio([path.join(d, 'nowhere'), old, good]), { dir: good, problem: null })
  assert.match((await stereo.findStudio([path.join(d, 'nowhere'), old])).problem, /older/)
  assert.match((await stereo.findStudio([bare])).problem, /set up yet/)
  assert.match((await stereo.findStudio([path.join(d, 'nowhere')])).problem, /could not find/)
})

test('returns the pictures and measurements, and cleans up', async (t) => {
  const steps = []
  const r = await stereo.makeStereo({ dir: temp(t), photos: ['-odd name.jpg', 'b.jpg'], first: 'right', onStep: (s) => steps.push(s), command: fake(t, works) }).result
  assert.deepEqual(steps, ['Measuring'])
  assert.equal(r.w, 10)
  assert.equal(r.depthLeft, 'data:image/png;base64,' + Buffer.from('depth-left.png').toString('base64'))
  assert.deepEqual(r.args.slice(-5), ['--first', 'right', '--', '-odd name.jpg', 'b.jpg'])
  assert.equal(fs.existsSync(r.args[r.args.indexOf('-o') + 1]), false)
})

test("passes on Studio's own explanation", async (t) => {
  await assert.rejects(stereo.makeStereo({ dir: temp(t), photos: ['a'], command: fake(t, `say({error:'Not a pair.'});process.exit(1)`) }).result, /^Error: Not a pair\.$/)
})

test('explains a crash, a missing program and a cancel', async (t) => {
  await assert.rejects(stereo.makeStereo({ dir: temp(t), photos: ['a'], command: fake(t, `console.error('boom');process.exit(3)`) }).result, /stopped unexpectedly. boom/)
  await assert.rejects(stereo.makeStereo({ dir: temp(t), photos: ['a'], command: ['/no/such/program'] }).result, /would not start/)
  const job = stereo.makeStereo({ dir: temp(t), photos: ['a'], command: fake(t, `setInterval(()=>{},1000)`) })
  setTimeout(() => job.cancel(), 200)
  await assert.rejects(job.result, (e) => e.cancelled)
})
