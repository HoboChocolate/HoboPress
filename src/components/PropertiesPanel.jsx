import { FONTS } from '../model.js'
import { STICKERS } from '../stickers.jsx'
import { PATTERNS } from './PageView.jsx'

const SWATCHES = ['#b3261e', '#1f5c3a', '#f2c14e', '#1d2b4f', '#fff8ef', '#ffffff', '#222222', '#8b5e3c', '#c0c7d1', '#d98fa0']

// Colour picker + quick swatches. Records one undo step per interaction.
function ColorField({ label, value, onChange, onCheckpoint }) {
  return (
    <div className="field">
      <label>{label}</label>
      <div className="color-row">
        <input
          type="color"
          value={value}
          onFocus={onCheckpoint}
          onChange={(e) => onChange(e.target.value, false)}
        />
        <div className="swatches">
          {SWATCHES.map((c) => (
            <button key={c} className={`swatch ${c === value ? 'on' : ''}`} style={{ background: c }} onClick={() => onChange(c, true)} title={c} />
          ))}
        </div>
      </div>
    </div>
  )
}

function Slider({ label, value, min, max, step = 1, onChange, onCheckpoint, suffix = '' }) {
  return (
    <div className="field">
      <label>
        {label} <span className="val">{Math.round(value * 100) / 100}{suffix}</span>
      </label>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onPointerDown={onCheckpoint}
        onKeyDown={onCheckpoint}
        onChange={(e) => onChange(Number(e.target.value), false)}
      />
    </div>
  )
}

