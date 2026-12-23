// A photo you can look around in.
//
// Given a left and right photo and how far away every spot in them is, this
// draws the scene from any point between the two, on the graphics card, sixty
// times a second. It can also draw it for red/cyan glasses or side by side.
//
// Used in three places: the 3D window in HoboPress, the picture HoboPress puts
// on paper, and the published web page. For the web page this whole file is
// pasted in as an ordinary script, so it must stay free of imports.
//
// data: { left, right, depthLeft, depthRight  image addresses,
//         lo, hi    the shift, in photo pixels, of the farthest and nearest things
//         pivot }   the shift of whatever holds still while you look around

const VERTEX = `#version 300 es
in vec2 p; out vec2 uv;
void main() { uv = vec2(p.x * .5 + .5, .5 - p.y * .5); gl_Position = vec4(p, 0., 1.); }`

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 uv; out vec4 color;
uniform sampler2D photoL, photoR, depthL, depthR;
uniform vec2 size;        // of the photos, in pixels
uniform float lo, hi, pivot, crop, zoom;
uniform vec2 eyes;        // where each eye is, 0 = left photo, 1 = right photo
uniform float plane;      // the shift that sits right at the surface of the screen
uniform int mode;         // 0 look around, 1 color glasses, 2 black & white glasses, 3 side by side

float depthAt(sampler2D map, float x, float y) {
  return lo + (hi - lo) * texture(map, vec2(x, y) / size).r;
}

// Follows one line of sight through a photo, nearest things first, until it
// meets something. k is how far the eye has moved from where the photo was
// taken. Returns the shift of what it met, or -1e5 for "nothing: this spot
// was hidden when the photo was taken".
float meet(sampler2D map, float x, float y, float k) {
  float reach = (hi - lo) * abs(k);
  if (reach < .01) return depthAt(map, x, y);
  int steps = int(min(ceil(reach * .75) + 2., 128.));
  float gap = (hi - lo) / float(steps - 1);
  float close = gap * .75 + 1.25;
  for (int i = 0; i < steps; i++) {
    float d = hi - gap * float(i);
    float there = depthAt(map, x + k * d, y);
    if (abs(there - d) < close) {
      // Settle on the exact spot.
      float better = depthAt(map, x + k * there, y);
      return abs(better - there) < close ? better : there;
    }
  }
  return -1e5;
}

vec3 look(vec2 at, float eye) {
  float x = at.x, y = at.y;
  float a = meet(depthL, x, y, eye), b = meet(depthR, x, y, eye - 1.);
  bool ha = a > -9e4, hb = b > -9e4;
  // Lean on the closer photo, so there is hardly any cross-fade.
  float l = 1. - eye, w = l * l * l / (l * l * l + eye * eye * eye);
  if (ha && hb) { if (a - b > 2.5) w = 1.; else if (b - a > 2.5) w = 0.; }
  else if (ha) w = 1.;
  else if (hb) w = 0.;
  else {
    // Hidden from both. Borrow whatever is farthest away close by.
    a = b = hi;
    for (int i = 1; i <= 12; i++) {
      float s = float(i) * 4.;
      a = min(a, min(depthAt(depthL, x + eye * a - s, y), depthAt(depthL, x + eye * a + s, y)));
      b = min(b, min(depthAt(depthR, x + (eye - 1.) * b - s, y), depthAt(depthR, x + (eye - 1.) * b + s, y)));
    }
  }
  return texture(photoL, vec2(x + eye * a, y) / size).rgb * w
       + texture(photoR, vec2(x + (eye - 1.) * b, y) / size).rgb * (1. - w);
}

// Screen spot -> photo spot. Holds the pivot still, and for glasses slides the
// two eyes together so that "plane" lands on the screen.
vec2 place(vec2 at, float eye, float mid) {
  vec2 c = size * .5, half_ = (size * .5 - vec2(crop, crop * size.y / size.x)) / zoom;
  vec2 q = c + (at * 2. - 1.) * half_;
  return vec2(q.x - (mid - .5) * pivot - (eye - mid) * plane, q.y);
}

vec3 eyeView(vec2 at, float eye, float mid) {
  // Two looks per dot keeps the edges of things smooth.
  vec2 q = place(at, eye, mid);
  float d = .25 * (size.x - 2. * crop) / zoom * dFdx(uv.x);
  return .5 * (look(q - vec2(d, 0.), eye) + look(q + vec2(d, 0.), eye));
}

