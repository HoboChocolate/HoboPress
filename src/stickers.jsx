// Stickers drawn as SVG (original artwork for HoboPress).
// Each draws in a 100 x 100 box; `c` is the main colour the user picks.
// The names (snowflake, turd...) are saved in people's projects, so don't rename them.
import { ANIMALS } from './stickers/animals.jsx'
import { FACES, PEOPLE } from './stickers/faces.jsx'
import {
  BIRTHDAY, CHRISTMAS, DEADDAY, DIWALI, EASTER, EID, HALLOWEEN, JEWISH, JUNETEENTH, KWANZAA, LUNAR,
  NEWYEAR, PARENTS, PATRICK, PATRIOTIC, THANKSGIVING, VALENTINE,
} from './stickers/holidays.jsx'
import { FOOD, NATURE, THINGS } from './stickers/objects.jsx'
import { SILLY } from './stickers/silly.jsx'

const snowflakeArm = (angle) => (
  <g key={angle} transform={`rotate(${angle} 50 50)`}>
    <line x1="50" y1="50" x2="50" y2="6" />
    <line x1="50" y1="20" x2="40" y2="11" />
    <line x1="50" y1="20" x2="60" y2="11" />
    <line x1="50" y1="34" x2="42" y2="27" />
    <line x1="50" y1="34" x2="58" y2="27" />
  </g>
)

