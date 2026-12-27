import { Cheeks, Dots, Eyes, GOLD, INK, Line, Shade, Shine, sticker } from './parts.jsx'

// HoboPress's own turd: a lopsided heap with corn in it.
const Turd = ({ c, corn = true }) => (
  <g>
    <ellipse cx="50" cy="92" rx="44" ry="5" fill="#000000" opacity=".12" />
    <path fill={c} d="M14 92 C2 90 2 72 16 70 C12 60 20 52 29 52 C25 42 33 35 42 35 C49 33 50 25 43 17 C42 13 46 11 50 13 C64 18 69 28 65 37 C75 38 79 47 74 54 C85 55 90 64 85 71 C98 73 98 90 86 92Z" />
    <Shade d="M16 70 C34 80 66 80 85 71 C74 74 50 76 34 70 C26 67 18 66 16 70Z" o={0.28} />
    <Shade d="M29 52 C42 61 60 61 74 54 C62 56 50 56 42 52 C36 50 31 49 29 52Z" o={0.28} />
    <Shade d="M42 35 C50 41 58 41 65 37 C58 38 53 37 50 34 C47 33 44 33 42 35Z" o={0.28} />
    <Shine d="M52 17 C59 21 62 27 61 32 C58 27 55 22 52 17Z" />
    <Shine d="M20 75 C12 76 11 82 13 86 C15 81 17 78 20 75Z" />
    {corn && (
      <g fill={GOLD}>
        <rect x="68" y="78" width="8" height="6" rx="2.5" transform="rotate(-18 72 81)" />
        <rect x="33" y="60" width="7" height="6" rx="2.5" transform="rotate(24 36 63)" />
        <rect x="55" y="43" width="7" height="5" rx="2.5" transform="rotate(-10 58 45)" />
      </g>
    )}
  </g>
)