void main() {
  float mid = .5 * (eyes.x + eyes.y);
  if (mode == 0) { color = vec4(eyeView(uv, mid, mid), 1.); return; }
  if (mode == 3) {
    bool second = uv.x > .5;
    if (abs(uv.x - .5) < .004) { color = vec4(1.); return; }
    color = vec4(eyeView(vec2(fract(uv.x * 2.), uv.y), second ? eyes.y : eyes.x, mid), 1.);
    return;
  }
  vec3 l = eyeView(uv, eyes.x, mid), r = eyeView(uv, eyes.y, mid);
  if (mode == 2) {
    vec3 gray = vec3(.38, .52, .10);
    color = vec4(dot(l, gray), vec2(dot(r, gray)), 1.);
  } else {
    // A little green in the red eye keeps bright reds from flickering.
    color = vec4(dot(l, vec3(.72, .24, .04)), r.gb, 1.);
  }
}`

export const STEREO_MODES = { look: 0, color: 1, mono: 2, pair: 3 }

export async function createStereoViewer(canvas, data, options = {}) {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, preserveDrawingBuffer: !!options.keep })
  if (!gl) throw new Error('This computer cannot draw 3D photos.')

  const load = (src) =>
    new Promise((resolve, reject) => {
      const img = new Image()
      img.onload = () => resolve(img)
      img.onerror = () => reject(new Error('A part of this 3D photo is missing.'))
      img.src = src
    })
  const images = await Promise.all([data.left, data.right, data.depthLeft, data.depthRight].map(load))

  const compile = (type, src) => {
    const s = gl.createShader(type)
    gl.shaderSource(s, src)
    gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s))
    return s
  }
  const W = images[0].naturalWidth
  const H = images[0].naturalHeight
  let at // where the shader keeps each setting

  const setUp = () => {
    const prog = gl.createProgram()
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERTEX))
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAGMENT))
    gl.linkProgram(prog)
    gl.useProgram(prog)
    at = Object.fromEntries(['photoL', 'photoR', 'depthL', 'depthR', 'size', 'lo', 'hi', 'pivot', 'crop', 'zoom', 'eyes', 'plane', 'mode'].map((n) => [n, gl.getUniformLocation(prog, n)]))
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const p = gl.getAttribLocation(prog, 'p')
    gl.enableVertexAttribArray(p)
    gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0)
    // Depth is a measurement, not a color: nothing may adjust it.
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE)
    images.forEach((img, i) => {
      const isDepth = i > 1
      gl.activeTexture(gl.TEXTURE0 + i)
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
      gl.texImage2D(gl.TEXTURE_2D, 0, isDepth ? gl.R8 : gl.RGB8, isDepth ? gl.RED : gl.RGB, gl.UNSIGNED_BYTE, img)
      // Mixing near and far depths would invent things floating in between.
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, isDepth ? gl.NEAREST : gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, isDepth ? gl.NEAREST : gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      gl.uniform1i(at[['photoL', 'photoR', 'depthL', 'depthR'][i]], i)
    })
    gl.uniform2f(at.size, W, H)
    gl.uniform1f(at.lo, data.lo)
    gl.uniform1f(at.hi, data.hi)
    gl.uniform1f(at.pivot, data.pivot)
  }
  setUp()

  const range = Math.max(1, data.hi - data.lo)
  // Strip off the sides that slide out of view while looking around.
  const crop = Math.min(W * 0.1, Math.max(Math.abs(data.pivot - data.lo), Math.abs(data.hi - data.pivot) * 0.6) / 2 + 2)
  const settings = { mode: 'look', at: 0.5, depth: 3, pop: 0.25, ...options.settings }

  function draw(s = settings) {
    if (gl.isContextLost()) return
    const glasses = s.mode !== 'look'
    // Nobody can fuse more than a few percent of the picture's width, so
    // bring the eyes closer together when the photos were taken far apart.
    const apart = glasses ? Math.min(1, ((s.depth / 100) * W) / range) : 0
    const mid = apart / 2 + Math.min(1, Math.max(0, s.at)) * (1 - apart)
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform1f(at.crop, crop)
    gl.uniform1f(at.zoom, s.zoom || 1)
    gl.uniform2f(at.eyes, mid - apart / 2, mid + apart / 2)
    gl.uniform1f(at.plane, data.hi - s.pop * range)
    gl.uniform1i(at.mode, STEREO_MODES[s.mode])
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  // ---------- movement ----------
  let frame = 0
  let visible = true
  let held = null // where the mouse or finger wants to look
  let releasedAt = -1e9
  let phase = 0
  let before = 0
  let asked = options.width || W // the width we would like to draw at
  let sharp = 1 // lowered on slow computers so movement stays smooth
  let slow = 0
  const still = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
  const tick = (now) => {
    frame = 0
    slow = now - before > 34 && now - before < 1000 ? slow + 1 : Math.max(0, slow - 0.5)
    if (slow > 6 && sharp > 0.5) {
      sharp *= 0.8
      slow = 0
    }
    const dt = Math.min(50, now - before)
    before = now
    let want
    if (held !== null) want = held
    else if (settings.hold || still || now - releasedAt < 900) want = settings.at
    else {
      phase += dt / 1000
      want = 0.5 - 0.5 * Math.cos(phase * 0.9)
    }
    settings.at += (want - settings.at) * (1 - Math.exp(-dt / 110))
    const resting = (held !== null || settings.hold || still) && Math.abs(want - settings.at) < 0.0005
    // Movement hides a softer picture; standing still does not.
    viewer.fit(asked, resting ? 1 : sharp)
    if (visible && !resting) frame = requestAnimationFrame(tick)
  }
  const wake = () => {
    if (!frame && visible) {
      before = performance.now()
      frame = requestAnimationFrame(tick)
    }
  }
  const point = (e) => {
    const r = canvas.getBoundingClientRect()
    held = Math.min(1, Math.max(0, ((e.clientX - r.left) / r.width - 0.1) / 0.8))
    wake()
  }
  const release = () => {
    if (held === null) return
    held = null
    releasedAt = performance.now()
    // Carry on drifting from here instead of jumping.
    phase = Math.acos(1 - 2 * Math.min(1, Math.max(0, settings.at))) / 0.9
    wake()
  }
  const lost = (e) => e.preventDefault()
  const back = () => { setUp(); wake() }
  const listeners = [
    [canvas, 'pointermove', point],
    [canvas, 'pointerdown', point],
    [canvas, 'pointerleave', release],
    [canvas, 'pointercancel', release],
    [canvas, 'webglcontextlost', lost],
    [canvas, 'webglcontextrestored', back],
  ]
  if (!options.fixed) {
    listeners.forEach(([n, type, fn]) => n.addEventListener(type, fn))
    canvas.style.touchAction = 'pan-y' // sideways looks around, up and down still scrolls
  }
  const seen = !options.fixed && typeof IntersectionObserver === 'function'
    ? new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake() })
    : null
  seen?.observe(canvas)

  const viewer = {
    width: W,
    height: H,
    settings,
    draw,
    /** Changes settings: mode, depth (percent), pop (0..1), hold, at. */
    set(patch) {
      Object.assign(settings, patch)
      if (options.fixed) draw()
      else wake()
    },
    /** Draws at a given width, for the screen's sharpness. */
    fit(width, detail = sharp) {
      asked = width
      const w = Math.max(16, Math.round(detail * Math.min(width, W * (settings.mode === 'pair' ? 2 : 1))))
      const h = Math.round((w * H) / W / (settings.mode === 'pair' ? 2 : 1))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      draw()
    },
    destroy() {
      cancelAnimationFrame(frame)
      visible = false
      seen?.disconnect()
      listeners.forEach(([n, type, fn]) => n.removeEventListener(type, fn))
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    },
  }
  viewer.fit(asked)
  if (!options.fixed) wake()
  return viewer
}

/** One finished picture for paper, as a JPEG data address. */
export async function stereoStill(data, settings) {
  const canvas = document.createElement('canvas')
  const v = await createStereoViewer(canvas, data, { fixed: true, keep: true, settings: { ...settings, at: 0 } })
  v.fit(settings.mode === 'pair' ? v.width * 2 : v.width)
  const src = canvas.toDataURL('image/jpeg', 0.93)
  const out = { src, w: canvas.width, h: canvas.height }
  v.destroy()
  return out
}
