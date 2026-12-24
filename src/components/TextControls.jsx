import { useMemo } from 'react'
import { FONTS } from '../model.js'
import { hasRuns } from '../richText.js'
import { RIBBONS, WARPS } from '../warp.js'
import ColorField from './ColorField.jsx'
import Slider from './Slider.jsx'
import WarpText from './WarpText.jsx'

const SIZES = [8, 10, 12, 14, 16, 18, 20, 24, 28, 32, 36, 48, 60, 72, 96, 120, 144]
const ALIGN = [['left', '⇤', 'Left'], ['center', '↔', 'Center'], ['right', '⇥', 'Right'], ['justify', '☰', 'Even on both sides']]

// Little pictures of each shape, for its button.
const SAMPLES = Object.entries(WARPS).map(([kind, w]) => ({
  kind,
  label: w.label,
  el: { type: 'text', text: kind === 'circle' ? 'AROUND WE GO ' : 'ABCDE', fontFamily: 'Lato', fontSize: 30, bold: true, color: '#2b2620', align: 'center', lineHeight: 1.2, warp: { kind, bend: w.bend || 0, ribbon: 'none' } },
}))

function SizeField({ value, mixed, onChange }) {
  const set = (n) => n && n !== value && onChange(Math.max(4, Math.min(600, Math.round(n * 10) / 10)))
  const next = (dir) => (dir > 0 ? SIZES.find((s) => s > value) || value + 12 : [...SIZES].reverse().find((s) => s < value) || value - 1)
  return (
    <div className="size-row">
      <button className="btn small" onClick={() => set(next(-1))} title="Smaller" aria-label="Smaller">A−</button>
      <input
        key={`${value}${mixed}`}
        type="number"
        min={4}
        max={600}
        defaultValue={mixed ? '' : value}
        placeholder="mixed"
        aria-label="Text size"
        onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
        onBlur={(e) => set(Number(e.target.value))}
      />
      <button className="btn small" onClick={() => set(next(1))} title="Bigger" aria-label="Bigger">A+</button>
    </div>
  )
}

/**
 * Everything about the look of words. `words` describes what will change (the
 * selected words while typing, or the whole box) and has the ways to change it:
 * set(style), setBox(fields), setWarp(fields or null).
 */