const CLASSICS = {
  snowflake: {
    label: 'Snowflake',
    color: '#ffffff',
    draw: (c) => (
      <g stroke={c} strokeWidth="5" strokeLinecap="round" fill="none">
        {[0, 60, 120, 180, 240, 300].map(snowflakeArm)}
      </g>
    ),
  },
  star: {
    label: 'Star',
    color: '#f2c14e',
    draw: (c) => (
      <polygon
        fill={c}
        points="50,4 61,37 96,37 68,58 78,92 50,72 22,92 32,58 4,37 39,37"
      />
    ),
  },
  sparkle: {
    label: 'Sparkle',
    color: '#f2c14e',
    draw: (c) => <path fill={c} d="M50 2 C54 38 62 46 98 50 C62 54 54 62 50 98 C46 62 38 54 2 50 C38 46 46 38 50 2Z" />,
  },
  tree: {
    label: 'Tree',
    color: '#1f5c3a',
    draw: (c) => (
      <g>
        <rect x="43" y="80" width="14" height="16" fill="#6b4226" />
        <polygon fill={c} points="50,8 74,40 62,40 82,62 66,62 88,84 12,84 34,62 18,62 38,40 26,40" />
        <polygon fill="#f2c14e" points="50,0 53,8 61,8 55,13 57,21 50,16 43,21 45,13 39,8 47,8" />
        <circle cx="42" cy="50" r="3.5" fill="#b3261e" />
        <circle cx="60" cy="66" r="3.5" fill="#f2c14e" />
        <circle cx="38" cy="74" r="3.5" fill="#ffffff" />
        <circle cx="56" cy="34" r="3" fill="#ffffff" />
      </g>
    ),
  },
  ornament: {
    label: 'Ornament',
    color: '#b3261e',
    draw: (c) => (
      <g>
        <path d="M50 4 q8 0 8 8" fill="none" stroke="#9a8a6a" strokeWidth="3" />
        <rect x="40" y="12" width="20" height="12" rx="2" fill="#c9a94a" />
        <circle cx="50" cy="60" r="36" fill={c} />
        <path d="M16 56 q34 14 68 0" fill="none" stroke="#ffffff" strokeOpacity=".7" strokeWidth="4" />
        <path d="M18 70 q32 12 64 0" fill="none" stroke="#f2c14e" strokeOpacity=".9" strokeWidth="3" />
        <ellipse cx="36" cy="44" rx="8" ry="5" fill="#ffffff" opacity=".35" transform="rotate(-30 36 44)" />
      </g>
    ),
  },
  gift: {
    label: 'Gift',
    color: '#b3261e',
    draw: (c) => (
      <g>
        <rect x="12" y="40" width="76" height="54" rx="3" fill={c} />
        <rect x="8" y="28" width="84" height="16" rx="3" fill={c} />
        <rect x="44" y="28" width="12" height="66" fill="#f2c14e" />
        <path d="M50 28 C30 6 18 18 30 28 Z M50 28 C70 6 82 18 70 28 Z" fill="#f2c14e" />
      </g>
    ),
  },
  candycane: {
    label: 'Candy cane',
    color: '#b3261e',
    draw: (c) => (
      <g fill="none" strokeLinecap="round">
        <path d="M62 94 V34 a18 18 0 0 0 -36 0" stroke="#ffffff" strokeWidth="14" />
        <path d="M62 94 V34 a18 18 0 0 0 -36 0" stroke={c} strokeWidth="14" strokeDasharray="8 8" />
      </g>
    ),
  },
  holly: {
    label: 'Holly',
    color: '#1f5c3a',
    draw: (c) => (
      <g>
        <path fill={c} d="M50 52 C40 40 30 46 22 38 C24 46 14 48 10 54 C18 54 20 62 14 68 C26 64 36 66 50 52Z" />
        <path fill={c} d="M50 52 C60 40 70 46 78 38 C76 46 86 48 90 54 C82 54 80 62 86 68 C74 64 64 66 50 52Z" />
        <circle cx="44" cy="54" r="7" fill="#b3261e" />
        <circle cx="56" cy="54" r="7" fill="#b3261e" />
        <circle cx="50" cy="44" r="7" fill="#b3261e" />
      </g>
    ),
  },
  bell: {
    label: 'Bell',
    color: '#d4a82a',
    draw: (c) => (
      <g>
        <path fill={c} d="M50 12 C30 12 26 30 26 50 C26 64 20 70 14 76 H86 C80 70 74 64 74 50 C74 30 70 12 50 12Z" />
        <circle cx="50" cy="84" r="8" fill={c} />
        <rect x="46" y="4" width="8" height="10" rx="3" fill={c} />
      </g>
    ),
  },
  heart: {
    label: 'Heart',
    color: '#b3261e',
    draw: (c) => <path fill={c} d="M50 90 C20 66 6 50 6 32 C6 18 18 8 30 8 C40 8 46 14 50 22 C54 14 60 8 70 8 C82 8 94 18 94 32 C94 50 80 66 50 90Z" />,
  },
  snowman: {
    label: 'Snowman',
    color: '#ffffff',
    draw: (c) => (
      <g>
        <circle cx="50" cy="72" r="24" fill={c} stroke="#c8d6e5" strokeWidth="2" />
        <circle cx="50" cy="34" r="17" fill={c} stroke="#c8d6e5" strokeWidth="2" />
        <rect x="36" y="4" width="28" height="16" fill="#222" />
        <rect x="30" y="18" width="40" height="4" fill="#222" />
        <circle cx="44" cy="31" r="2.5" fill="#222" />
        <circle cx="56" cy="31" r="2.5" fill="#222" />
        <polygon points="50,36 62,39 50,41" fill="#e8772e" />
        <path d="M34 50 h32" stroke="#b3261e" strokeWidth="6" strokeLinecap="round" />
        <circle cx="50" cy="64" r="2.5" fill="#222" />
        <circle cx="50" cy="76" r="2.5" fill="#222" />
      </g>
    ),
  },
  wreath: {
    label: 'Wreath',
    color: '#1f5c3a',
    draw: (c) => (
      <g>
        <circle cx="50" cy="50" r="34" fill="none" stroke={c} strokeWidth="16" strokeDasharray="6 3" />
        <circle cx="50" cy="50" r="34" fill="none" stroke={c} strokeWidth="10" />
        {[20, 80, 140, 200, 260, 320].map((a) => (
          <circle key={a} cx={50 + 34 * Math.cos((a * Math.PI) / 180)} cy={50 + 34 * Math.sin((a * Math.PI) / 180)} r="4" fill="#b3261e" />
        ))}
        <path d="M50 84 l-12 12 M50 84 l12 12" stroke="#b3261e" strokeWidth="5" strokeLinecap="round" />
        <path d="M50 84 C36 72 30 90 50 84 C70 90 64 72 50 84Z" fill="#b3261e" />
      </g>
    ),
  },
  sun: {
    label: 'Sun',
    color: '#f2a93b',
    draw: (c) => (
      <g fill={c} stroke={c}>
        <circle cx="50" cy="50" r="20" stroke="none" />
        <g strokeWidth="6" strokeLinecap="round">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line key={a} x1="50" y1="18" x2="50" y2="6" transform={`rotate(${a} 50 50)`} />
          ))}
        </g>
      </g>
    ),
  },
  flower: {
    label: 'Flower',
    color: '#d98fa0',
    draw: (c) => (
      <g>
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} cx="50" cy="27" rx="14" ry="22" fill={c} transform={`rotate(${a} 50 50)`} />
        ))}
        <circle cx="50" cy="50" r="12" fill="#f2c14e" />
      </g>
    ),
  },
  house: {
    label: 'House',
    color: '#8b5e3c',
    draw: (c) => (
      <g>
        <polygon points="50,8 94,46 82,46 82,92 18,92 18,46 6,46" fill={c} />
        <rect x="42" y="62" width="16" height="30" fill="#fff8ef" />
        <rect x="26" y="52" width="12" height="12" fill="#fff8ef" />
        <rect x="62" y="52" width="12" height="12" fill="#fff8ef" />
      </g>
    ),
  },
  paw: {
    label: 'Paw print',
    color: '#5a4636',
    draw: (c) => (
      <g fill={c}>
        <ellipse cx="50" cy="66" rx="22" ry="18" />
        <ellipse cx="22" cy="40" rx="9" ry="12" transform="rotate(-20 22 40)" />
        <ellipse cx="40" cy="24" rx="9" ry="12" />
        <ellipse cx="60" cy="24" rx="9" ry="12" />
        <ellipse cx="78" cy="40" rx="9" ry="12" transform="rotate(20 78 40)" />
      </g>
    ),
  },
}

