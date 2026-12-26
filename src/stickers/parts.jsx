// Small pieces shared by many stickers.
// Stickers must not use ids (gradients, clip paths): the same sticker can be
// on a page many times, and ids would clash in print and on the web.

export const INK = '#2b2320'
export const GOLD = '#f2c14e'
export const RED = '#b3261e'
export const GREEN = '#1f5c3a'
export const CREAM = '#fff8ef'
export const WOOD = '#8b5e3c'

/** One sticker. `words` are extra words people might search for. */
export const sticker = (label, color, draw, words = '') => ({ label, color, draw, words })

/** Angles for things that repeat around a circle. */
export const around = (n, start = 0) => Array.from({ length: n }, (_, i) => start + (i * 360) / n)

export const turn = (a, x = 50, y = 50) => `rotate(${a} ${x} ${y})`

/** A line drawing with round ends. */
export const Line = ({ d, w = 3, c = INK, ...rest }) => (
  <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" {...rest} />
)

/** Darker or lighter areas that work over any color. */
export const Shade = ({ d, o = 0.15 }) => <path d={d} fill="#000000" opacity={o} />
export const Shine = ({ d, o = 0.35 }) => <path d={d} fill="#ffffff" opacity={o} />

export const Dots = ({ at, r = 3, c = INK }) => at.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={r} fill={c} />)

/** A five-pointed star centered on x, y. */
export const starPoints = (x, y, r, n = 5, inner = 0.42) =>
  Array.from({ length: n * 2 }, (_, i) => {
    const a = (Math.PI * i) / n - Math.PI / 2
    const d = i % 2 ? r * inner : r
    return `${(x + d * Math.cos(a)).toFixed(1)},${(y + d * Math.sin(a)).toFixed(1)}`
  }).join(' ')

export const Star = ({ x, y, r, c = GOLD, n, inner }) => <polygon points={starPoints(x, y, r, n, inner)} fill={c} />

export const Heart = ({ x, y, s = 1, c = RED }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} fill={c} d="M0 40 C-30 16 -44 0 -44 -18 C-44 -32 -32 -42 -20 -42 C-10 -42 -4 -36 0 -28 C4 -36 10 -42 20 -42 C32 -42 44 -32 44 -18 C44 0 30 16 0 40Z" />
)

export const Flame = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -16 C8 -6 8 2 0 4 C-8 2 -8 -6 0 -16Z" fill="#f28c28" />
    <path d="M0 -8 C4 -3 4 2 0 3 C-4 2 -4 -3 0 -8Z" fill="#ffe08a" />
  </g>
)

export const Eyes = ({ y = 48, gap = 16, r = 4.5, x = 50 }) => (
  <g>
    <Dots at={[[x - gap, y], [x + gap, y]]} r={r} />
    <Dots at={[[x - gap + r * 0.35, y - r * 0.35], [x + gap + r * 0.35, y - r * 0.35]]} r={r * 0.32} c="#ffffff" />
  </g>
)

export const Cheeks = ({ y = 60, gap = 26, x = 50, r = 6 }) => (
  <g fill="#e2445c" opacity=".35">
    <ellipse cx={x - gap} cy={y} rx={r} ry={r * 0.7} />
    <ellipse cx={x + gap} cy={y} rx={r} ry={r * 0.7} />
  </g>
)