export default function TextControls({ el, words, onCheckpoint, onEditText, onFitText }) {
  const { style, mixed, typing, count } = words
  const warp = el.warp
  // While typing, the text box keeps its own undo steps for the words.
  const mark = typing ? () => {} : onCheckpoint
  const size = typing ? style.fontSize : el.fontSize
  const toggle = (key, face, title) => (
    <button className={`btn small ${style[key] && !mixed[key] ? 'on' : ''}`} aria-pressed={!!style[key] && !mixed[key]} onClick={() => words.set({ [key]: mixed[key] || !style[key] })} title={title} aria-label={title}>{face}</button>
  )
  const long = useMemo(() => el.text.split('\n').some((l) => l.length > 45), [el.text])

  return (
    <>
      {typing ? (
        <p className="text-scope" role="status">
          {count ? <><b>Changing the selected words.</b> Pick a font, size or color.</> : <><b>No words selected.</b> Drag across some words to change them, or choose a style for what you type next.</>}
        </p>
      ) : (
        <>
          <button className="btn block" onClick={onEditText}>✎ Edit words</button>
          <p className="hint">These change the whole box. To change just a few words, press Edit words and drag across them.</p>
        </>
      )}

      <div className="field">
        <label htmlFor="text-font">Font</label>
        <select id="text-font" value={mixed.fontFamily ? '' : style.fontFamily} onChange={(e) => words.set({ fontFamily: e.target.value })} style={{ fontFamily: mixed.fontFamily ? undefined : `'${style.fontFamily}'` }}>
          {mixed.fontFamily && <option value="" disabled>Mixed fonts</option>}
          {FONTS.map((f) => (
            <option key={f.id} value={f.id} style={{ fontFamily: `'${f.id}'` }}>{f.label}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label>Size</label>
        <SizeField value={size} mixed={typing && mixed.fontSize} onChange={(v) => words.set({ fontSize: v })} />
        <input type="range" min={8} max={140} value={size} aria-label="Text size slider" onPointerDown={mark} onKeyDown={mark} onChange={(e) => words.set({ fontSize: Number(e.target.value) }, false)} />
      </div>
      <div className="field">
        <label>Style</label>
        <div className="btn-group">
          {toggle('bold', <b>B</b>, 'Bold (Ctrl+B)')}
          {toggle('italic', <i>I</i>, 'Italic (Ctrl+I)')}
          {toggle('underline', <u>U</u>, 'Underline (Ctrl+U)')}
          {toggle('strike', <s>S</s>, 'Crossed out')}
        </div>
      </div>
      <ColorField label="Color" value={style.color} mixed={mixed.color} onChange={(c, r) => words.set({ color: c }, r)} onCheckpoint={mark} />
      <ColorField label="Highlight" value={style.highlight} mixed={mixed.highlight} allowNone onChange={(c, r) => words.set({ highlight: c }, r)} onCheckpoint={mark} />

      <h4 className="panel-section">The whole box</h4>
      {hasRuns(el) && !typing && (
        <button className="btn block" onClick={() => words.setBox({ runs: undefined })} title="Give every word in this box the same font, size and color">Make all the words match</button>
      )}
      <div className="field">
        <label>Line up</label>
        <div className="btn-group">
          {ALIGN.filter(([a]) => !(warp && a === 'justify')).map(([a, face, name]) => (
            <button key={a} className={`btn small ${el.align === a ? 'on' : ''}`} onClick={() => words.setBox({ align: a })} title={name} aria-label={name}>{face}</button>
          ))}
          <span className="gap" />
          <button className={`btn small ${el.shadow ? 'on' : ''}`} onClick={() => words.setBox({ shadow: !el.shadow })} title="Soft shadow">Shadow</button>
        </div>
      </div>

      <div className="field">
        <label>Bend the words</label>
        <div className="warp-grid">
          <button className={`warp-btn ${warp ? '' : 'on'}`} onClick={() => warp && words.setWarp(null)}>
            <span className="warp-pic plain">Aa</span>
            <small>None</small>
          </button>
          {SAMPLES.filter((s) => s.kind !== 'straight').map((s) => (
            <button key={s.kind} className={`warp-btn ${warp?.kind === s.kind ? 'on' : ''}`} onClick={() => words.setWarp({ kind: s.kind, bend: WARPS[s.kind].bend })}>
              <span className="warp-pic"><WarpText el={s.el} fit="xMidYMid meet" /></span>
              <small>{s.label}</small>
            </button>
          ))}
        </div>
      </div>
      {warp && warp.kind !== 'straight' && (
        <Slider label="How much bend" value={warp.bend} min={-100} max={100} onChange={(v, r) => words.setWarp({ bend: v }, r)} onCheckpoint={onCheckpoint} />
      )}
      <div className="field">
        <label htmlFor="text-ribbon">Ribbon behind the words</label>
        <select
          id="text-ribbon"
          value={warp?.ribbon || 'none'}
          onChange={(e) => {
            const ribbon = e.target.value
            if (ribbon === 'none' && warp?.kind === 'straight') words.setWarp(null)
            else words.setWarp({ ribbon, ribbonColor: warp?.ribbonColor || '#b3261e' })
          }}
        >
          {Object.entries(RIBBONS).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>
      </div>
      {warp && warp.ribbon !== 'none' && (
        <ColorField label="Ribbon color" value={warp.ribbonColor} onChange={(c, r) => words.setWarp({ ribbonColor: c }, r)} onCheckpoint={onCheckpoint} />
      )}
      {warp && long && <div className="warn">Bending works best on a few words. Press Enter while typing to split this into shorter lines.</div>}
      {warp && words.missing?.length > 0 && <div className="warn">These can't be bent, so they are left out: {words.missing.join(' ')}</div>}

      <Slider label="Outline" value={el.outlineWidth || 0} min={0} max={12} step={0.5} onChange={(v, r) => words.setBox({ outlineWidth: v }, r)} onCheckpoint={onCheckpoint} suffix="px" />
      {el.outlineWidth > 0 && <ColorField label="Outline color" value={el.outlineColor || '#ffffff'} onChange={(c, r) => words.setBox({ outlineColor: c }, r)} onCheckpoint={onCheckpoint} />}
      <Slider label="Space between letters" value={el.spacing || 0} min={-3} max={30} step={0.5} onChange={(v, r) => words.setBox({ spacing: v }, r)} onCheckpoint={onCheckpoint} suffix="px" />
      <Slider label="Line spacing" value={el.lineHeight} min={0.8} max={2.4} step={0.05} onChange={(v, r) => words.setBox({ lineHeight: v }, r)} onCheckpoint={onCheckpoint} />
      {!warp && (
        <>
          <div className="field">
            <label>Columns</label>
            <div className="btn-group">
              {[1, 2, 3].map((n) => (
                <button key={n} className={`btn small ${(el.columns || 1) === n ? 'on' : ''}`} onClick={() => words.setBox({ columns: n })}>{n}</button>
              ))}
            </div>
          </div>
          <button className="btn block" onClick={onFitText} title="Make the box just tall enough for its words">↕ Fit box to the words</button>
        </>
      )}
    </>
  )
}
