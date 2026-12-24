// Turns a newsletter into a web page: the same pages you see in the editor,
// scaled to fit any screen, with photos shrunk for the web and kept as
// separate files.
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import PageView from './components/PageView.jsx'
import { FORMATS } from './model.js'
import { fontsIn } from './richText.js'
import { isWarped } from './warp.js'
import { loadWarp } from './warpStore.js'
import viewerSource from './stereo/viewer.js?raw'
import playerSource from './stereo/webPlayer.js?raw'
import { STEREO_CSS } from './stereo/webPlayer.js'

const WEB_MAX = 1600
// Browsers can be set to a minimum text size, which would enlarge small words
// until they spill out of their boxes. Text laid out this many times larger is
// never "too small", and it is shrunk back to the right size on the page.
const TEXT_SCALE = 4

// The same font files the editor and the PDF use, carried inside the page.
// Fonts fetched from elsewhere can be blocked, or be a slightly different
// version, and then lines break in different places than they did here.
const FONT_FILES = import.meta.glob(
  [
    '../node_modules/@fontsource/{mountains-of-christmas,dancing-script,cinzel,oswald}/files/*-latin-{400,700}-normal.woff2',
    '../node_modules/@fontsource/great-vibes/files/*-latin-400-normal.woff2',
    '../node_modules/@fontsource/{lato,merriweather}/files/*-latin-{400-normal,700-normal,400-italic}.woff2',
    '../node_modules/@fontsource/playfair-display/files/*-latin-{400,700}-{normal,italic}.woff2',
  ],
  { eager: true, query: '?inline', import: 'default' },
)

function fontCss(families) {
  return Object.entries(FONT_FILES).flatMap(([file, src]) => {
    const [, slug, weight, style] = file.match(/([a-z-]+)-latin-(\d+)-(\w+)\.woff2$/)
    const family = [...families].find((f) => f.toLowerCase().replaceAll(' ', '-') === slug)
    return family ? `@font-face{ font-family:'${family}'; font-weight:${weight}; font-style:${style}; src:url(${src}) format('woff2'); }` : []
  }).join('\n  ')
}

export const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

const EXT = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/gif': 'gif', 'image/webp': 'webp', 'image/svg+xml': 'svg' }
const split = (dataUrl) => {
  const i = dataUrl.indexOf(',')
  return { type: dataUrl.slice(5, i).split(';')[0], base64: dataUrl.slice(i + 1) }
}

// Only pictures with see-through parts need to stay PNG, which is far bigger.
function seeThrough(c) {
  const { data } = c.getContext('2d').getImageData(0, 0, c.width, c.height)
  for (let i = 3; i < data.length; i += 4) if (data[i] < 250) return true
  return false
}

async function shrink(src) {
  const { type } = split(src)
  // Moving pictures and drawings would be ruined by redrawing them.
  if (type === 'image/gif' || type === 'image/svg+xml') return src
  const img = new Image()
  img.src = src
  await img.decode()
  const scale = Math.min(1, WEB_MAX / Math.max(img.naturalWidth, img.naturalHeight))
  const c = document.createElement('canvas')
  c.width = Math.round(img.naturalWidth * scale)
  c.height = Math.round(img.naturalHeight * scale)
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
  // Redrawing also drops hidden details phones save in photos, like location.
  return type === 'image/jpeg' || !seeThrough(c) ? c.toDataURL('image/jpeg', 0.84) : c.toDataURL('image/png')
}

export async function exportNewsletter(project, { title, dateLabel }) {
  const size = FORMATS[project.format].page
  if (project.pages.some((p) => p.elements.some(isWarped))) await loadWarp()
  const names = new Map() // original photo -> file name
  const stereo = {} // 3D photos on these pages, by element
  const images = []
  for (const el of project.pages.flatMap((p) => p.elements)) {
    if (el.type !== 'image' || !el.src) continue
    if (el.stereo) {
      const s = el.stereo
      if (!names.has(s.left)) {
        const n = String(images.filter((i) => !/right|depth/.test(i.name)).length + 1).padStart(2, '0')
        for (const part of ['left', 'right', 'depthLeft', 'depthRight']) {
          // Saved untouched: squeezing a depth picture would put dents in it.
          const { type, base64 } = split(s[part])
          const name = `photo-${n}-3d-${part}.${EXT[type]}`
          names.set(s[part], name)
          images.push({ name, base64 })
        }
      }
      const file = (part) => `img/${names.get(s[part])}`
      stereo[el.id] = { left: file('left'), right: file('right'), depthLeft: file('depthLeft'), depthRight: file('depthRight'), lo: s.lo, hi: s.hi, pivot: s.pivot, view: s.view }
      continue
    }
    if (names.has(el.src)) continue
    const { type, base64 } = split(await shrink(el.src))
    const name = `photo-${String(images.filter((i) => !/right|depth/.test(i.name)).length + 1).padStart(2, '0')}.${EXT[type] || 'jpg'}`
    names.set(el.src, name)
    images.push({ name, base64 })
  }

  const fonts = new Set()
  const sheets = project.pages.map((page) => {
    const web = {
      ...page,
      elements: page.elements.map((el) => {
        // Bent words are drawings, so they need no font.
        if (el.type === 'text' && !isWarped(el)) fontsIn(el).forEach((f) => fonts.add(f))
        return el.type === 'image' && el.src ? { ...el, src: `img/${names.get(el.stereo ? el.stereo.left : el.src)}` } : el
      }),
    }
    return `<div class="sheet"><div class="sheet-inner">${renderToStaticMarkup(createElement(PageView, { page: web, size, mode: 'print', textScale: TEXT_SCALE }))}</div></div>`
  })
  return { html: wrap({ title, dateLabel, size, sheets, fonts: fontCss(fonts), stereo }), images }
}