const classics = (...kinds) => Object.fromEntries(kinds.map((k) => [k, CLASSICS[k]]))

// The order here is the order in the Stickers tab. A few favorites come first,
// then the holidays, roughly in the order they fall in the year.
export const STICKER_GROUPS = [
  ['Stars, hearts and nature', { ...classics('star', 'sparkle', 'heart', 'sun', 'flower'), ...NATURE }],
  ['Silly stuff', SILLY],
  ['Faces', FACES],
  ['People', PEOPLE],
  ['Animals', { ...classics('paw'), ...ANIMALS }],
  ['Food', FOOD],
  ['Things', { ...classics('house'), ...THINGS }],
  ['Birthdays', BIRTHDAY],
  ['New Year', NEWYEAR],
  ['Lunar New Year', LUNAR],
  ['Valentine’s and weddings', VALENTINE],
  ['St. Patrick’s Day', PATRICK],
  ['Ramadan and Eid', EID],
  ['Easter', EASTER],
  ['Mother’s and Father’s Day', PARENTS],
  ['Juneteenth', JUNETEENTH],
  ['Patriotic days', PATRIOTIC],
  ['Halloween', HALLOWEEN],
  ['Diwali', DIWALI],
  ['Day of the Dead and fiestas', DEADDAY],
  ['Thanksgiving', THANKSGIVING],
  ['Hanukkah and Jewish holidays', JEWISH],
  ['Christmas and winter', { ...classics('tree', 'ornament', 'gift', 'candycane', 'holly', 'wreath', 'bell', 'snowman', 'snowflake'), ...CHRISTMAS }],
  ['Kwanzaa', KWANZAA],
].map(([label, stickers]) => ({ label, stickers }))

export const STICKERS = Object.assign({}, ...STICKER_GROUPS.map((g) => g.stickers))

const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f’'.]/g, '').toLowerCase()

/** The groups with only the stickers that match every word typed. "cats" also finds "cat". */
export function findStickers(query, group = '') {
  const words = plain(query).split(/\s+/).filter(Boolean).map((w) => (w.length > 3 ? w.replace(/s$/, '') : w))
  return STICKER_GROUPS.flatMap((g) => {
    if (group && g.label !== group) return []
    const hits = Object.entries(g.stickers).filter(([, s]) => {
      const text = plain(`${s.label} ${s.words || ''} ${g.label}`)
      return words.every((w) => text.split(/[\s-]+/).some((t) => t.startsWith(w)))
    })
    return hits.length ? [{ label: g.label, stickers: hits }] : []
  })
}

export function StickerSvg({ kind, color, style }) {
  const s = STICKERS[kind] || STICKERS.star
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: '100%', height: '100%', display: 'block', overflow: 'visible', ...style }}>
      {s.draw(color || s.color)}
    </svg>
  )
}
