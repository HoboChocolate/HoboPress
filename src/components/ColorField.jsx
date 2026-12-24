import { createContext, useContext, useRef, useState } from 'react'
import { PALETTE, hexToHsv, hsvToHex, readHex } from '../colors.js'

/** The colors already used in this project, offered first. */
export const UsedColors = createContext([])

const clamp = (n) => Math.max(0, Math.min(1, n))

// A square to pick how strong and bright, and a strip to pick the color.
function Mixer({ value, onStart, onPick }) {
  // Kept here too, because black and gray forget which color they came from.
  const [hsv, setHsv] = useState(() => hexToHsv(value))
  const cur = hsvToHex(hsv) === value ? hsv : { ...hexToHsv(value), ...(hexToHsv(value).s ? {} : { h: hsv.h }) }
  const square = useRef(null)

  const pick = (next) => {
    setHsv(next)
    onPick(hsvToHex(next))
  }
  const at = (e) => {
    const r = square.current.getBoundingClientRect()
    pick({ h: cur.h, s: clamp((e.clientX - r.left) / r.width), v: clamp(1 - (e.clientY - r.top) / r.height) })
  }
  const nudge = (e) => {
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]
    if (!d) return
    e.preventDefault()
    if (!e.repeat) onStart()
    pick({ h: cur.h, s: clamp(cur.s + d[0] * 0.03), v: clamp(cur.v + d[1] * 0.03) })
  }
  return (
    <>
      <div
        ref={square}
        className="mix-square"
        style={{ backgroundColor: `hsl(${cur.h} 100% 50%)` }}
        tabIndex={0}
        role="slider"
        aria-label="Shade"
        aria-valuenow={Math.round(cur.v * 100)}
        aria-valuetext={value}
        onKeyDown={nudge}
        onPointerDown={(e) => {
          e.preventDefault() // keeps the selected words selected
          e.currentTarget.setPointerCapture(e.pointerId)
          onStart()
          at(e)
        }}
        onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && at(e)}
      >
        <i style={{ left: `${cur.s * 100}%`, top: `${(1 - cur.v) * 100}%`, background: value }} />
      </div>
      <input
        className="mix-hue"
        type="range"
        min={0}
        max={359}
        value={Math.round(cur.h)}
        aria-label="Color"
        onPointerDown={onStart}
        onKeyDown={(e) => !e.repeat && onStart()}
        onChange={(e) => {
          const h = Number(e.target.value)
          // Moving the strip on black, white or gray should show some color.
          pick(cur.s < 0.05 || cur.v < 0.05 ? { h, s: 0.8, v: 0.8 } : { ...cur, h })
        }}
      />
    </>
  )
}

/**
 * Quick colors, with a full picker under "More colors".
 * onChange(color, record): record is false while dragging, after onCheckpoint
 * saved the starting point, so one drag is one step to undo.
 */
export default function ColorField({ label, value, mixed, allowNone, onChange, onCheckpoint }) {
  const used = useContext(UsedColors)
  const [open, setOpen] = useState(false)
  const now = readHex(value || '') || '#ffffff'

  const swatch = (c) => (
    <button key={c} className={`swatch ${!mixed && c === value ? 'on' : ''}`} style={{ background: c }} onClick={() => onChange(c, true)} title={c} aria-label={`Color ${c}`} />
  )
  const fromScreen = async () => {
    try {
      const { sRGBHex } = await new window.EyeDropper().open()
      const c = readHex(sRGBHex)
      if (c) onChange(c, true)
    } catch {
      // Escape was pressed.
    }
  }

  return (
    <div className="field color-field">
      <label>
        {label} <span className="val">{mixed ? 'mixed' : value || 'none'}</span>
      </label>
      <div className="color-row">
        <button
          className={`color-now ${value ? '' : 'none'} ${mixed ? 'mixed' : ''}`}
          style={value && !mixed ? { background: value } : undefined}
          onClick={() => setOpen(!open)}
          title="Open the color picker"
          aria-label={`${label}: open the color picker`}
          aria-expanded={open}
        />
        <div className="swatches">
          {allowNone && <button className={`swatch none ${value ? '' : 'on'}`} onClick={() => onChange('', true)} title="None" aria-label="No color" />}
          {PALETTE[0][1].map(swatch)}
          {swatch('#222222')}
          {swatch('#ffffff')}
        </div>
      </div>
      <button className="btn small more-colors" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? 'Fewer colors ▴' : 'More colors ▾'}</button>
      {open && (
        <div className="color-more">
          <Mixer value={now} onStart={onCheckpoint} onPick={(c) => onChange(c, false)} />
          <div className="hex-row">
            <input
              key={now}
              type="text"
              defaultValue={now}
              aria-label="Color code"
              title="A color code, such as #b3261e"
              spellCheck={false}
              onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
              onBlur={(e) => {
                const c = readHex(e.target.value)
                if (c && c !== value) onChange(c, true)
                else e.target.value = now
              }}
            />
            {window.EyeDropper && <button className="btn small" onClick={fromScreen} title="Click anywhere on the screen, such as a photo, to copy its color">💧 Copy from screen</button>}
          </div>
          {used.length > 0 && (
            <>
              <h5>Used in this project</h5>
              <div className="swatches">{used.map(swatch)}</div>
            </>
          )}
          {PALETTE.map(([name, colors]) => (
            <div key={name}>
              <h5>{name}</h5>
              <div className="swatches">{colors.map(swatch)}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
