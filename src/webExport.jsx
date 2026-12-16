// Turns a finished newsletter into a folder you can copy onto a website:
// one HTML page, the photos as ordinary image files, a PDF for printing,
// and the snippet to paste into the site's news.json.
//
// The HTML is produced by the SAME PageView component the app draws and
// prints with, in 'print' mode, so there is only ever one renderer to keep
// right. In print mode PageView is pure - no hooks, no refs - which is what
// makes it safe to render to a string.
//
// Two things deliberately change on the way out:
//
//   Photos. In a project they are data URLs up to 2400px, sized for a
//   300dpi print. Inlined into HTML that is megabytes of base64 on someone's
//   phone, so each one is written out as a real file at web size instead.
//
//   Fonts. The app bundles @fontsource so it works with no internet. The
//   exported page is going on a website, so it links the same families from
//   Google Fonts: a few KB of CSS instead of a few hundred KB of base64.

import { renderToStaticMarkup } from 'react-dom/server'
import PageView from './components/PageView.jsx'
import { FORMATS } from './model.js'

export const slug = (s) =>
  (s || 'newsletter').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'newsletter'

// The weights the app actually offers, mirroring the @fontsource imports in
// main.jsx. Asking Google for a weight a family does not have makes it reject
// the whole request, so this list is explicit rather than guessed.
const GF = {
  'Mountains of Christmas': { w: [400, 700] },
  'Great Vibes':            { w: [400] },
  'Dancing Script':         { w: [400, 700] },
  'Playfair Display':       { w: [400, 700], i: [400, 700] },
  'Cinzel':                 { w: [400, 700] },
  'Lato':                   { w: [400, 700], i: [400] },
  'Merriweather':           { w: [400, 700], i: [400] },
  'Oswald':                 { w: [400, 700] },
}

export function fontsUsed(project) {
  const used = new Set()
  for (const page of project.pages)
    for (const el of page.elements)
      if (el.type === 'text' && el.fontFamily && GF[el.fontFamily]) used.add(el.fontFamily)
  return [...used]
}

export function googleFontsHref(families) {
  if (!families.length) return null
  // The css2 API wants the families in alphabetical order and each axis
  // tuple in ascending order. Out of order it answers 400 and the page
  // silently falls back to Times, so both sorts matter.
  const parts = [...families].sort((a, b) => a.localeCompare(b)).map((name) => {
    const spec = GF[name]
    const fam = name.replace(/ /g, '+')
    if (spec.i?.length) {
      const axis = [
        ...spec.w.map((w) => [0, w]),
        ...spec.i.map((w) => [1, w]),
      ]
        .sort((a, b) => a[0] - b[0] || a[1] - b[1])
        .map(([i, w]) => `${i},${w}`)
        .join(';')
      return `family=${fam}:ital,wght@${axis}`
    }
    return `family=${fam}:wght@${[...spec.w].sort((a, b) => a - b).join(';')}`
  })
  return `https://fonts.googleapis.com/css2?${parts.join('&')}&display=swap`
}

// ---------------------------------------------------------------- photos

function dataUrlMime(src) {
  const m = /^data:([^;,]+)[;,]/.exec(src || '')
  return m ? m[1] : null
}

/**
 * Does this image actually use its alpha channel? A photograph saved as a
 * PNG is RGBA but opaque everywhere, and keeping it as PNG on that evidence
 * alone cost 600 kB on the first real newsletter. Checked on a thumbnail:
 * scaling only ever blends alpha, so an image that is opaque at full size is
 * still opaque at 64px, and one with a hole in it still has one.
 */
function usesTransparency(img) {
  const N = 64
  const s = Math.min(1, N / Math.max(img.naturalWidth, img.naturalHeight))
  const w = Math.max(1, Math.round(img.naturalWidth * s))
  const h = Math.max(1, Math.round(img.naturalHeight * s))
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const x = c.getContext('2d', { willReadFrequently: true })
  x.drawImage(img, 0, 0, w, h)
  const d = x.getImageData(0, 0, w, h).data
  for (let i = 3; i < d.length; i += 4) if (d[i] < 255) return true
  return false
}

/**
 * Redraws a data-URL photo at web size. Returns the bytes plus the extension
 * to save it under. A PNG stays PNG only if it really is see-through, which
 * means a logo; everything else becomes JPEG on white, which is what a
 * photograph wants and a tenth of the size.
 */
