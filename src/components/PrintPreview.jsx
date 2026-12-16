import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import PageView from './PageView.jsx'
import Scaled from './Scaled.jsx'
import { FORMATS, PAPERS, inch } from '../model.js'
import { printPaper, savePdf, exportWeb } from '../storage.js'

const LETTER_L = { w: inch(11), h: inch(8.5) }
const LETTER_P = { w: inch(8.5), h: inch(11) }

/**
 * Works out the printed sheets. Each sheet has a size (px) and a list of
 * slots: { page, x, y }. `side` is used for the "which sides" filter.
 */
export function layoutSheets(project, paperId) {
  const f = FORMATS[project.format]
  const ps = f.page
  const byName = (n) => project.pages.find((p) => p.name === n) || project.pages[0]

  if (paperId === 'letterPage') {
    // Newsletters: one page per letter sheet, in order.
    return project.pages.map((page, i) => ({ size: ps, side: i % 2 ? 'even' : 'odd', label: page.name, slots: [{ page, x: 0, y: 0 }] }))
  }

  if (paperId === 'letterFold') {
    return [
      { size: LETTER_L, side: 'outside', label: 'Sheet 1: outside (back + front cover)', slots: [{ page: byName('Back'), x: 0, y: 0 }, { page: byName('Front cover'), x: ps.w, y: 0 }] },
      { size: LETTER_L, side: 'inside', label: 'Sheet 2: inside', slots: [{ page: byName('Inside left'), x: 0, y: 0 }, { page: byName('Inside right'), x: ps.w, y: 0 }] },
    ]
  }

  if (paperId === 'letter2up') {
    const landscapeCard = ps.w > ps.h
    const sheet = landscapeCard ? LETTER_P : LETTER_L
    const mk = (page, side, label) => {
      const slots = landscapeCard
        ? [0, 1].map((i) => ({ page, x: (sheet.w - ps.w) / 2, y: (sheet.h - ps.h * 2) / 2 + i * ps.h }))
        : [0, 1].map((i) => ({ page, x: (sheet.w - ps.w * 2) / 2 + i * ps.w, y: (sheet.h - ps.h) / 2 }))
      return { size: sheet, side, label, slots, cropMarks: true }
    }
    return [mk(byName('Front'), 'outside', 'Sheet 1: fronts (2 cards)'), mk(byName('Back'), 'inside', 'Sheet 2: backs (2 cards)')]
  }

  // One card per sheet on 5x7 stock
  return [
    { size: ps, side: 'outside', label: 'Front', slots: [{ page: byName('Front'), x: 0, y: 0 }] },
    { size: ps, side: 'inside', label: 'Back', slots: [{ page: byName('Back'), x: 0, y: 0 }] },
  ]
}

function CropMarks({ sheet, ps }) {
  const xs = [...new Set(sheet.slots.flatMap((s) => [s.x, s.x + ps.w]))]
  const ys = [...new Set(sheet.slots.flatMap((s) => [s.y, s.y + ps.h]))]
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys)
  const L = 22, G = 6
  const lines = []
  xs.forEach((x) => {
    lines.push({ x1: x, y1: minY - G - L, x2: x, y2: minY - G })
    lines.push({ x1: x, y1: maxY + G, x2: x, y2: maxY + G + L })
  })
  ys.forEach((y) => {
    lines.push({ x1: minX - G - L, y1: y, x2: minX - G, y2: y })
    lines.push({ x1: maxX + G, y1: y, x2: maxX + G + L, y2: y })
  })
  return (
    <svg width={sheet.size.w} height={sheet.size.h} style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none' }}>
      {lines.map((l, i) => (
        <line key={i} {...l} stroke="#555" strokeWidth="0.75" />
      ))}
    </svg>
  )
}

function Sheet({ sheet, ps }) {
  return (
    <div className="sheet" style={{ width: sheet.size.w, height: sheet.size.h, position: 'relative', background: '#fff', overflow: 'hidden' }}>
      {sheet.slots.map((s, i) => (
        <div key={i} style={{ position: 'absolute', left: s.x, top: s.y }}>
          <PageView page={s.page} size={ps} mode="print" />
        </div>
      ))}
      {sheet.cropMarks && <CropMarks sheet={sheet} ps={ps} />}
    </div>
  )
}

