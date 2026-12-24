import { useWarpReady, warpShape } from '../warpStore.js'

// Bent words, drawn to fill the box they are given.
export default function WarpText({ el, fit = 'none' }) {
  useWarpReady()
  const shape = warpShape(el)
  if (!shape) return null
  const { layers, box } = shape
  const back = layers.some((l) => l.part === 'ribbon') ? 'ribbon' : 'letters'
  return (
    <svg
      role="img"
      aria-label={el.text}
      width="100%"
      height="100%"
      viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`}
      preserveAspectRatio={fit}
      style={{ display: 'block', overflow: 'visible' }}
    >
      {el.shadow && (
        <g style={{ filter: 'blur(2.5px)' }} opacity=".35" transform="translate(0 2.5)">
          {layers.filter((l) => l.part === back).map((l, i) => <path key={i} d={l.d} />)}
        </g>
      )}
      {layers.map((l, i) => {
        const line = l.part === 'letters' ? (el.outlineWidth || 0) * 2 : 0
        return (
          <g key={i}>
            {line > 0 && <path d={l.d} fill="none" stroke={el.outlineColor || '#ffffff'} strokeWidth={line + (l.thicken || 0)} strokeLinejoin="round" />}
            <path d={l.d} fill={l.fill} stroke={l.thicken ? l.fill : undefined} strokeWidth={l.thicken || undefined} />
          </g>
        )
      })}
    </svg>
  )
}