async function toWebImage(src, maxSide) {
  const img = await new Promise((resolve, reject) => {
    const i = new Image()
    i.onload = () => resolve(i)
    i.onerror = () => reject(new Error('could not read a photo'))
    i.src = src
  })
  const keepPng = dataUrlMime(src) === 'image/png' && usesTransparency(img)

  const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight))
  const w = Math.max(1, Math.round(img.naturalWidth * scale))
  const h = Math.max(1, Math.round(img.naturalHeight * scale))

  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  if (!keepPng) {
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, w, h)
  }
  ctx.drawImage(img, 0, 0, w, h)

  const blob = await new Promise((resolve) =>
    canvas.toBlob(resolve, keepPng ? 'image/png' : 'image/jpeg', keepPng ? undefined : 0.82),
  )
  return { bytes: new Uint8Array(await blob.arrayBuffer()), ext: keepPng ? 'png' : 'jpg' }
}

// ---------------------------------------------------------------- html

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

function htmlDocument({ title, size, pagesHtml, fontsHref, dateLabel }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="robots" content="noindex, nofollow">
${fontsHref ? `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${fontsHref}">` : ''}
<style>
  :root{ --page-w:${size.w}px; --page-h:${size.h}px; }
  *,*::before,*::after{ box-sizing:border-box; }
  body{
    margin:0; padding:20px 12px 48px;
    background:#efeae1;
    font-family:system-ui,-apple-system,"Segoe UI",sans-serif;
  }
  .masthead{ max-width:var(--page-w); margin:0 auto 18px; color:#5a5147;
             display:flex; align-items:flex-end; gap:16px; flex-wrap:wrap; }
  .masthead h1{ margin:0; font-size:1.2rem; letter-spacing:.01em; }
  .masthead p{ margin:.2em 0 0; font-size:.85rem; opacity:.8; }
  .masthead .grow{ flex:1 1 auto; min-width:0; }
  #zoom{
    font:inherit; font-size:.85rem; cursor:pointer; white-space:nowrap;
    background:#fff; color:#5a5147; border:1px solid #cfc6b8;
    border-radius:5px; padding:.45em .8em;
  }
  #zoom:hover{ background:#faf7f2; }

  /* Each page is drawn at its true size and then scaled to fit the screen.
     A letter page is 816px wide and a phone is about 390, so without this
     the whole thing sits off the side. The wrapper carries the scaled
     height so the pages still stack properly. */
  .sheet{ max-width:var(--page-w); margin:0 auto 22px; overflow:hidden; }

  /* Actual size. A letter page shrunk to a phone puts body text at about
     six pixels, which nobody can read, so this drops the scaling and lets
     the page scroll sideways instead. */
  body.actual-size{ padding-left:0; padding-right:0; }
  body.actual-size .sheet{ max-width:none; width:var(--page-w); margin-left:12px; margin-right:12px; }
  body.actual-size .masthead{ padding:0 12px; }
  .sheet-inner{
    width:var(--page-w); height:var(--page-h);
    transform-origin:0 0;
    background:#fff;
    box-shadow:0 10px 30px rgba(40,32,22,.18);
  }
  .page{ background:#fff; }

  @media print{
    body{ background:none; padding:0; }
    .masthead{ display:none; }
    .sheet{ margin:0; max-width:none; overflow:visible; }
    .sheet-inner{ transform:none !important; box-shadow:none; }
    @page{ size:${size.w / 96}in ${size.h / 96}in; margin:0; }
  }
</style>
</head>
<body>

<div class="masthead">
  <div class="grow">
    <h1>${esc(title)}</h1>
    ${dateLabel ? `<p>${esc(dateLabel)}</p>` : ''}
  </div>
  <button id="zoom" type="button">Actual size</button>
</div>

${pagesHtml}

<script>
// Fit each page to the width available. Runs on load and on resize, and
// sets the wrapper's height to match so nothing overlaps.
(function () {
  var W = ${size.w}, H = ${size.h};
  var actual = false;
  function fit() {
    document.querySelectorAll('.sheet').forEach(function (s) {
      var inner = s.firstElementChild;
      if (!inner) return;
      var scale = actual ? 1 : Math.min(1, s.clientWidth / W);
      inner.style.transform = 'scale(' + scale + ')';
      s.style.height = (H * scale) + 'px';
    });
  }
  var btn = document.getElementById('zoom');
  if (btn) btn.addEventListener('click', function () {
    actual = !actual;
    document.body.classList.toggle('actual-size', actual);
    btn.textContent = actual ? 'Fit to screen' : 'Actual size';
    fit();
    window.scrollTo({ top: 0 });
  });
  fit();
  window.addEventListener('resize', fit);
  window.addEventListener('load', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
})();
</script>
</body>
</html>
`
}

// ---------------------------------------------------------------- export

/**
 * Builds everything the folder needs. Returns plain data so the caller can
 * write it however it likes (Electron writes files; a browser could zip it).
 */
export async function buildWebExport(project, options = {}) {
  const maxSide = options.maxSide ?? 1600
  const today = options.today ?? new Date()
  const size = FORMATS[project.format].page

  const iso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
  const folder = `${iso}-${slug(project.title)}`

  // One file per distinct photo, so the same picture used twice is stored once
  const files = []
  const srcMap = new Map()
  let n = 0
  for (const page of project.pages) {
    for (const el of page.elements) {
      if (el.type !== 'image' || !el.src || srcMap.has(el.src)) continue
      n += 1
      const { bytes, ext } = await toWebImage(el.src, maxSide)
      const name = `img/photo-${String(n).padStart(2, '0')}.${ext}`
      files.push({ name, bytes })
      srcMap.set(el.src, name)
    }
  }

  const swapped = {
    ...project,
    pages: project.pages.map((p) => ({
      ...p,
      elements: p.elements.map((el) =>
        el.type === 'image' && el.src && srcMap.has(el.src) ? { ...el, src: srcMap.get(el.src) } : el,
      ),
    })),
  }

  const pagesHtml = swapped.pages
    .map((p) => `<div class="sheet"><div class="sheet-inner">${renderToStaticMarkup(
      <PageView page={p} size={size} mode="print" />,
    )}</div></div>`)
    .join('\n')

  const dateLabel = today.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })
  const html = htmlDocument({
    title: project.title,
    size,
    pagesHtml,
    fontsHref: googleFontsHref(fontsUsed(project)),
    dateLabel,
  })

  const enc = (s) => new TextEncoder().encode(s)
  files.push({ name: 'newsletter.html', bytes: enc(html) })

  // The block to paste into the site's news.json, already punctuated.
  // The links go in a field of their own rather than into the body: a feed
  // that escapes its post text, as it should, would render a path written
  // in there as characters nobody can click.
  const newsEntry = {
    date: iso,
    title: project.title.toUpperCase(),
    body: `The ${dateLabel} newsletter is up.`,
    links: [
      { label: 'Read the newsletter', href: `newsletters/${folder}/newsletter.html` },
      { label: 'Print version (PDF)', href: `newsletters/${folder}/newsletter.pdf` },
    ],
    photos: [],
  }
  files.push({ name: 'news-entry.json', bytes: enc(JSON.stringify(newsEntry, null, 2) + '\n') })

  files.push({ name: 'HOW-TO-PUBLISH.txt', bytes: enc(howTo(folder, project.title)) })

  return { folder, files, newsEntry, pageCount: project.pages.length, photoCount: n }
}

function howTo(folder, title) {
  return `${title}
${'='.repeat(title.length)}

This folder holds the newsletter as a web page, as a PDF, and the photos
that go with it. Nothing here writes to your website on its own - you copy
it over when you are ready.

1. Copy this whole folder into your site, at:

      public/family/newsletters/${folder}/

   Keep the folder name. The page looks for its photos in the img folder
   beside it, so moving the HTML out on its own will break the pictures.

2. Open public/family/news.json and paste the block from news-entry.json
   into the "posts" list. Remember the comma: every post except the last
   one needs a comma after its closing brace.

   The two links are in a "links" field rather than written into the body,
   because a feed that escapes its post text would show a path typed in
   there as plain characters nobody can click. The labels are only
   suggestions - reword them to suit the site. On a Commodore-styled page,
   for instance:

      { "label": "LOAD \\"NEWSLETTER\\",8,1", "href": "..." }

3. Check the file is still valid JSON before you push:

      python3 -c "import json;json.load(open('public/family/news.json'));print('ok')"

4. Commit and push. The page goes live at:

      /family/newsletters/${folder}/newsletter.html

   It sits behind the same sign-in as the rest of the family section.

Notes
-----
newsletter.pdf is the print version, at true page size. If you want family
to be able to print it, add a second link to it in the post body.

The photos in img/ have been shrunk for the web. The originals inside your
.hobo project file are untouched and still print at full quality.
`
}