export default function PropertiesPanel({ page, selected, onChangeEl, onCheckpoint, onChangePage, onDelete, onDuplicate, onArrange, onReplacePhoto, onEditText }) {
  if (!selected) {
    const bg = page.background
    const setBg = (patch, record = true) => onChangePage({ background: { ...bg, ...patch } }, record)
    return (
      <aside className="right-panel">
        <h3>{page.name}</h3>
        <p className="hint">Click something on the card to change it. These settings are for the page background.</p>
        <ColorField label="Background color" value={bg.color} onChange={(c, r) => setBg({ color: c }, r)} onCheckpoint={onCheckpoint} />
        <div className="field">
          <label>Pattern</label>
          <select value={bg.pattern || 'none'} onChange={(e) => setBg({ pattern: e.target.value })}>
            {Object.entries(PATTERNS).map(([id, p]) => (
              <option key={id} value={id}>{p.label}</option>
            ))}
          </select>
        </div>
        {bg.pattern && bg.pattern !== 'none' && (
          <ColorField label="Pattern color" value={bg.patternColor || '#ffffff'} onChange={(c, r) => setBg({ patternColor: c }, r)} onCheckpoint={onCheckpoint} />
        )}
        <div className="shortcuts">
          <h4>Handy keys</h4>
          <ul>
            <li><kbd>Ctrl</kbd>+<kbd>Z</kbd> undo, <kbd>Ctrl</kbd>+<kbd>Y</kbd> redo</li>
            <li><kbd>Del</kbd> remove selected item</li>
            <li><kbd>Ctrl</kbd>+<kbd>D</kbd> duplicate</li>
            <li>Arrow keys nudge (hold <kbd>Shift</kbd> for bigger steps)</li>
            <li>Hold <kbd>Alt</kbd> while dragging to turn off snapping</li>
            <li><kbd>Ctrl</kbd>+<kbd>S</kbd> save, <kbd>Ctrl</kbd>+<kbd>P</kbd> print preview</li>
          </ul>
        </div>
      </aside>
    )
  }

  const el = selected
  const set = (patch, record = true) => onChangeEl(patch, record)
  const title = { text: 'Text', image: 'Photo', sticker: 'Sticker', shape: 'Shape' }[el.type]

  return (
    <aside className="right-panel">
      <h3>{title}</h3>

      {el.type === 'text' && (
        <>
          <button className="btn block" onClick={onEditText}>✎ Edit words</button>
          <div className="field">
            <label>Font</label>
            <select value={el.fontFamily} onChange={(e) => set({ fontFamily: e.target.value })} style={{ fontFamily: `'${el.fontFamily}'` }}>
              {FONTS.map((f) => (
                <option key={f.id} value={f.id} style={{ fontFamily: `'${f.id}'` }}>{f.label}</option>
              ))}
            </select>
          </div>
          <Slider label="Size" value={el.fontSize} min={8} max={140} onChange={(v, r) => set({ fontSize: v }, r)} onCheckpoint={onCheckpoint} />
          <div className="field">
            <label>Style</label>
            <div className="btn-group">
              <button className={`btn small ${el.bold ? 'on' : ''}`} onClick={() => set({ bold: !el.bold })}><b>B</b></button>
              <button className={`btn small ${el.italic ? 'on' : ''}`} onClick={() => set({ italic: !el.italic })}><i>I</i></button>
              <button className={`btn small ${el.shadow ? 'on' : ''}`} onClick={() => set({ shadow: !el.shadow })} title="Soft shadow">S</button>
              <span className="gap" />
              {['left', 'center', 'right'].map((a) => (
                <button key={a} className={`btn small ${el.align === a ? 'on' : ''}`} onClick={() => set({ align: a })} title={`Align ${a}`}>
                  {a === 'left' ? '⇤' : a === 'center' ? '↔' : '⇥'}
                </button>
              ))}
            </div>
          </div>
          <ColorField label="Color" value={el.color} onChange={(c, r) => set({ color: c }, r)} onCheckpoint={onCheckpoint} />
          <Slider label="Line spacing" value={el.lineHeight} min={0.8} max={2.4} step={0.05} onChange={(v, r) => set({ lineHeight: v }, r)} onCheckpoint={onCheckpoint} />
        </>
      )}

      {el.type === 'image' && (
        <>
          <button className="btn block" onClick={onReplacePhoto}>{el.src ? '↻ Replace photo' : '+ Choose photo'}</button>
          {el.src && (
            <>
              <Slider label="Zoom" value={el.zoom || 1} min={1} max={3} step={0.05} onChange={(v, r) => set({ zoom: v }, r)} onCheckpoint={onCheckpoint} suffix="x" />
              <Slider label="Slide left / right" value={el.panX ?? 50} min={0} max={100} onChange={(v, r) => set({ panX: v }, r)} onCheckpoint={onCheckpoint} suffix="%" />
              <Slider label="Slide up / down" value={el.panY ?? 50} min={0} max={100} onChange={(v, r) => set({ panY: v }, r)} onCheckpoint={onCheckpoint} suffix="%" />
            </>
          )}
          <Slider label="Round corners" value={el.radius || 0} min={0} max={50} onChange={(v, r) => set({ radius: v }, r)} onCheckpoint={onCheckpoint} suffix="%" />
          <Slider label="Border" value={el.borderWidth || 0} min={0} max={30} onChange={(v, r) => set({ borderWidth: v }, r)} onCheckpoint={onCheckpoint} suffix="px" />
          {el.borderWidth > 0 && <ColorField label="Border color" value={el.borderColor} onChange={(c, r) => set({ borderColor: c }, r)} onCheckpoint={onCheckpoint} />}
          {el.src && <button className="btn block ghost" onClick={() => set({ src: null })}>Remove photo, keep frame</button>}
        </>
      )}

      {el.type === 'sticker' && (
        <>
          <div className="field">
            <label>Sticker</label>
            <select value={el.kind} onChange={(e) => set({ kind: e.target.value })}>
              {Object.entries(STICKERS).map(([k, s]) => (
                <option key={k} value={k}>{s.label}</option>
              ))}
            </select>
          </div>
          <ColorField label="Color" value={el.color} onChange={(c, r) => set({ color: c }, r)} onCheckpoint={onCheckpoint} />
          <Slider label="See-through" value={Math.round((1 - (el.opacity ?? 1)) * 100)} min={0} max={90} onChange={(v, r) => set({ opacity: 1 - v / 100 }, r)} onCheckpoint={onCheckpoint} suffix="%" />
        </>
      )}

      {el.type === 'shape' && (
        <>
          <ColorField label="Fill" value={el.fill} onChange={(c, r) => set({ fill: c }, r)} onCheckpoint={onCheckpoint} />
          <Slider label="See-through" value={Math.round((1 - (el.opacity ?? 1)) * 100)} min={0} max={90} onChange={(v, r) => set({ opacity: 1 - v / 100 }, r)} onCheckpoint={onCheckpoint} suffix="%" />
        </>
      )}

      <Slider label="Rotate" value={el.rotation || 0} min={-180} max={180} onChange={(v, r) => set({ rotation: v }, r)} onCheckpoint={onCheckpoint} suffix="°" />

      <div className="field">
        <label>Position and size (pixels, 96 per inch)</label>
        <div className="num-grid">
          {['x', 'y', 'w', 'h'].map((k) => (
            <label key={k} className="num">
              <span>{k === 'w' ? 'W' : k === 'h' ? 'H' : k.toUpperCase()}</span>
              <input type="number" value={el[k]} onChange={(e) => set({ [k]: Math.max(k === 'w' || k === 'h' ? 16 : -2000, Number(e.target.value) || 0) })} />
            </label>
          ))}
        </div>
      </div>

      <div className="field">
        <label>Layer</label>
        <div className="btn-group">
          <button className="btn small" onClick={() => onArrange('front')} title="Bring to front">⤒ Front</button>
          <button className="btn small" onClick={() => onArrange('up')} title="Forward one">↑</button>
          <button className="btn small" onClick={() => onArrange('down')} title="Back one">↓</button>
          <button className="btn small" onClick={() => onArrange('back')} title="Send to back">⤓ Back</button>
        </div>
      </div>

      <div className="row-2">
        <button className="btn block" onClick={onDuplicate}>⧉ Duplicate</button>
        <button className="btn block danger" onClick={onDelete}>🗑 Delete</button>
      </div>
    </aside>
  )
}
