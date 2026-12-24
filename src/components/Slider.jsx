export default function Slider({ label, value, min, max, step = 1, onChange, onCheckpoint, suffix = '' }) {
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
