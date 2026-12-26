import { CREAM, Dots, Flame, GOLD, INK, Line, RED, Shade, Shine, Star, WOOD, around, sticker, turn } from './parts.jsx'

export const FOOD = {
  coffee: sticker('Coffee', '#c4593b', (c) => (
    <g><Line d="M34 22 c-5 -6 5 -8 0 -15 M48 22 c-5 -6 5 -8 0 -15 M62 22 c-5 -6 5 -8 0 -15" c="#b9aea3" w={4} /><path d="M74 42 h8 c14 0 14 28 -6 28 h-6" fill="none" stroke={c} strokeWidth="7" /><path d="M16 32 H78 V66 C78 80 70 86 60 86 H34 C24 86 16 80 16 66Z" fill={c} /><Shine d="M23 40 h6 v26 q-6 -2 -6 -8Z" /><ellipse cx="47" cy="32" rx="31" ry="6" fill="#4d2f1b" /><rect x="8" y="88" width="78" height="6" rx="3" fill={c} /></g>
  ), 'tea cup mug drink hot morning'),
  pizza: sticker('Pizza', '#f7c757', (c) => (
    <g><path d="M10 24 C34 6 66 6 90 24 L84 34 H16Z" fill="#c98642" /><path d="M16 32 C38 18 62 18 84 32 L50 96Z" fill={c} /><Dots at={[[38, 36], [62, 38], [49, 60]]} r={8} c="#c0392b" /><Dots at={[[36, 34], [60, 36], [47, 58]]} r={2} c="#e0705f" /><Dots at={[[50, 30], [57, 52], [40, 51], [50, 78]]} r={2.6} c="#5a8f3c" /></g>
  ), 'food slice dinner'),
  burger: sticker('Burger', '#d9954a', (c) => (
    <g><path d="M10 44 C10 6 90 6 90 44Z" fill={c} /><g fill="#fff3d6"><ellipse cx="34" cy="27" rx="3.5" ry="2" /><ellipse cx="52" cy="21" rx="3.5" ry="2" /><ellipse cx="68" cy="30" rx="3.5" ry="2" /><ellipse cx="46" cy="33" rx="3.5" ry="2" /></g><path d="M6 46 H94 V52 q-7 9 -15 1 q-7 9 -15 1 q-7 8 -14 0 q-7 8 -15 0 q-7 8 -14 0 q-8 8 -15 -2Z" fill="#7dbb4b" /><rect x="9" y="58" width="82" height="13" rx="6" fill="#6b3a22" /><path d="M14 56 H86 L74 67 L62 56Z" fill="#ffc93c" /><path d="M11 74 H89 V80 C89 88 82 90 76 90 H24 C18 90 11 88 11 80Z" fill={c} /></g>
  ), 'food hamburger cheeseburger cookout'),
  hotdog: sticker('Hot dog', '#d9954a', (c) => (
    <g transform="rotate(-24 50 50)"><rect x="8" y="30" width="84" height="24" rx="12" fill={c} /><rect x="1" y="39" width="98" height="19" rx="9.5" fill="#b5412c" /><rect x="8" y="50" width="84" height="24" rx="12" fill={c} /><Shade d="M8 62 C8 70 14 74 20 74 H80 C86 74 92 70 92 62 C88 67 84 68 80 68 H20 C14 68 10 66 8 62Z" /><Line d="M11 46 q6 -7 12 0 t12 0 t12 0 t12 0 t12 0 t12 0" c="#ffd23c" w={4} /></g>
  ), 'food cookout picnic july'),
  icecream: sticker('Ice cream', '#f3a6c3', (c) => (
    <g><path d="M28 50 H72 L50 98Z" fill="#d9a05b" /><Line d="M36 52 L56 84 M50 52 L62 72 M64 52 L44 84 M50 52 L38 72" c="#a9713a" w={2} /><circle cx="50" cy="28" r="22" fill="#fff3d6" /><path d="M24 44 C24 30 36 26 50 30 C64 26 76 30 76 44 C78 56 68 58 64 52 C60 60 52 60 48 53 C44 60 36 58 34 53 C28 58 22 54 24 44Z" fill={c} /><circle cx="52" cy="8" r="6" fill="#d7263d" /><g strokeWidth="3" strokeLinecap="round"><path d="M40 18 l4 3" stroke="#2f6fdf" /><path d="M60 20 l-3 4" stroke="#7ac70c" /><path d="M36 28 l-3 3" stroke="#ff7a00" /></g></g>
  ), 'food dessert cone summer'),
  donut: sticker('Donut', '#f07fa8', (c) => (
    <g><circle cx="50" cy="50" r="33" fill="none" stroke="#d9a05b" strokeWidth="27" /><path fill={c} fillRule="evenodd" d="M50 9 C76 9 90 28 90 50 C92 60 84 62 80 70 C76 80 68 78 62 84 C54 92 46 84 38 86 C28 86 26 76 18 72 C8 66 10 58 10 50 C10 26 26 9 50 9Z M50 35 A15 15 0 1 0 50 65 A15 15 0 1 0 50 35Z" /><g strokeWidth="4" strokeLinecap="round"><path d="M28 30 l5 3 M70 72 l3 -5" stroke="#ffffff" /><path d="M50 17 l5 2 M22 52 l0 5" stroke="#2f6fdf" /><path d="M72 32 l3 4 M36 74 l5 1" stroke="#ffc400" /><path d="M78 52 l3 -4 M54 77 l5 -2" stroke="#7ac70c" /></g></g>
  ), 'food doughnut dessert sprinkles'),
  cookie: sticker('Cookie', '#d39b5a', (c) => (
    <g><path fill={c} d="M50 8 C58 8 63 9 68 11 C64 20 72 26 79 23 C78 32 86 38 92 37 C98 66 78 92 50 92 C26 92 8 74 8 50 C8 26 26 8 50 8Z" /><Dots at={[[36, 30], [60, 40], [28, 54], [50, 62], [73, 58], [40, 78], [64, 78]]} r={5.5} c="#4d2f1b" /><Dots at={[[48, 24], [44, 46], [24, 68], [80, 72]]} r={2} c="#a87238" /></g>
  ), 'food dessert baking chocolate chip'),
  apple: sticker('Apple', '#d7263d', (c) => (
    <g><Line d="M50 28 C50 18 53 12 58 7" c="#6b4226" w={5} /><path d="M56 18 C62 6 78 6 84 12 C78 24 64 26 56 18Z" fill="#5a9f3c" /><path fill={c} d="M50 28 C40 20 12 22 12 50 C12 76 28 94 40 94 C45 94 47 91 50 91 C53 91 55 94 60 94 C72 94 88 76 88 50 C88 22 60 20 50 28Z" /><Shine d="M22 48 C22 38 27 33 34 32 C27 38 26 46 25 54Z" o={0.5} /></g>
  ), 'food fruit teacher school'),
  strawberry: sticker('Strawberry', '#e23b4e', (c) => (
    <g><path fill={c} d="M50 26 C70 14 92 26 86 50 C82 72 62 94 50 96 C38 94 18 72 14 50 C8 26 30 14 50 26Z" /><path fill="#4c9a3f" d="M50 28 C42 36 34 34 28 38 C28 28 24 24 20 20 C32 20 38 18 46 14 L46 4 H54 L54 14 C62 18 68 20 80 20 C76 24 72 28 72 38 C66 34 58 36 50 28Z" />{[[30, 50], [50, 46], [70, 50], [40, 62], [60, 62], [50, 78], [34, 72], [66, 72]].map(([x, y]) => <ellipse key={`${x},${y}`} cx={x} cy={y} rx="1.8" ry="3" fill="#ffe08a" />)}</g>
  ), 'food fruit berry summer'),
  watermelon: sticker('Watermelon', '#ee5566', (c) => (
    <g transform="rotate(-10 50 50)"><path d="M2 34 H98 C96 66 76 84 50 84 C24 84 4 66 2 34Z" fill="#2f7d43" /><path d="M8 34 H92 C90 62 72 78 50 78 C28 78 10 62 8 34Z" fill="#e8f5d0" /><path d="M13 34 H87 C85 58 70 72 50 72 C30 72 15 58 13 34Z" fill={c} />{[[28, 44], [44, 42], [60, 44], [74, 42], [36, 56], [52, 58], [66, 55]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="2.2" ry="3.6" fill={INK} />)}</g>
  ), 'food fruit summer picnic'),
  popcorn: sticker('Popcorn', '#d7263d', (c) => (
    <g><g fill="#fff3c9" stroke="#ecd58a" strokeWidth="1.5">{[[26, 30], [42, 18], [60, 17], [75, 30], [34, 32], [50, 29], [66, 32], [50, 10]].map(([x, y]) => <path key={`${x},${y}`} d={`M${x - 9} ${y} a7 7 0 0 1 8 -8 a7 7 0 0 1 10 5 a7 7 0 0 1 -3 11 a8 8 0 0 1 -12 0 a6 6 0 0 1 -3 -8Z`} />)}</g><path d="M16 38 H84 L74 96 H26Z" fill="#ffffff" /><path d="M16 38 H29.6 L36 96 H26Z M43 38 H57 L54.5 96 H45.5Z M70.4 38 H84 L74 96 H64Z" fill={c} /><Shade d="M16 38 H84 L83 44 H17Z" /></g>
  ), 'food movie cinema snack'),
  soupcan: sticker('Can of beans', '#c0392b', (c) => (
    <g><path d="M18 20 V82 C18 94 82 94 82 82 V20Z" fill="#b8c0c8" /><path d="M18 30 V74 C18 86 82 86 82 74 V30 C82 42 18 42 18 30Z" fill={c} /><ellipse cx="50" cy="20" rx="32" ry="10" fill="#dfe4e8" /><ellipse cx="50" cy="20" rx="25" ry="6.5" fill="#8a3f22" /><g fill="#d08a4e"><ellipse cx="42" cy="20" rx="5" ry="2.8" /><ellipse cx="53" cy="22" rx="5" ry="2.8" /><ellipse cx="60" cy="18" rx="5" ry="2.8" /></g><path d="M66 14 C70 0 90 2 90 14 C90 20 84 24 80 22" fill="#dfe4e8" stroke="#9aa4ad" strokeWidth="2" /><ellipse cx="50" cy="60" rx="20" ry="14" fill={CREAM} /><path d="M40 62 C38 52 48 50 52 55 C58 50 64 56 60 63 C56 68 50 60 48 65 C45 68 41 66 40 62Z" fill="#a4532b" /></g>
  ), 'food hobo camp dinner tin'),
}