export default function PrintPreview({ project, onClose, notify }) {
  const f = FORMATS[project.format]
  const [paper, setPaper] = useState(f.paperOptions[0])
  const [sides, setSides] = useState('all')
  const [busy, setBusy] = useState(false)
  const allSheets = useMemo(() => layoutSheets(project, paper), [project, paper])
  const sheets = allSheets.filter((s) => sides === 'all' || s.side === sides)
  const sheetSize = allSheets[0].size
  const previewScale = Math.min(560 / sheetSize.w, 460 / sheetSize.h)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const pageCss = `@page { size: ${sheetSize.w / 96}in ${sheetSize.h / 96}in; margin: 0; }`

  const run = async (fn, okMsg) => {
    setBusy(true)
    try {
      await document.fonts.ready
      const res = await fn()
      if (okMsg && res) notify(okMsg(res))
    } catch (err) {
      notify(`Something went wrong: ${err.message}`)
    } finally {
      setBusy(false)
    }
  }

  // The HTML always carries every page, but the PDF is whatever the print
  // view is showing. If a side filter is on, those two would disagree, so
  // clear it first and let the portal repaint before the PDF is taken.
  const exportForWeb = async () => {
    if (sides !== 'all') {
      setSides('all')
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
    }
    // Loaded on demand: the exporter pulls in react-dom/server, which is
    // about 150 kB the app has no use for until this button is pressed.
    const { buildWebExport } = await import('../webExport.jsx')
    const bundle = await buildWebExport(project)
    const root = await exportWeb(bundle)
    return root && { root, bundle }
  }

  const emptyFrames = project.pages.flatMap((p) => p.elements.filter((e) => e.type === 'image' && !e.src).map(() => p.name))

  const isNews = paper === 'letterPage'
  const sideLabels = paper === 'letterFold' ? ['Outside only', 'Inside only'] : ['Fronts only', 'Backs only']
  const sideValues = isNews ? ['odd', 'even'] : ['outside', 'inside']
  const showSides = !isNews || project.pages.length > 1

  return (
    <>
      <div className="modal-backdrop" onPointerDown={onClose}>
        <div className="modal print-modal" onPointerDown={(e) => e.stopPropagation()}>
          <header className="modal-head">
            <h2>Print preview</h2>
            <button className="btn ghost" onClick={onClose} aria-label="Close">✕</button>
          </header>
          <div className="print-body">
            <div className="print-sheets">
              {sheets.map((s, i) => (
                <figure key={i}>
                  <Scaled w={s.size.w} h={s.size.h} scale={previewScale} className="paper">
                    <Sheet sheet={s} ps={f.page} />
                  </Scaled>
                  <figcaption>{s.label}</figcaption>
                </figure>
              ))}
            </div>
            <div className="print-options">
              <div className="field">
                <label>Paper</label>
                <select value={paper} onChange={(e) => setPaper(e.target.value)}>
                  {f.paperOptions.map((id) => (
                    <option key={id} value={id}>{PAPERS[id].label}</option>
                  ))}
                </select>
              </div>
              {showSides && (
                <div className="field">
                  <label>{isNews ? 'Which pages' : 'Which sides'}</label>
                  <select value={sides} onChange={(e) => setSides(e.target.value)}>
                    <option value="all">{isNews ? `All ${project.pages.length} pages` : 'Both sides'}</option>
                    <option value={sideValues[0]}>{isNews ? 'Odd pages only (1, 3, 5…)' : sideLabels[0]}</option>
                    <option value={sideValues[1]}>{isNews ? 'Even pages only (2, 4, 6…)' : sideLabels[1]}</option>
                  </select>
                </div>
              )}
              {emptyFrames.length > 0 && (
                <div className="warn">
                  {emptyFrames.length === 1 ? '1 photo frame is' : `${emptyFrames.length} photo frames are`} still empty
                  {' '}({[...new Set(emptyFrames)].join(', ')}). Empty frames are left blank when printed.
                </div>
              )}
              <div className="tips">
                <h4>Printing tips</h4>
                <ul>
                  {paper === 'letterFold' && <li>Print double-sided and choose <b>flip on short edge</b>. Then fold the sheet in half with the front cover facing out.</li>}
                  {paper === 'letterFold' && <li>No double-sided printer? Print <b>Outside only</b>, put the sheet back in the tray, then print <b>Inside only</b>.</li>}
                  {paper === 'letter2up' && <li>Each sheet makes two cards. Cut along the small marks at the edges.</li>}
                  {paper === 'card5x7' && <li>Set the paper size to 5 x 7 in your printer settings and load card stock.</li>}
                  {isNews && project.pages.length > 1 && <li>To print on both sides, choose <b>double-sided, flip on long edge</b>.</li>}
                  {isNews && project.pages.length > 1 && <li>No double-sided printer? Print <b>Odd pages only</b>, put the stack back in the tray, then print <b>Even pages only</b>.</li>}
                  {isNews && <li>Keep words and photos inside the dashed margin line you see while editing. Most home printers can't print the very edge of the paper.</li>}
                  {!isNews && <li>Turn on <b>borderless</b> printing if your printer has it, for color right to the edge.</li>}
                  <li>Set scale to <b>100%</b> (or "actual size") so the {isNews ? 'newsletter' : 'card'} prints at its true size.</li>
                </ul>
              </div>
              <div className="print-actions">
                <button className="btn primary block" disabled={busy} onClick={() => run(printPaper)}>🖨 Print…</button>
                <button className="btn block" disabled={busy} onClick={() => run(() => savePdf(project.title), (p) => `PDF saved to ${p}`)}>
                  ⤓ Save as PDF
                </button>
                <button
                  className="btn block"
                  disabled={busy}
                  onClick={() => run(exportForWeb, ({ root, bundle }) =>
                    `Exported ${bundle.pageCount} page${bundle.pageCount === 1 ? '' : 's'} to ${root}`)}
                >
                  ⇪ Export for the web…
                </button>
                <button className="btn ghost block" onClick={onClose}>Back to editing</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {createPortal(
        <div className="print-root">
          <style>{pageCss}</style>
          {sheets.map((s, i) => (
            <Sheet key={i} sheet={s} ps={f.page} />
          ))}
        </div>,
        document.body,
      )}
    </>
  )
}