// The 3D photo code, as an ordinary script. Only included when it is needed.
function stereoScript(stereo) {
  const plain = (src) => src.replace(/^export /gm, '')
  const list = JSON.stringify(stereo).replace(/</g, '\\u003c')
  return `<script>\n(function () {\n'use strict';\n${plain(viewerSource)}\n${plain(playerSource)}\nstartStereoPhotos(${list});\n})();\n</script>`
}

function wrap({ title, dateLabel, size, sheets, fonts, stereo }) {
  const has3D = Object.keys(stereo).length > 0
  const t = escapeHtml(title)
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t}</title>
<meta name="robots" content="noindex, nofollow">
<style>
  ${fonts}
  /* Phones enlarge text they think is small, which would push the words out of their boxes. */
  html{ -webkit-text-size-adjust:100%; text-size-adjust:100%; }
  *,*::before,*::after{ box-sizing:border-box; }
  body{ margin:0; padding:20px 12px 48px; background:#efeae1; font-family:system-ui,-apple-system,"Segoe UI",sans-serif; }
  .bar{ max-width:${size.w}px; margin:0 auto 18px; color:#5a5147; display:flex; align-items:flex-end; gap:16px; flex-wrap:wrap; }
  .bar h1{ margin:0; font-size:1.2rem; }
  .bar p{ margin:.2em 0 0; font-size:.85rem; }
  .bar .grow{ flex:1 1 auto; min-width:0; }
  .bar a,#zoom{ font:inherit; font-size:.85rem; cursor:pointer; white-space:nowrap; text-decoration:none; background:#fff; color:#5a5147; border:1px solid #cfc6b8; border-radius:5px; padding:.45em .8em; }
  .sheet{ max-width:${size.w}px; margin:0 auto 22px; overflow:hidden; }
  .sheet-inner{ width:${size.w}px; height:${size.h}px; transform-origin:0 0; background:#fff; box-shadow:0 10px 30px rgba(40,32,22,.18); }
  body.actual{ padding-left:0; padding-right:0; }
  body.actual .sheet{ max-width:none; width:${size.w}px; margin-left:12px; margin-right:12px; }
  body.actual .bar{ padding:0 12px; }
  @media print{
    body{ background:none; padding:0; }
    .bar{ display:none; }
    .sheet{ margin:0; max-width:none; height:auto !important; overflow:visible; break-after:page; }
    .sheet:last-of-type{ break-after:auto; }
    .sheet-inner{ transform:none !important; box-shadow:none; }
    *{ -webkit-print-color-adjust:exact !important; print-color-adjust:exact !important; }
    @page{ size:${size.w / 96}in ${size.h / 96}in; margin:0; }
  }${has3D ? STEREO_CSS : ''}
</style>
</head>
<body>
<div class="bar">
  <div class="grow"><h1>${t}</h1><p>${escapeHtml(dateLabel)}</p></div>
  <a href="/family/news">Family news</a>
  <button id="zoom" type="button">Actual size</button>
</div>
${sheets.join('\n')}
<script>
// Fit each page to the screen, and set its height so pages stack properly.
(function () {
  var actual = false, btn = document.getElementById('zoom');
  function fit() {
    document.querySelectorAll('.sheet').forEach(function (s) {
      var k = actual ? 1 : Math.min(1, s.clientWidth / ${size.w});
      s.firstElementChild.style.transform = 'scale(' + k + ')';
      s.style.height = (${size.h} * k) + 'px';
    });
  }
  btn.addEventListener('click', function () {
    actual = !actual;
    document.body.classList.toggle('actual', actual);
    btn.textContent = actual ? 'Fit to screen' : 'Actual size';
    fit();
  });
  window.addEventListener('resize', fit);
  fit();
})();
</script>
${has3D ? stereoScript(stereo) : ''}
</body>
</html>
`
}