const Fly = ({ x, y, a = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <ellipse cx="-4" cy="-3" rx="5" ry="2.6" fill="#b9cbd6" transform="rotate(30 -4 -3)" />
    <ellipse cx="4" cy="-3" rx="5" ry="2.6" fill="#b9cbd6" transform="rotate(-30 4 -3)" />
    <ellipse cx="0" cy="0" rx="3" ry="4" fill={INK} />
  </g>
)

export const SILLY = {
  turd: sticker('Turd', '#7a4a26', (c) => <Turd c={c} />, 'poop poo crap silly gross'),
  turdhappy: sticker('Happy turd', '#8a5630', (c) => (
    <g>
      <Turd c={c} corn={false} />
      <circle cx="39" cy="63" r="7" fill="#ffffff" />
      <circle cx="61" cy="65" r="5.5" fill="#ffffff" />
      <Dots at={[[41, 64], [60, 66]]} r={2.8} />
      <Line d="M36 80 C46 88 58 87 66 79" />
      <path d="M52 85 h7 v4 q-3.5 3 -7 0Z" fill="#ffffff" />
    </g>
  ), 'poop poo smile silly'),
  turdstinky: sticker('Stinky turd', '#6b4423', (c) => (
    <g>
      <g transform="translate(8 16) scale(.84)"><Turd c={c} /></g>
      <Line d="M18 50 c-6 -6 6 -10 0 -17 c-6 -6 5 -10 1 -16" c="#8fae3f" w={4} />
      <Line d="M84 50 c-6 -6 6 -10 0 -17 c-6 -6 5 -10 1 -16" c="#8fae3f" w={4} />
      <Fly x={33} y={16} a={-20} />
      <Fly x={70} y={13} a={25} />
      <Fly x={92} y={62} a={60} />
    </g>
  ), 'poop poo smell flies gross'),
  turdking: sticker('King turd', '#7a4a26', (c) => (
    <g>
      <g transform="translate(9 17) scale(.83)"><Turd c={c} corn={false} /></g>
      <path d="M30 30 L27 6 L39 17 L49 2 L59 17 L71 6 L68 30Z" fill={GOLD} />
      <rect x="29" y="25" width="40" height="7" rx="2" fill="#d99a24" />
      <Dots at={[[37, 28.5], [61, 28.5]]} r={2.2} c="#2f6fdf" />
      <circle cx="49" cy="28.5" r="2.6" fill="#b3261e" />
      <Eyes y={69} gap={10} r={3.4} />
      <Line d="M40 80 q10 7 20 0" w={2.6} />
    </g>
  ), 'poop poo crown royal silly'),
  turdgold: sticker('Golden turd award', '#e0a92e', (c) => (
    <g>
      <g transform="translate(14 -4) scale(.72)"><Turd c={c} corn={false} /></g>
      <path d="M26 66 H74 L70 76 H30Z" fill="#6b4226" />
      <rect x="20" y="76" width="60" height="18" rx="2" fill="#4d2f1b" />
      <rect x="35" y="80" width="30" height="10" rx="1.5" fill={GOLD} />
      <polygon points="85,14 87,20 93,22 87,24 85,30 83,24 77,22 83,20" fill="#fff3c4" stroke="#e0a92e" />
    </g>
  ), 'poop poo trophy prize gold'),
  toiletpaper: sticker('Toilet paper', '#ffffff', (c) => (
    <g stroke="#c8d0d8" strokeWidth="2">
      <path d="M26 30 V78 C26 88 74 88 74 78 V30Z" fill={c} />
      <path d="M74 32 V88 l5 -4 l5 4 l5 -4 l5 4 V46 C94 36 84 30 74 30Z" fill={c} />
      <ellipse cx="50" cy="30" rx="24" ry="13" fill={c} />
      <ellipse cx="50" cy="30" rx="8" ry="4.5" fill="#b98d5f" stroke="none" />
      <path d="M75 60 H93" strokeDasharray="4 3" fill="none" />
    </g>
  ), 'bathroom tp roll silly'),
  toilet: sticker('Toilet', '#eef3f7', (c) => (
    <g stroke="#a9b8c4" strokeWidth="2" strokeLinejoin="round">
      <rect x="24" y="8" width="52" height="36" rx="5" fill={c} />
      <path d="M36 66 H64 L68 94 H32Z" fill={c} />
      <path d="M18 52 C18 84 82 84 82 52Z" fill={c} />
      <ellipse cx="50" cy="52" rx="34" ry="11" fill={c} />
      <ellipse cx="50" cy="52" rx="24" ry="6.5" fill="#7fc3dd" stroke="none" />
      <rect x="30" y="15" width="12" height="4.5" rx="2" fill="#8d9ba6" stroke="none" />
    </g>
  ), 'bathroom potty throne silly'),
  stink: sticker('Stink cloud', '#a9c05a', (c) => (
    <g>
      <path fill={c} d="M24 78 C6 78 4 56 20 53 C16 34 38 26 47 38 C56 22 80 30 78 48 C96 48 98 76 78 78Z" />
      <Shade d="M24 78 C12 78 7 69 10 62 C20 72 60 74 92 64 C91 72 86 78 78 78Z" o={0.12} />
      <Line d="M34 58 l8 5 l-8 5 M66 58 l-8 5 l8 5" />
      <Line d="M44 74 q3 -4 6 0 t6 0" w={2.5} />
      <Line d="M30 24 c-5 -5 5 -8 0 -14 M54 20 c-5 -5 5 -8 0 -14 M76 24 c-5 -5 5 -8 0 -14" c={c} w={4} />
    </g>
  ), 'fart smell gas toot silly'),
  whoopee: sticker('Whoopee cushion', '#e0617e', (c) => (
    <g>
      <path d="M40 24 L34 6 H66 L60 24Z" fill={c} />
      <Shade d="M40 24 L38 17 H62 L60 24Z" o={0.2} />
      <circle cx="50" cy="58" r="37" fill={c} />
      <circle cx="50" cy="58" r="30" fill="none" stroke="#000000" strokeOpacity=".15" strokeWidth="2.5" />
      <Eyes y={52} gap={11} r={3.8} />
      <Cheeks y={62} gap={19} r={5} />
      <circle cx="50" cy="68" r="5" fill={INK} />
    </g>
  ), 'fart prank joke silly'),
  mustache: sticker('Mustache', '#4a3022', (c) => (
    <path fill={c} d="M50 42 C40 30 26 36 21 48 C17 57 9 56 4 50 C6 66 22 72 35 67 C43 64 48 60 50 55 C52 60 57 64 65 67 C78 72 94 66 96 50 C91 56 83 57 79 48 C74 36 60 30 50 42Z" />
  ), 'moustache dad father disguise'),
  disguise: sticker('Funny glasses', '#e3a57e', (c) => (
    <g>
      <Line d="M8 28 q14 -12 30 -3 M62 25 q16 -9 30 3" w={8} c="#4a3022" />
      <path fill={c} d="M45 40 C44 54 34 60 37 68 C40 75 60 75 63 68 C66 60 56 54 55 40Z" />
      <circle cx="28" cy="46" r="17" fill="#dff0f7" fillOpacity=".7" stroke={INK} strokeWidth="5" />
      <circle cx="72" cy="46" r="17" fill="#dff0f7" fillOpacity=".7" stroke={INK} strokeWidth="5" />
      <Line d="M45 43 q5 -4 10 0" w={5} />
      <path fill="#4a3022" d="M50 73 C40 70 26 74 22 88 C32 92 44 90 50 84 C56 90 68 92 78 88 C74 74 60 70 50 73Z" />
    </g>
  ), 'disguise nose mask silly joke'),
  bananapeel: sticker('Banana peel', '#f4cf3f', (c) => (
    <g>
      <path fill={c} d="M45 16 H55 L58 44 C76 48 90 62 95 82 C78 82 66 76 58 66 L54 92 H46 L42 66 C34 76 22 82 5 82 C10 62 24 48 42 44Z" />
      <Shade d="M58 44 C76 48 90 62 95 82 C84 66 72 58 58 54Z M42 44 C24 48 10 62 5 82 C16 66 28 58 42 54Z" o={0.15} />
      <rect x="45" y="8" width="10" height="10" rx="2" fill="#6b4a1f" />
    </g>
  ), 'slip joke fruit silly'),
}
