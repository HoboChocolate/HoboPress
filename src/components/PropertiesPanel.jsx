import { STICKERS, STICKER_GROUPS } from '../stickers.jsx'
import ColorField, { UsedColors } from './ColorField.jsx'
import Slider from './Slider.jsx'
import TextControls from './TextControls.jsx'
import { PATTERNS } from './PageView.jsx'

const ROLES = [
  ['', 'Ordinary text'],
  ['masthead', 'Newsletter name'],
  ['headline', 'Headline'],
  ['article', 'Story'],
  ['caption', 'Photo caption'],
]

function Panel({ page, selected, onChangeEl, onCheckpoint, onChangePage, onDelete, onDuplicate, onArrange, onReplacePhoto, onEdit3D, onEditText, onFitText, words, ai, pageTools }) {
  if (!selected) {
    const bg = page.background
    const setBg = (patch, record = true) => onChangePage({ background: { ...bg, ...patch } }, record)
    return (
      <aside className="right-panel">
        <h3>{page.name}</h3>
        <p className="hint">Click something on the page to change it. These settings are for the page background.</p>
        {pageTools && (
          <div className="field">
            <label>This page ({pageTools.index + 1} of {pageTools.count})</label>
            <div className="btn-group">
              <button className="btn small" onClick={() => pageTools.move(-1)} disabled={pageTools.index === 0} title="Move this page earlier">← Earlier</button>
              <button className="btn small" onClick={() => pageTools.move(1)} disabled={pageTools.index === pageTools.count - 1} title="Move this page later">Later →</button>
              <button className="btn small" onClick={pageTools.duplicate} title="Make a copy of this page">⧉ Copy</button>
              <button className="btn small danger" onClick={pageTools.remove} disabled={pageTools.count <= 1} title="Delete this page">🗑</button>
            </div>
          </div>
        )}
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
    <aside
      className="right-panel"
      // Pressing a button here must not take the selection away from the words.
      onMouseDown={(e) => words?.typing && e.target.closest('button') && e.preventDefault()}
    >
      <h3>{title}</h3>

      {el.type === 'text' && (
        <>
          <TextControls el={el} words={words} onCheckpoint={onCheckpoint} onEditText={onEditText} onFitText={onFitText} />
          <div className="field">
            <label>This text is a</label>
            <select value={el.role || ''} onChange={(e) => set({ role: e.target.value, ...(e.target.value === 'article' && el.notes === undefined ? { notes: '' } : {}) })}>
              {ROLES.map(([id, label]) => (
                <option key={id} value={id}>{label}</option>
              ))}
            </select>
          </div>
          {el.role === 'article' && (
            <div className="ai-box">
              <label htmlFor={`notes-${el.id}`}>Notes for this story</label>
              <textarea
                id={`notes-${el.id}`}
                rows={4}
                placeholder="Jot down a few words: who, what, where, anything funny. For example: Emma's soccer season, won the final 3-2, pizza party after."
                value={el.notes || ''}
                onFocus={onCheckpoint}
                onChange={(e) => set({ notes: e.target.value }, false)}
              />
              <button className="btn block" disabled={!ai?.available || ai?.busy} onClick={ai?.write} title={ai?.available ? 'Have Claude write this story from your notes' : 'Coming in a future version'}>
                {ai?.busy ? 'Writing…' : '✨ Write it for me'}
              </button>
              {!ai?.available && <p className="hint">Coming soon: HoboPress will turn your notes into a story. For now, your notes are saved with the newsletter.</p>}
            </div>
          )}
        </>
      )}

      {el.type === 'image' && (
        <>
          {el.stereo && onEdit3D && <button className="btn primary block" onClick={onEdit3D}>👓 3D settings</button>}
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
          {el.src && <button className="btn block ghost" onClick={() => set({ src: null, stereo: undefined })}>Remove photo, keep frame</button>}
        </>
      )}

      {el.type === 'sticker' && (
        <>
          <div className="field">
            <label>Sticker</label>
            <select value={el.kind} onChange={(e) => {
                const kind = e.target.value
                // Keep a color the person picked, but not the last sticker's usual one.
                set(el.color === STICKERS[el.kind]?.color ? { kind, color: STICKERS[kind].color } : { kind })
              }}>
              {STICKER_GROUPS.map((g) => (
                <optgroup key={g.label} label={g.label}>
                  {Object.entries(g.stickers).map(([k, s]) => <option key={k} value={k}>{s.label}</option>)}
                </optgroup>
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
          {el.shape !== 'ellipse' && (
            <Slider label="Round corners" value={el.radius || 0} min={0} max={60} onChange={(v, r) => set({ radius: v }, r)} onCheckpoint={onCheckpoint} suffix="px" />
          )}
          <Slider label="Border" value={el.strokeWidth || 0} min={0} max={20} onChange={(v, r) => set({ strokeWidth: v }, r)} onCheckpoint={onCheckpoint} suffix="px" />
          {el.strokeWidth > 0 && <ColorField label="Border color" value={el.strokeColor || '#ffffff'} onChange={(c, r) => set({ strokeColor: c }, r)} onCheckpoint={onCheckpoint} />}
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

export default function PropertiesPanel({ usedColors, ...props }) {
  return (
    <UsedColors.Provider value={usedColors}>
      <Panel {...props} />
    </UsedColors.Provider>
  )
}
