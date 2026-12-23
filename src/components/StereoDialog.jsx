import { useEffect, useRef, useState } from 'react'
import { desktop } from '../storage.js'
import { createStereoViewer, stereoStill } from '../stereo/viewer.js'

const VIEWS = [
  ['look', 'Look around'],
  ['color', 'Red/cyan'],
  ['mono', 'Red/cyan B&W'],
  ['pair', 'Side by side'],
]
const TIPS = {
  look: 'Move your mouse across the picture to look around it.',
  color: 'Put on your red/cyan glasses, red over your left eye.',
  mono: 'The cleanest 3D for red/cyan glasses, red over your left eye.',
  pair: 'No glasses needed: relax your eyes and look past the screen until a third picture appears in the middle.',
}
const PAPER = [
  ['color', 'Red/cyan 3D, in color'],
  ['mono', 'Red/cyan 3D, black & white'],
  ['pair', 'Side-by-side stereo card'],
  ['flat', 'An ordinary flat photo'],
]

/** The picture a 3D photo shows on paper and in the editor. */
export async function paperPicture(stereo) {
  if (stereo.paper === 'flat') return { src: stereo.left, w: stereo.w, h: stereo.h }
  return stereoStill(stereo, { mode: stereo.paper, ...stereo.view })
}

// Makes a 3D photo from a left and right photo, or adjusts one already made.
export default function StereoDialog({ initial, onClose, onDone }) {
  const api = desktop()
  const [studio, setStudio] = useState(null) // { dir, problem }
  const [photos, setPhotos] = useState([]) // files on this computer
  const [data, setData] = useState(initial || null)
  const [view, setView] = useState(initial?.view || { depth: 3, pop: 0.25 })
  const [paper, setPaper] = useState(initial?.paper || 'color')
  const [mode, setMode] = useState('look')
  const [step, setStep] = useState('')
  const [error, setError] = useState('')
  const [hover, setHover] = useState(false)
  const stage = useRef(null)
  const viewer = useRef(null)
  const now = useRef({})
  now.current = { mode, view }

  useEffect(() => {
    let on = true
    if (!initial) api.stereoStatus().then((s) => on && setStudio(s.error ? { problem: s.error } : s))
    const off = api.onStereoStep((s) => setStep(`${s}…`))
    return () => {
      on = false
      off()
      api.stereoCancel()
    }
  }, [api, initial])

  // Show the 3D photo, and keep it as big as the window allows.
  useEffect(() => {
    if (!data) return
    let on = true
    const box = stage.current
    const canvas = document.createElement('canvas')
    box.replaceChildren(canvas)
    const size = () => {
      const v = viewer.current
      if (!v) return
      const shape = (v.width / v.height) * (v.settings.mode === 'pair' ? 2 : 1)
      const w = Math.min(box.clientWidth, box.clientHeight * shape)
      canvas.style.width = `${w}px`
      canvas.style.height = `${w / shape}px`
      v.fit(w * Math.min(2, window.devicePixelRatio || 1))
    }
    createStereoViewer(canvas, data, { settings: { ...now.current.view, mode: now.current.mode } })
      .then((v) => {
        if (!on) return v.destroy()
        viewer.current = v
        v.set({ ...now.current.view, mode: now.current.mode })
        size()
      })
      .catch((err) => on && setError(err.message))
    const ro = new ResizeObserver(size)
    ro.observe(box)
    box.resize = size
    return () => {
      on = false
      ro.disconnect()
      viewer.current?.destroy()
      viewer.current = null
    }
  }, [data])
  useEffect(() => {
    viewer.current?.set({ mode, ...view })
    stage.current?.resize?.()
  }, [mode, view])

  const make = async (files, first = null) => {
    setPhotos(files)
    setError('')
    setStep('Starting Stereogram Studio…')
    const res = await api.stereoMake({ photos: files, first })
    setStep('')
    if (res?.error) return setError(res.error)
    setData(res)
  }
  const choose = async () => {
    const res = await api.stereoChoosePhotos()
    if (res?.error) setError(res.error)
    else if (res) make(res.photos)
  }
  const drop = (e) => {
    e.preventDefault()
    setHover(false)
    const files = [...e.dataTransfer.files].map((f) => api.pathOf(f)).filter(Boolean)
    if (files.length && !step && !studio?.problem) make(files)
  }
  const findStudio = async () => {
    const res = await api.stereoChooseStudio()
    if (res?.error) setStudio({ problem: res.error })
    else if (res) setStudio(res)
  }
  const close = () => {
    api.stereoCancel()
    onClose()
  }
  const finish = async () => {
    setStep('Finishing the picture…')
    try {
      const stereo = { ...data, view, paper }
      onDone({ ...(await paperPicture(stereo)), stereo })
    } catch (err) {
      setError(err.message)
      setStep('')
    }
  }

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const slider = (key, label, min, max, stepBy, ends) => (
    <div className="field">
      <label htmlFor={`s3-${key}`}>{label}</label>
      <input id={`s3-${key}`} type="range" min={min} max={max} step={stepBy} value={view[key]} onChange={(e) => {
        setView({ ...view, [key]: Number(e.target.value) })
        if (mode === 'look') setMode('color') // these two only show with glasses
      }} />
      <div className="ends"><span>{ends[0]}</span><span>{ends[1]}</span></div>
    </div>
  )

  return (
    <div className="modal-backdrop">
      <div className="modal stereo-modal" role="dialog" aria-label="3D photo">
        <header className="modal-head">
          <h2>3D photo</h2>
          <button className="btn ghost" onClick={close} aria-label="Close">✕</button>
        </header>
        <div className="stereo-body">
          <div
            className={`stereo-stage ${hover ? 'hover' : ''}`}
            onDragOver={(e) => { e.preventDefault(); setHover(true) }}
            onDragLeave={() => setHover(false)}
            onDrop={drop}
          >
            <div className="stereo-canvas" ref={stage} style={{ visibility: data && !step ? 'visible' : 'hidden' }} />
            {step && (
              <div className="stereo-cover" role="status">
                <div className="spinner" />
                <p>{step}</p>
                <small>This takes about ten seconds or so.</small>
              </div>
            )}
            {!data && !step && (
              <div className="stereo-cover">
                <div className="stereo-frames" aria-hidden="true"><i>L</i><i>R</i></div>
                <p>Drop a left and right photo here</p>
                <small>Any order is fine. A finished side-by-side card works too.</small>
                <button className="btn primary" disabled={!studio?.dir} onClick={choose}>Choose photos</button>
              </div>
            )}
          </div>

          <div className="stereo-side">
            {studio?.problem && (
              <div className="warn">
                {studio.problem}
                <button className="btn small" onClick={findStudio}>Find it myself</button>
              </div>
            )}
            {error && <div className="warn" role="alert">{error}</div>}
            {data ? (
              <>
                <div className="field">
                  <label>See it as</label>
                  <div className="stereo-views">
                    {VIEWS.map(([id, label]) => (
                      <button key={id} className={`btn ${mode === id ? 'on' : ''}`} aria-pressed={mode === id} onClick={() => setMode(id)}>{label}</button>
                    ))}
                  </div>
                  <p className="hint">{TIPS[mode]}</p>
                </div>
                {slider('depth', 'Amount of depth', 1, 5, 0.25, ['Gentle', 'Strong'])}
                {slider('pop', 'Comes out of the page', 0, 0.8, 0.05, ['Stays behind', 'Pops out'])}
                <div className="field">
                  <label htmlFor="s3-paper">On paper, print it as</label>
                  <select id="s3-paper" value={paper} onChange={(e) => { setPaper(e.target.value); setMode(e.target.value === 'flat' ? 'look' : e.target.value) }}>
                    {PAPER.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
                  </select>
                  <p className="hint">On the family site it is always a photo people can look around in.</p>
                </div>
                {photos.length > 0 && (
                  <div className="field">
                    <label>Looks inside out?</label>
                    <button className="btn block" disabled={!!step} onClick={() => make(photos, data.first === 'left' ? 'right' : 'left')}>⇄ Swap left and right</button>
                    {!data.sure && <p className="hint">HoboPress could not be certain which photo was the left one, so check that near things look near.</p>}
                  </div>
                )}
                {data.share < 0.35 && <div className="tips">Large plain areas, or things that moved between the shots, made this pair hard to measure. Look it over before you use it.</div>}
              </>
            ) : (
              <div className="tips">
                <h4>What works best</h4>
                <ul>
                  <li>Two photos of the same scene, taken a small step apart.</li>
                  <li>Nothing moving between the shots.</li>
                  <li>Something close, something far, and things in between.</li>
                </ul>
              </div>
            )}
            <div className="stereo-actions">
              {data && !initial && <button className="btn" disabled={!!step} onClick={choose}>Different photos</button>}
              <button className="btn primary" disabled={!data || !!step} onClick={finish}>{initial ? 'Save changes' : 'Put it on the page'}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