const Wheel = ({ x, y = 76, r = 11 }) => <g><circle cx={x} cy={y} r={r} fill={INK} /><circle cx={x} cy={y} r={r * 0.45} fill="#c9d1d8" /></g>

export const THINGS = {
  bindle: sticker('Hobo bundle', '#c23b33', (c) => (
    <g><Line d="M10 94 L78 22" c={WOOD} w={6} /><path d="M66 34 C50 24 42 32 44 40 C28 46 26 72 44 82 C64 92 90 78 88 58 C87 46 80 42 76 42 C84 38 86 26 76 22 C74 28 72 32 66 34Z" fill={c} /><Shade d="M66 34 C62 38 64 44 76 42 C72 48 60 48 56 42 C52 46 46 44 44 40 C50 38 58 36 66 34Z" o={0.25} /><Dots at={[[48, 56], [62, 54], [77, 56], [54, 70], [69, 70], [81, 68], [43, 67]]} r={3} c="#ffffff" /></g>
  ), 'bindle stick travel hobo bag'),
  camera: sticker('Camera', '#3f4a56', (c) => (
    <g><path d="M34 26 L40 14 H62 L68 26Z" fill={c} /><rect x="6" y="24" width="88" height="60" rx="9" fill={c} /><rect x="6" y="38" width="88" height="6" fill="#ffffff" opacity=".2" /><circle cx="50" cy="56" r="23" fill="#dfe4e8" /><circle cx="50" cy="56" r="18" fill={INK} /><circle cx="50" cy="56" r="11" fill="#3b6fa8" /><Shine d="M42 52 a10 10 0 0 1 9 -7 l0 4 a7 7 0 0 0 -6 5Z" o={0.7} /><rect x="74" y="30" width="13" height="6" rx="2" fill={GOLD} /><rect x="13" y="19" width="13" height="6" rx="2" fill={RED} /></g>
  ), 'photo picture'),
  clapper: sticker('Movie clapper', '#2f353d', (c) => (
    <g><g transform="rotate(-14 10 36)"><rect x="8" y="20" width="84" height="15" rx="2" fill={c} /><path d="M18 20 h13 l-9 15 h-13Z M44 20 h13 l-9 15 h-13Z M70 20 h13 l-9 15 h-13Z" fill="#ffffff" /></g><rect x="8" y="38" width="84" height="54" rx="4" fill={c} /><path d="M20 38 h13 l9 13 h-13Z M46 38 h13 l9 13 h-13Z M72 38 h13 l7 10 v3 h-11Z" fill="#ffffff" /><Line d="M18 64 H82 M18 78 H82 M50 64 V88" c="#ffffff" w={2} opacity=".7" /></g>
  ), 'film cartoon video director action animation'),
  tv: sticker('Old TV', '#b06a3b', (c) => (
    <g><Line d="M50 22 L32 4 M50 22 L70 4" w={3.5} /><path d="M22 86 L18 96 M78 86 L82 96" stroke={INK} strokeWidth="5" strokeLinecap="round" /><rect x="6" y="20" width="88" height="68" rx="9" fill={c} /><rect x="13" y="28" width="58" height="52" rx="11" fill={INK} /><rect x="17" y="32" width="50" height="44" rx="9" fill="#9bd3dd" /><Shine d="M22 54 V42 q0 -6 6 -6 H42Z" o={0.5} /><Dots at={[[82, 38], [82, 53]]} r={5.5} c={CREAM} /><Line d="M77 66 h10 M77 72 h10 M77 78 h10" w={2} /></g>
  ), 'television cartoon show'),
  film: sticker('Film strip', '#2f353d', (c) => (
    <g transform="rotate(-12 50 50)"><rect x="24" y="2" width="52" height="96" rx="3" fill={c} />{[7, 21, 35, 49, 63, 77, 90].map((y) => <g key={y} fill="#ffffff"><rect x="27" y={y} width="6" height="6" rx="1" /><rect x="67" y={y} width="6" height="6" rx="1" /></g>)}<rect x="37" y="6" width="26" height="26" rx="2" fill="#f6a56b" /><rect x="37" y="37" width="26" height="26" rx="2" fill="#8fcf9b" /><rect x="37" y="68" width="26" height="26" rx="2" fill="#7fb8e8" /></g>
  ), 'movie cartoon video animation'),
  pencil: sticker('Pencil', '#f2b632', (c) => (
    <g transform="rotate(45 50 50)"><rect x="39" y="-6" width="22" height="13" rx="4" fill="#ee8fa0" /><rect x="39" y="6" width="22" height="9" fill="#b8c0c8" /><rect x="39" y="15" width="22" height="66" fill={c} /><Shade d="M39 15 h6 v66 h-6Z M55 15 h6 v66 h-6Z" o={0.12} /><path d="M39 81 H61 L50 106Z" fill="#f0d3a4" /><path d="M45.5 96 H54.5 L50 106Z" fill={INK} /></g>
  ), 'write draw school cartoon news'),
  palette: sticker('Paint palette', '#c98f58', (c) => (
    <g><path fill={c} d="M52 10 C82 8 98 32 94 54 C90 72 74 64 66 68 C56 74 70 88 54 92 C28 96 6 76 6 50 C6 26 26 12 52 10Z" /><circle cx="30" cy="40" r="8" fill="#d7263d" /><circle cx="50" cy="26" r="8" fill="#ffc400" /><circle cx="73" cy="34" r="8" fill="#2f6fdf" /><circle cx="26" cy="62" r="8" fill="#3f9f58" /><circle cx="44" cy="77" r="7" fill="#8a55c9" /></g>
  ), 'art draw cartoon paint artist'),
  book: sticker('Open book', '#2f6f8f', (c) => (
    <g><path d="M4 22 H96 V86 H54 L50 90 L46 86 H4Z" fill={c} /><path d="M50 26 C38 14 20 14 10 18 V78 C22 74 38 74 50 84 C62 74 78 74 90 78 V18 C80 14 62 14 50 26Z" fill="#fffaf0" /><Line d="M50 26 V84" c="#cfc4b0" w={2} /><Line d="M18 30 q12 -3 24 5 M18 42 q12 -3 24 5 M18 54 q12 -3 24 5 M82 30 q-12 -3 -24 5 M82 42 q-12 -3 -24 5 M82 54 q-12 -3 -24 5" c="#b7a98f" w={2.4} /></g>
  ), 'read story school reading'),
  newspaper: sticker('Newspaper', '#f4f1e8', (c) => (
    <g><path d="M78 26 H94 V80 C94 90 78 90 78 80Z" fill="#d6d0c0" /><path d="M8 12 H80 V80 C80 86 84 88 86 88 H18 C12 88 8 84 8 78Z" fill={c} stroke="#bcb5a3" strokeWidth="2" /><rect x="16" y="20" width="56" height="10" rx="1" fill={INK} /><rect x="16" y="38" width="26" height="24" fill="#86a9cf" /><path d="M16 62 l9 -12 l7 7 l4 -4 l6 9Z" fill="#4e7a52" /><Line d="M48 40 H71 M48 48 H71 M48 56 H71 M17 70 H71 M17 78 H71" c="#8e8878" w={2.4} /></g>
  ), 'news newsletter read press'),
  megaphone: sticker('Megaphone', '#e2574c', (c) => (
    <g transform="rotate(-14 50 50)"><path d="M26 62 L34 90 H46 L40 62Z" fill="#8f98a1" /><path d="M10 40 H36 L78 16 V84 L36 62 H10 C4 62 4 40 10 40Z" fill={c} /><Shade d="M10 52 H36 L78 60 V84 L36 62 H10 C6 62 5 56 6 52Z" /><rect x="76" y="12" width="8" height="76" rx="4" fill={CREAM} /><Line d="M90 38 l8 -5 M91 50 h8 M90 62 l8 5" c={GOLD} w={4} /></g>
  ), 'news announcement loud big news'),
  speech: sticker('Speech bubble', '#ffffff', (c) => (
    <path d="M50 8 C78 8 96 22 96 42 C96 62 78 76 50 76 C46 76 42 76 38 75 C32 84 22 92 10 92 C16 86 18 78 18 68 C8 62 4 52 4 42 C4 22 22 8 50 8Z" fill={c} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
  ), 'talk cartoon comic say'),
  thought: sticker('Thought bubble', '#ffffff', (c) => (
    <g fill={c} stroke={INK} strokeWidth="4" strokeLinejoin="round"><path d="M28 66 C10 70 0 50 14 42 C6 26 24 14 36 22 C42 6 66 6 70 20 C86 14 98 30 88 42 C100 52 88 70 72 64 C64 76 36 78 28 66Z" /><circle cx="24" cy="80" r="7" /><circle cx="11" cy="93" r="4" /></g>
  ), 'think cartoon comic dream idea'),
  pow: sticker('Comic burst', '#ffd23c', (c) => (
    <g><polygon points="56,4 62,22 81,15 76,33 96,36 81,49 96,62 76,66 82,84 63,78 58,95 46,81 31,92 30,74 10,76 20,59 2,51 20,42 9,26 29,27 29,9 45,19" fill={c} stroke={RED} strokeWidth="5" strokeLinejoin="round" /><path d="M46 28 H57 L54 57 H48Z" fill={RED} /><circle cx="51" cy="68" r="5" fill={RED} /></g>
  ), 'cartoon comic bang boom wow exclamation'),
  lightbulb: sticker('Bright idea', '#ffd84d', (c) => (
    <g><path d="M50 18 C70 18 80 32 78 46 C76 58 64 62 64 74 H36 C36 62 24 58 22 46 C20 32 30 18 50 18Z" fill={c} /><Line d="M44 74 L40 50 L50 56 L60 50 L56 74" c="#c98f1f" w={2.6} /><path d="M37 76 H63 V84 H37Z" fill="#aab3bb" /><path d="M39 86 H61 L56 95 H44Z" fill="#7d8790" /><Line d="M50 3 V10 M14 14 L20 20 M86 14 L80 20 M4 44 H12 M88 44 H96" c={GOLD} w={4} /></g>
  ), 'light lamp idea tip'),
  music: sticker('Music notes', '#6b3fd4', (c) => (
    <g fill={c}><path d="M34 20 L86 8 V24 L34 36Z" /><rect x="34" y="22" width="7" height="58" /><rect x="79" y="12" width="7" height="56" /><ellipse cx="27" cy="80" rx="15" ry="11" transform="rotate(-18 27 80)" /><ellipse cx="72" cy="68" rx="15" ry="11" transform="rotate(-18 72 68)" /></g>
  ), 'song sing dance'),
  guitar: sticker('Guitar', '#c9742e', (c) => (
    <g transform="rotate(38 50 50)"><rect x="45" y="-4" width="10" height="56" fill="#4d2f1b" /><rect x="42" y="-14" width="16" height="16" rx="3" fill="#6b4226" /><path fill={c} d="M50 40 C62 38 70 44 68 54 C67 60 74 64 76 76 C78 94 64 104 50 104 C36 104 22 94 24 76 C26 64 33 60 32 54 C30 44 38 38 50 40Z" /><circle cx="50" cy="66" r="9" fill={INK} /><rect x="40" y="86" width="20" height="5" rx="1" fill="#4d2f1b" /><Line d="M47.5 -6 V87 M50 -6 V87 M52.5 -6 V87" c="#f3e4c8" w={0.9} /></g>
  ), 'music instrument song'),
  trophy: sticker('Trophy', '#e8b030', (c) => (
    <g><path d="M24 18 H10 C8 42 20 52 34 52 M76 18 H90 C92 42 80 52 66 52" fill="none" stroke={c} strokeWidth="7" /><path d="M22 8 H78 C78 44 70 62 50 62 C30 62 22 44 22 8Z" fill={c} /><rect x="45" y="60" width="10" height="16" fill={c} /><path d="M30 76 H70 V82 H30Z" fill={c} /><rect x="24" y="82" width="52" height="13" rx="2" fill="#5b3a22" /><Star x={50} y={31} r={14} c="#fff3c4" /></g>
  ), 'win prize award sports first'),
  crown: sticker('Crown', '#f2c14e', (c) => (
    <g><path d="M12 78 L4 26 L30 48 L50 12 L70 48 L96 26 L88 78Z" fill={c} /><rect x="11" y="76" width="78" height="13" rx="3" fill="#d99a24" /><Dots at={[[4, 24], [50, 11], [96, 24]]} r={5} c="#d7263d" /><Dots at={[[30, 82], [70, 82]]} r={4} c="#2f6fdf" /><circle cx="50" cy="82" r="4.5" fill="#d7263d" /></g>
  ), 'king queen royal princess'),
  diamond: sticker('Diamond', '#7fd0ea', (c) => (
    <g><path d="M22 16 H78 L97 40 L50 92 L3 40Z" fill={c} /><Shine d="M22 16 L34 40 H3Z M50 16 L34 40 H66Z" o={0.5} /><Shade d="M66 40 H97 L50 92Z" o={0.14} /><Line d="M3 40 H97 M22 16 L34 40 L50 92 L66 40 L78 16 M34 40 L50 16 L66 40" c="#ffffff" w={2} /></g>
  ), 'gem jewel ring anniversary'),
  clock: sticker('Alarm clock', '#e2574c', (c) => (
    <g><path d="M8 30 C4 14 22 4 34 12Z M92 30 C96 14 78 4 66 12Z" fill={c} /><Line d="M26 84 L18 95 M74 84 L82 95" w={6} /><circle cx="50" cy="54" r="39" fill={c} /><circle cx="50" cy="54" r="30" fill="#fffaf0" />{around(12).map((a) => <line key={a} x1="50" y1="28" x2="50" y2={a % 90 ? 31 : 34} stroke={INK} strokeWidth="2.5" transform={turn(a, 50, 54)} />)}<Line d="M50 54 V36 M50 54 L63 61" w={4} /></g>
  ), 'time morning late'),
  phone: sticker('Telephone', '#d7463d', (c) => (
    <g><path d="M22 50 L30 36 H70 L78 50 L90 88 H10Z" fill={c} /><path d="M4 34 C4 10 96 10 96 34 V42 H74 V32 C64 27 36 27 26 32 V42 H4Z" fill={c} /><Shade d="M4 34 V42 H26 V32 L26 36 H4Z M74 36 H96 V42 H74Z" o={0.25} /><circle cx="50" cy="63" r="19" fill="#fffaf0" />{around(10).map((a) => <circle key={a} cx="50" cy="50" r="2.7" fill={INK} transform={turn(a, 50, 63)} />)}<circle cx="50" cy="63" r="6" fill={c} /></g>
  ), 'call retro'),
  mailbox: sticker('Mailbox', '#3f74b8', (c) => (
    <g><rect x="42" y="62" width="14" height="36" fill={WOOD} /><path d="M24 20 H76 C92 20 94 34 94 40 V66 H24Z" fill={c} /><path d="M6 40 C6 12 42 12 42 40 V66 H6Z" fill={c} /><Shade d="M6 40 C6 12 42 12 42 40 V66 H6Z" o={0.25} /><path d="M12 42 H36 V58 H12Z" fill="#fffaf0" /><Line d="M12 42 L24 51 L36 42" c="#b7a98f" w={2} /><path d="M66 44 V8 H82 V18 H70 V44Z" fill="#d7263d" /></g>
  ), 'letter post mail email'),
  rocket: sticker('Rocket', '#e9edf2', (c) => (
    <g transform="rotate(35 50 50)"><path d="M40 78 C40 90 46 94 50 106 C54 94 60 90 60 78Z" fill="#f28c28" /><path d="M46 78 q0 9 4 14 q4 -5 4 -14Z" fill="#ffe08a" /><path d="M32 50 L14 72 L34 74Z M68 50 L86 72 L66 74Z" fill="#d7263d" /><path d="M50 -4 C70 14 74 46 64 80 H36 C26 46 30 14 50 -4Z" fill={c} stroke="#b9c3cc" strokeWidth="2" /><path d="M50 -4 C58 4 63 12 66 22 H34 C37 12 42 4 50 -4Z" fill="#d7263d" /><circle cx="50" cy="40" r="10" fill="#3b6fa8" stroke="#8f98a1" strokeWidth="4" /></g>
  ), 'space ship launch kid'),
  robot: sticker('Robot', '#8fb3c4', (c) => (
    <g><Line d="M50 18 V7" w={4} /><circle cx="50" cy="6" r="5" fill="#d7263d" /><rect x="6" y="38" width="10" height="22" rx="4" fill="#5f7a88" /><rect x="84" y="38" width="10" height="22" rx="4" fill="#5f7a88" /><rect x="14" y="17" width="72" height="66" rx="13" fill={c} /><rect x="38" y="83" width="24" height="11" fill="#5f7a88" /><rect x="22" y="30" width="56" height="24" rx="10" fill={INK} /><Dots at={[[37, 42], [63, 42]]} r={6.5} c="#8ff0d0" /><rect x="30" y="62" width="40" height="12" rx="3" fill="#ffffff" /><Line d="M40 62 V74 M50 62 V74 M60 62 V74" w={2} /></g>
  ), 'computer ai kid machine'),
  balloon: sticker('Hot air balloon', '#e2574c', (c) => (
    <g><path d="M50 2 C80 2 90 24 86 40 C82 56 66 64 60 74 H40 C34 64 18 56 14 40 C10 24 20 2 50 2Z" fill={c} /><path d="M50 2 C62 8 66 24 64 40 C62 56 56 64 54 74 H46 C44 64 38 56 36 40 C34 24 38 8 50 2Z" fill={GOLD} /><Line d="M41 74 L43 84 M59 74 L57 84" w={2} /><path d="M40 84 H60 L58 97 H42Z" fill={WOOD} /></g>
  ), 'travel sky fly'),
  car: sticker('Car', '#3f8fc4', (c) => (
    <g><path d="M4 72 V56 C4 50 10 48 18 47 L30 28 C32 25 34 24 38 24 H62 C66 24 69 26 71 29 L82 47 C92 49 96 53 96 60 V72Z" fill={c} /><path d="M34 31 H49 V47 H25Z M54 31 H62 C64 31 65 32 66 33 L74 47 H54Z" fill="#dff0f7" /><rect x="90" y="54" width="6" height="7" rx="2" fill="#ffe08a" /><rect x="4" y="54" width="5" height="7" rx="2" fill="#d7263d" /><Wheel x={25} y={73} /><Wheel x={75} y={73} /></g>
  ), 'drive road trip travel vehicle'),
  camper: sticker('Camper', '#f1e7d2', (c) => (
    <g><path d="M92 74 L100 78 V82 H80Z" fill="#6f7a84" /><path d="M6 74 V36 C6 22 16 16 30 16 H72 C88 16 94 34 94 74Z" fill={c} stroke="#c9b890" strokeWidth="2" /><path d="M6 52 H92 C93 58 94 66 94 74 H6Z" fill="#3fa39b" /><rect x="14" y="28" width="24" height="17" rx="3" fill="#9bd3dd" /><rect x="70" y="28" width="16" height="17" rx="3" fill="#9bd3dd" /><rect x="46" y="28" width="18" height="46" rx="3" fill="#d9573f" /><rect x="50" y="33" width="10" height="11" rx="2" fill="#dff0f7" /><Wheel x={27} y={78} /></g>
  ), 'trailer camping rv travel trip'),
  train: sticker('Steam train', '#2f5f8f', (c) => (
    <g><g fill="#d4dadf"><circle cx="27" cy="12" r="7" /><circle cx="39" cy="8" r="6" /><circle cx="51" cy="6" r="4.5" /></g><path d="M18 24 H32 L29 42 H21Z" fill={INK} /><rect x="12" y="40" width="48" height="30" rx="8" fill={c} /><rect x="56" y="22" width="34" height="48" fill="#b3261e" /><rect x="52" y="16" width="42" height="8" rx="2" fill={INK} /><rect x="64" y="30" width="18" height="15" rx="2" fill="#dff0f7" /><rect x="40" y="32" width="10" height="9" rx="3" fill={GOLD} /><path d="M12 66 L2 84 H18Z" fill={GOLD} /><rect x="12" y="68" width="80" height="7" fill={INK} /><Wheel x={27} y={82} /><Wheel x={49} y={82} /><Wheel x={77} y={80} r={14} /></g>
  ), 'railroad travel hobo rail engine'),
  airplane: sticker('Airplane', '#e9edf2', (c) => (
    <g transform="rotate(-12 50 50)"><path d="M12 24 H22 L36 46 H18Z" fill="#d7263d" /><path d="M48 44 L38 14 H48 L66 44Z" fill="#aebac4" /><path d="M10 44 H76 C90 44 98 52 98 57 C98 62 90 66 76 66 H28 C16 66 10 56 10 44Z" fill={c} stroke="#b9c3cc" strokeWidth="2" /><path d="M46 56 L30 88 H42 L68 56Z" fill="#d7263d" /><path d="M80 48 C88 49 92 52 93 55 H80Z" fill="#3b6fa8" /><Dots at={[[36, 51], [46, 51], [56, 51], [66, 51]]} r={2.8} c="#3b6fa8" /></g>
  ), 'plane travel trip vacation fly'),
  sailboat: sticker('Sailboat', '#d7463d', (c) => (
    <g><Line d="M49 6 V72" w={4} c="#6b4226" /><path d="M53 8 C74 26 84 46 86 62 H53Z" fill="#ffffff" stroke="#cfd8de" strokeWidth="2" /><path d="M45 18 C32 34 22 48 16 62 H45Z" fill={GOLD} /><path d="M8 70 H92 C88 84 80 90 70 90 H28 C18 90 12 82 8 70Z" fill={c} /><path d="M0 88 q8 -7 16 0 t17 0 t17 0 t17 0 t17 0 t16 0 V98 H0Z" fill="#4a9fd0" /></g>
  ), 'boat lake sea summer travel'),
  tent: sticker('Tent', '#e08a3c', (c) => (
    <g><path d="M50 16 L98 86 H2Z" fill={c} /><Shade d="M50 16 L98 86 H72Z" /><path d="M50 34 L70 86 H30Z" fill="#4d2f1b" /><path d="M50 34 L30 86 H42Z" fill="#fbe3c0" /><Line d="M50 20 L45 8 M50 20 L55 8" c="#6b4226" w={3.5} /><rect x="0" y="86" width="100" height="6" rx="3" fill="#6fa14f" /></g>
  ), 'camping outdoors trip'),
  campfire: sticker('Campfire', '#f2792b', (c) => (
    <g><path d="M50 4 C58 20 78 32 74 56 C72 72 60 78 50 78 C38 78 26 70 26 54 C26 44 32 38 36 30 C38 36 40 40 43 41 C48 30 44 16 50 4Z" fill={c} /><path d="M52 34 C56 46 66 50 63 63 C61 72 55 76 50 76 C43 76 37 70 38 62 C39 55 44 54 46 48 C48 50 48 53 50 54 C53 48 50 42 52 34Z" fill="#ffd84d" /><g stroke="#6b4226" strokeWidth="11" strokeLinecap="round"><path d="M16 90 L82 74" /><path d="M84 90 L18 74" /></g><Dots at={[[16, 90], [84, 90]]} r={3.4} c="#d9a67d" /></g>
  ), 'fire camping hobo outdoors'),
  umbrella: sticker('Umbrella', '#8a55c9', (c) => (
    <g><Line d="M50 12 V82 C50 96 68 96 68 84" c="#6b4226" w={5} /><path d="M50 10 C78 10 95 32 96 54 C88 47 78 47 72 54 C66 47 56 46 50 54 C44 46 34 47 28 54 C22 47 12 47 4 54 C5 32 22 10 50 10Z" fill={c} /><Shade d="M50 10 C62 20 72 36 72 54 C66 47 56 46 50 54Z M50 10 C32 20 28 36 28 54 C22 47 12 47 4 54 C5 32 22 10 50 10Z" o={0.13} /><Line d="M50 10 V4" w={4} c="#6b4226" /></g>
  ), 'rain weather spring'),
  baseball: sticker('Baseball', '#fffaf0', (c) => (
    <g><circle cx="50" cy="50" r="43" fill={c} stroke="#cfc4b0" strokeWidth="2.5" /><Line d="M20 19 C40 36 40 64 20 81 M80 19 C60 36 60 64 80 81" c="#d7263d" /><Line d="M24 30 l8 -4 M29 40 l8 -2 M31 50 h8 M29 60 l8 2 M24 70 l8 4 M76 30 l-8 -4 M71 40 l-8 -2 M69 50 h-8 M71 60 l-8 2 M76 70 l-8 4" c="#d7263d" w={2.4} /></g>
  ), 'sports ball game'),
  basketball: sticker('Basketball', '#e07b2e', (c) => (
    <g><circle cx="50" cy="50" r="43" fill={c} /><g fill="none" stroke={INK} strokeWidth="3.5"><circle cx="50" cy="50" r="43" /><path d="M50 7 V93 M7 50 H93 M20 19 C38 36 38 64 20 81 M80 19 C62 36 62 64 80 81" /></g></g>
  ), 'sports ball game'),
  football: sticker('Football', '#8b4a28', (c) => (
    <g transform="rotate(-32 50 50)"><path d="M0 50 C18 16 82 16 100 50 C82 84 18 84 0 50Z" fill={c} /><Line d="M17 33 C24 43 24 57 17 67 M83 33 C76 43 76 57 83 67" c="#ffffff" w={5} /><Line d="M33 50 H67 M40 44 V56 M50 44 V56 M60 44 V56" c="#ffffff" w={3.5} /></g>
  ), 'sports ball game thanksgiving'),
  key: sticker('House key', '#e0aa35', (c) => (
    <g transform="rotate(-40 50 50)"><circle cx="24" cy="50" r="17" fill="none" stroke={c} strokeWidth="11" /><path d="M42 44 H98 V56 H92 V68 H82 V56 H76 V64 H67 V56 H42Z" fill={c} /></g>
  ), 'new home house moving lock'),
  gradcap: sticker('Graduation cap', '#2b3850', (c) => (
    <g><path d="M24 46 V68 C34 80 66 80 76 68 V46Z" fill={c} /><Shine d="M24 46 V68 C34 80 66 80 76 68 V46Z" o={0.12} /><path d="M50 18 L98 40 L50 62 L2 40Z" fill={c} /><Line d="M50 40 L86 47 V70" c={GOLD} w={3.5} /><path d="M81 70 H91 L93 88 H79Z" fill={GOLD} /></g>
  ), 'graduate school diploma college class'),
  thumbsup: sticker('Thumbs up', '#f0b98d', (c) => (
    <g><rect x="6" y="46" width="19" height="46" rx="4" fill="#3f74b8" /><path d="M27 50 C38 46 44 32 45 14 C46 4 62 6 62 20 C62 30 60 36 57 42 H82 C94 42 94 56 86 58 C94 62 91 72 84 73 C89 78 86 86 78 86 C78 92 73 93 68 93 H46 C38 93 34 88 27 88Z" fill={c} /><Shade d="M62 56 H86 V59 H62Z M62 71.5 H84 V74.5 H62Z M60 85 H78 V88 H60Z" o={0.18} /></g>
  ), 'good like yes hand great job'),
}

