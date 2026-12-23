// The published page's half of the 3D photos. Pasted into the page after
// viewer.js. Each 3D photo drifts gently where it sits; tapping it opens it
// large, with buttons to look around, put on glasses, or see both sides.
/* global createStereoViewer */
export function startStereoPhotos(photos) {
  const names = { look: 'Look around', color: 'Red/cyan', mono: 'Red/cyan B&W', pair: 'Side by side' }
  const hints = {
    look: 'Move your mouse or finger from side to side.',
    color: 'Put on red/cyan glasses, red over your left eye.',
    mono: 'Put on red/cyan glasses, red over your left eye.',
    pair: 'No glasses: relax your eyes, as if looking past the screen, until a third picture appears in the middle.',
  }
  const dpr = Math.min(2, window.devicePixelRatio || 1)

  const open = async (data, from) => {
    const box = document.createElement('div')
    box.className = 's3-box'
    box.setAttribute('role', 'dialog')
    box.setAttribute('aria-modal', 'true')
    box.setAttribute('aria-label', '3D photo')
    box.innerHTML = '<button class="s3-x" type="button" aria-label="Close">✕</button><div class="s3-stage"><canvas></canvas></div><div class="s3-bar"></div><p class="s3-hint" role="status"></p>'
    document.body.append(box)
    document.documentElement.style.overflow = 'hidden'
    const canvas = box.querySelector('canvas')
    const stage = box.querySelector('.s3-stage')
    const hint = box.querySelector('.s3-hint')
    let viewer = null
    let shut = false
    const size = () => {
      if (!viewer) return
      const shape = (viewer.width / viewer.height) * (viewer.settings.mode === 'pair' ? 2 : 1)
      const w = Math.min(stage.clientWidth, stage.clientHeight * shape)
      canvas.style.width = `${w}px`
      canvas.style.height = `${w / shape}px`
      viewer.fit(w * dpr)
    }
    const close = () => {
      if (shut) return
      shut = true
      viewer?.destroy()
      window.removeEventListener('resize', size)
      document.removeEventListener('keydown', key)
      document.documentElement.style.overflow = ''
      box.remove()
      from.focus()
    }
    const buttons = Object.keys(names).map((mode) => {
      const b = document.createElement('button')
      b.type = 'button'
      b.textContent = names[mode]
      b.onclick = () => pick(mode)
      b.dataset.mode = mode
      return b
    })
    const pick = (mode) => {
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)))
      hint.textContent = hints[mode]
      viewer?.set({ mode })
      size()
    }
    const key = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'Tab') {
        // Keep the keyboard inside the open photo.
        const all = [...box.querySelectorAll('button')]
        const edge = e.shiftKey ? all[0] : all[all.length - 1]
        if (document.activeElement === edge) {
          e.preventDefault()
          ;(e.shiftKey ? all[all.length - 1] : all[0]).focus()
        }
      }
    }
    box.querySelector('.s3-bar').append(...buttons)
    box.querySelector('.s3-x').onclick = close
    box.onclick = (e) => (e.target === box || e.target === stage) && close()
    document.addEventListener('keydown', key)
    window.addEventListener('resize', size)
    box.querySelector('.s3-x').focus()
    hint.textContent = 'Loading…'
    try {
      const v = await createStereoViewer(canvas, data, { settings: data.view })
      if (shut) return v.destroy()
      viewer = v
      pick('look')
    } catch (err) {
      hint.textContent = err.message
    }
  }

  document.querySelectorAll('[data-3d]').forEach((frame) => {
    const data = photos[frame.dataset['3d']]
    const img = frame.querySelector('img')
    if (!data || !img) return
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 's3-open'
    button.setAttribute('aria-label', 'Open this 3D photo')
    button.innerHTML = '<span>3D</span>'
    button.onclick = () => open(data, button)
    frame.style.position = 'relative'
    frame.append(button)
    // Only bring a photo to life once it is about to be seen.
    const seen = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return
      seen.disconnect()
      const canvas = document.createElement('canvas')
      canvas.style.cssText = img.style.cssText
      canvas.setAttribute('aria-hidden', 'true')
      try {
        await createStereoViewer(canvas, data, { width: Math.max(320, frame.getBoundingClientRect().width * dpr * 1.25) })
        img.before(canvas)
        canvas.style.position = 'absolute'
        canvas.style.inset = '0'
      } catch {
        // The ordinary photo underneath is still there.
      }
    }, { rootMargin: '200px' })
    seen.observe(frame)
  })
}

export const STEREO_CSS = `
  .s3-open{ position:absolute; inset:0; width:100%; height:100%; padding:0; border:0; background:none; cursor:zoom-in; }
  .s3-open:focus-visible{ outline:4px solid #1d6fd1; outline-offset:-4px; }
  .s3-open span{ position:absolute; right:10px; bottom:10px; padding:5px 11px; border-radius:99px; background:rgba(20,17,14,.78); color:#fff; font:700 15px/1.2 system-ui,sans-serif; letter-spacing:.04em; }
  .s3-box{ position:fixed; inset:0; z-index:10; display:flex; flex-direction:column; padding:14px; background:#14110e; color:#efe9df; font-family:system-ui,-apple-system,"Segoe UI",sans-serif; }
  .s3-stage{ flex:1; min-height:0; margin-top:48px; display:flex; align-items:center; justify-content:center; }
  .s3-stage canvas{ display:block; border-radius:6px; cursor:ew-resize; }
  .s3-bar{ display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:14px; }
  .s3-bar button,.s3-x{ font:600 15px/1 system-ui,sans-serif; color:#efe9df; background:#2b2620; border:1px solid #57503f; border-radius:99px; padding:12px 16px; cursor:pointer; }
  .s3-bar button[aria-pressed=true]{ background:#efe9df; color:#14110e; border-color:#efe9df; }
  .s3-x{ position:absolute; top:12px; right:12px; width:44px; height:44px; padding:0; }
  .s3-box button:focus-visible{ outline:3px solid #6db3ff; outline-offset:2px; }
  .s3-hint{ margin:12px auto 4px; max-width:34em; min-height:2.8em; text-align:center; font-size:15px; line-height:1.4; }
  @media print{ [data-3d] canvas,.s3-open,.s3-box{ display:none !important; } }
`