export const NATURE = {
  moon: sticker('Moon', '#f6d77a', (c) => <path fill={c} d="M62 6 C36 4 10 24 10 52 C10 78 30 95 54 95 C72 95 86 84 92 70 C74 78 46 70 44 42 C43 26 50 12 62 6Z" />, 'night sky sleep'),
  cloud: sticker('Cloud', '#cfe3f2', (c) => <path fill={c} d="M24 80 C2 80 0 52 20 48 C18 26 46 18 56 34 C70 24 88 36 82 52 C100 54 100 80 80 80Z" />, 'sky weather'),
  raincloud: sticker('Rain cloud', '#8fa5b8', (c) => (
    <g><path fill={c} d="M24 60 C2 60 0 34 20 30 C18 8 46 2 56 16 C70 6 88 18 82 34 C100 36 100 60 80 60Z" /><g fill="#4a9fd0">{[[24, 72], [46, 72], [68, 72], [35, 86], [57, 86], [79, 86]].map(([x, y]) => <path key={x} d={`M${x} ${y - 7} q6 8 0 13 q-6 -5 0 -13Z`} />)}</g></g>
  ), 'storm weather sky'),
  lightning: sticker('Lightning', '#ffc926', (c) => <polygon fill={c} stroke="#e8962e" strokeWidth="3" strokeLinejoin="round" points="58,4 18,56 44,56 34,96 82,38 54,38 70,4" />, 'bolt storm power fast'),
  rainbow: sticker('Rainbow', '#e2474c', (c) => (
    <g><g fill="none" strokeWidth="8"><path d="M10 78 a40 40 0 0 1 80 0" stroke={c} /><path d="M18 78 a32 32 0 0 1 64 0" stroke="#f7a13a" /><path d="M26 78 a24 24 0 0 1 48 0" stroke="#ffd84d" /><path d="M34 78 a16 16 0 0 1 32 0" stroke="#58b368" /><path d="M41.5 78 a8.5 8.5 0 0 1 17 0" stroke="#4a8fd8" /></g><g fill="#eaf2f8"><ellipse cx="20" cy="82" rx="19" ry="10" /><ellipse cx="80" cy="82" rx="19" ry="10" /><circle cx="17" cy="74" r="9" /><circle cx="84" cy="74" r="9" /></g></g>
  ), 'sky colors hope pride patrick'),
  rose: sticker('Rose', '#d7263d', (c) => (
    <g><Line d="M50 50 V96" c="#3f8f4a" w={5} /><path d="M50 78 C38 62 24 64 18 68 C24 82 38 86 50 78Z M50 70 C60 56 74 58 80 62 C74 76 62 78 50 70Z" fill="#3f8f4a" /><path d="M50 6 C66 0 84 14 80 32 C78 50 64 60 50 60 C36 60 22 50 20 32 C16 14 34 0 50 6Z" fill={c} /><path d="M50 14 C62 12 66 26 57 32 C48 37 40 29 45 23 M34 14 C26 30 34 46 50 46 C64 46 72 34 68 20 M24 38 C32 54 60 58 74 42" fill="none" stroke="#000000" strokeOpacity=".28" strokeWidth="3" strokeLinecap="round" /></g>
  ), 'flower valentine love mother garden'),
  tulip: sticker('Tulip', '#f0739a', (c) => (
    <g><Line d="M50 52 V96" c="#4c9a3f" w={5} /><path d="M50 94 C30 90 22 72 24 56 C40 62 48 76 50 94Z M50 94 C70 90 78 74 76 60 C60 66 52 78 50 94Z" fill="#4c9a3f" /><path d="M24 10 C32 14 38 18 41 23 L50 6 L59 23 C62 18 68 14 76 10 C80 38 72 56 50 56 C28 56 20 38 24 10Z" fill={c} /><Shade d="M41 23 L50 6 L59 23 C62 36 58 50 50 56 C42 50 38 36 41 23Z" o={0.13} /></g>
  ), 'flower spring easter mother garden'),
  sunflower: sticker('Sunflower', '#f7bd2d', (c) => (
    <g>{around(14).map((a) => <ellipse key={a} cx="50" cy="17" rx="8" ry="16" fill={c} transform={turn(a)} />)}<circle cx="50" cy="50" r="21" fill="#6b4226" /><circle cx="50" cy="50" r="13" fill="#4d2f1b" />{around(8).map((a) => <circle key={a} cx="50" cy="33.5" r="1.8" fill="#a8743c" transform={turn(a)} />)}</g>
  ), 'flower summer garden'),
  cactus: sticker('Cactus', '#4f9a5b', (c) => (
    <g><g fill="none" stroke={c} strokeWidth="15" strokeLinecap="round"><path d="M50 68 V18" strokeWidth="21" /><path d="M50 52 H28 V34 M50 44 H73 V26" strokeWidth="13" strokeLinejoin="round" /></g><Line d="M46 20 v6 M54 32 v6 M46 44 v6 M54 56 v6 M28 38 v5 M73 30 v5" c="#e8f5d0" w={2.2} /><circle cx="50" cy="8" r="6" fill="#f0739a" /><path d="M26 66 H74 L69 96 H31Z" fill="#c9683c" /><rect x="22" y="63" width="56" height="9" rx="2" fill="#dd7f50" /></g>
  ), 'desert plant'),
  mushroom: sticker('Mushroom', '#b9703f', (c) => (
    <g><path d="M36 50 H64 C62 66 68 80 70 90 C60 96 40 96 30 90 C32 80 38 66 36 50Z" fill="#fbeedb" /><path d="M4 54 C4 22 24 6 50 6 C76 6 96 22 96 54 C70 62 30 62 4 54Z" fill={c} /><g fill="#ffffff"><circle cx="50" cy="24" r="8" /><circle cx="26" cy="38" r="6.5" /><circle cx="74" cy="36" r="7" /><circle cx="50" cy="47" r="5" /></g></g>
  ), 'forest fall'),
  mountains: sticker('Mountains', '#5f7f96', (c) => (
    <g><path d="M36 14 L74 86 H0Z M70 34 L100 86 H42Z" fill={c} /><Shade d="M36 14 L74 86 H42 L50 60Z" o={0.18} /><path d="M36 14 L48 37 L41 33 L36 41 L30 33 L24 37Z M70 34 L79 50 L73 47 L69 53 L65 48 L61 50Z" fill="#ffffff" /><path d="M2 86 l7 -17 l7 17Z M84 86 l7 -17 l7 17Z" fill="#2f6b45" /><rect x="0" y="85" width="100" height="6" rx="3" fill="#5a8f5c" /></g>
  ), 'hike camping travel outdoors'),
  palmtree: sticker('Palm tree', '#3f9f58', (c) => (
    <g><path d="M52 34 C60 54 58 74 52 90 H40 C48 72 50 54 46 36Z" fill="#a8743c" /><Shade d="M50 50 l7 3 l0 4 l-7 -3Z M49 64 l8 3 l-1 4 l-8 -3Z M46 77 l9 3 l-1 4 l-9 -3Z" o={0.22} /><path fill={c} d="M50 34 C44 14 22 10 8 22 C22 22 26 28 32 30 C20 30 10 40 10 54 C22 40 36 38 50 34Z M50 34 C54 12 76 6 92 16 C78 18 74 24 68 28 C82 28 92 38 92 54 C80 40 66 38 50 34Z" /><Dots at={[[45, 38], [55, 39]]} r={5} c="#6b4226" /><ellipse cx="48" cy="91" rx="36" ry="6" fill="#f0d79a" /></g>
  ), 'beach vacation summer island tropical'),
  earth: sticker('Earth', '#3f8fc4', (c) => (
    <g><circle cx="50" cy="50" r="44" fill={c} /><path fill="#5fae5a" d="M22 20 C34 12 50 12 54 18 C52 28 42 26 40 34 C36 42 26 38 20 46 C14 50 10 46 7 42 C10 32 15 26 22 20Z M34 52 C46 48 56 56 54 66 C50 74 46 78 44 90 C36 88 34 78 32 70 C28 62 28 56 34 52Z M66 26 C74 24 82 28 86 32 C92 42 94 54 90 64 C82 72 76 66 74 58 C64 56 60 48 62 40 C62 34 62 28 66 26Z" /><Shine d="M14 40 C18 24 28 16 38 13 C28 20 20 30 18 42Z" o={0.4} /></g>
  ), 'globe world planet earth day travel'),
  sprout: sticker('Sprout', '#5fae5a', (c) => (
    <g><path d="M8 84 C20 66 80 66 92 84 V92 H8Z" fill="#6b4226" /><Line d="M50 74 V44" c={c} w={6} /><path fill={c} d="M50 48 C48 24 28 14 8 16 C10 38 28 50 50 48Z M50 42 C52 20 70 8 92 10 C90 32 74 44 50 42Z" /><Line d="M50 48 C40 34 28 26 18 23 M50 42 C60 30 72 20 82 17" c="#ffffff" w={2} opacity=".5" /></g>
  ), 'plant grow garden earth day spring'),
  leaf: sticker('Fall leaf', '#d9662b', (c) => (
    <g><Line d="M50 72 V97" c="#7a4322" w={4.5} /><path fill={c} d="M50 2 L58 20 L70 13 L67 34 L84 26 L82 36 L97 42 L79 58 L83 67 L58 68 L50 78 L42 68 L17 67 L21 58 L3 42 L18 36 L16 26 L33 34 L30 13 L42 20Z" /><Line d="M50 16 V74 M50 64 L26 42 M50 64 L74 42" c="#7a4322" w={2.4} /></g>
  ), 'autumn maple thanksgiving'),
  acorn: sticker('Acorn', '#c08345', (c) => (
    <g><Line d="M50 16 C50 9 54 5 59 4" c="#5b3a22" w={6} /><path fill={c} d="M18 44 H82 C82 70 66 82 50 96 C34 82 18 70 18 44Z" /><Shine d="M28 52 C28 64 34 72 40 78 C36 68 35 60 35 52Z" /><path fill="#6b4226" d="M10 46 C8 22 28 14 50 14 C72 14 92 22 90 46 C80 52 20 52 10 46Z" /><Line d="M20 32 L34 46 M34 22 L58 46 M54 18 L80 44 M80 32 L66 46 M66 22 L42 46 M46 18 L20 44" c="#4d2f1b" w={2} /></g>
  ), 'autumn fall nut thanksgiving'),
  candle: sticker('Candle', '#fffaf0', (c) => (
    <g><circle cx="50" cy="20" r="19" fill="#ffe08a" opacity=".35" /><Line d="M50 36 V26" w={2.5} /><Flame x={50} y={24} s={1.1} /><path d="M37 36 H63 V82 H37Z" fill={c} stroke="#d8ccb4" strokeWidth="2" /><path d="M37 36 H63 V44 q-3 7 -6 0 q-3 -4 -6 4 q-3 8 -7 -2 q-4 -4 -7 1Z" fill="#efe3c8" /><path d="M20 80 H80 C78 90 70 94 50 94 C30 94 22 90 20 80Z" fill="#d9a233" /></g>
  ), 'light memory peace flame remember'),
  dove: sticker('Dove', '#ffffff', (c) => (
    <g><path fill={c} stroke="#a9bccb" strokeWidth="2.5" strokeLinejoin="round" d="M90 30 C86 20 74 20 68 28 C64 34 62 40 58 42 C50 24 34 12 12 12 C14 24 20 32 28 38 C22 38 16 38 10 36 C14 50 26 58 38 60 C28 68 16 72 4 72 C16 86 46 88 62 74 C76 64 80 50 80 38Z" /><Dots at={[[77, 29]]} r={2.2} /><Line d="M90 31 C94 40 94 50 88 60" c="#4c9a3f" w={2.6} /><g fill="#4c9a3f"><ellipse cx="96" cy="42" rx="5" ry="2.6" transform="rotate(-40 96 42)" /><ellipse cx="87" cy="47" rx="5" ry="2.6" transform="rotate(35 87 47)" /><ellipse cx="96" cy="54" rx="5" ry="2.6" transform="rotate(-20 96 54)" /></g></g>
  ), 'peace bird olive faith wedding'),
}
