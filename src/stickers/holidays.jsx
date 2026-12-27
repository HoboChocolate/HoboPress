import { Cheeks, Dots, Eyes, Flame, GOLD, GREEN, Heart, INK, Line, RED, Shade, Shine, Star, WOOD, around, sticker, turn } from './parts.jsx'

export const CHRISTMAS = {
  santa: sticker('Santa', '#c8322b', (c) => (
    <g><path d="M22 50 C20 26 34 8 58 8 C76 8 88 22 90 42 L82 44 C78 34 74 32 72 32 L80 50Z" fill={c} /><circle cx="87" cy="48" r="8" fill="#ffffff" stroke="#d5dde4" strokeWidth="1.5" /><path d="M24 46 H78 V66 C78 82 24 82 24 66Z" fill="#f0c4a0" /><path d="M16 56 C24 62 34 62 50 62 C66 62 76 62 84 56 C88 82 70 97 50 97 C30 97 12 82 16 56Z" fill="#ffffff" stroke="#d5dde4" strokeWidth="2" /><rect x="15" y="39" width="70" height="13" rx="6.5" fill="#ffffff" stroke="#d5dde4" strokeWidth="1.5" /><Dots at={[[38, 57], [62, 57]]} r={3.4} /><path d="M50 68 C42 62 32 66 28 74 C38 78 46 76 50 71 C54 76 62 78 72 74 C68 66 58 62 50 68Z" fill="#eef2f5" /><ellipse cx="50" cy="64" rx="5.5" ry="4.5" fill="#dd8468" /><path d="M43 79 q7 7 14 0Z" fill="#a8323a" /></g>
  ), 'christmas claus nick xmas'),
  santahat: sticker('Santa hat', '#c8322b', (c) => (
    <g><path d="M16 72 C16 36 36 12 62 14 C80 16 90 34 90 52 L80 54 C78 44 74 40 70 40 C76 50 82 62 82 72Z" fill={c} /><Shade d="M70 40 C62 38 56 40 52 46 C58 44 66 46 72 54 L82 72 C82 62 76 50 70 40Z" o={0.2} /><circle cx="85" cy="58" r="10" fill="#ffffff" stroke="#d5dde4" strokeWidth="2" /><rect x="6" y="68" width="84" height="20" rx="10" fill="#ffffff" stroke="#d5dde4" strokeWidth="2" /></g>
  ), 'christmas xmas'),
  reindeer: sticker('Reindeer', '#a8743c', (c) => (
    <g><Line d="M34 32 C26 24 22 14 24 4 M27 20 L12 16 M25 12 L14 4 M66 32 C74 24 78 14 76 4 M73 20 L88 16 M75 12 L86 4" c="#6b4226" w={5} /><path d="M28 42 C16 34 8 38 4 46 C12 54 22 54 30 50Z M72 42 C84 34 92 38 96 46 C88 54 78 54 70 50Z" fill={c} /><path d="M50 26 C70 26 76 42 72 58 C74 82 64 95 50 95 C36 95 26 82 28 58 C24 42 30 26 50 26Z" fill={c} /><ellipse cx="50" cy="77" rx="19" ry="16" fill="#ecd3ae" /><Eyes y={51} gap={11} r={4.4} /><ellipse cx="50" cy="69" rx="8" ry="6" fill="#4d2f1b" /><Line d="M42 82 q8 6 16 0" /></g>
  ), 'christmas deer antlers xmas'),
  gingerbread: sticker('Gingerbread man', '#b8733a', (c) => (
    <g><path fill={c} d="M50 4 C66 4 72 18 66 30 C64 33 63 35 62 36 H84 C96 36 96 54 84 54 H67 C68 62 74 74 80 82 C84 94 68 100 62 90 L50 72 L38 90 C32 100 16 94 20 82 C26 74 32 62 33 54 H16 C4 54 4 36 16 36 H38 C37 35 36 33 34 30 C28 18 34 4 50 4Z" /><Dots at={[[43, 17], [57, 17]]} r={2.6} c="#ffffff" /><Line d="M42 25 q8 6 16 0" c="#ffffff" w={2.6} /><Dots at={[[50, 44], [50, 55]]} r={3.4} c="#d7263d" /><Line d="M84 39 q-4 3 0 6 q4 3 0 6 M16 39 q4 3 0 6 q-4 3 0 6 M24 80 q5 -2 7 2 q3 4 7 1 M76 80 q-5 -2 -7 2 q-3 4 -7 1" c="#ffffff" w={2.6} /></g>
  ), 'christmas cookie xmas baking'),
  stocking: sticker('Stocking', '#b3261e', (c) => (
    <g><path d="M30 22 H70 V54 C70 62 66 66 60 70 L38 88 C24 98 4 82 16 66 C20 60 30 58 30 50Z" fill={c} /><path d="M16 66 C24 66 34 78 34 90 C20 97 5 81 16 66Z M70 50 C62 50 54 58 56 73 L60 70 C66 66 70 62 70 54Z" fill={GREEN} /><rect x="24" y="8" width="52" height="19" rx="8" fill="#ffffff" stroke="#d5dde4" strokeWidth="2" /><Star x={51} y={43} r={9} c="#ffffff" /></g>
  ), 'christmas sock xmas fireplace'),
  lights: sticker('String lights', '#d7263d', (c) => (
    <g><Line d="M2 24 C24 52 76 52 98 24" c={GREEN} w={4} />{[[13, 35, c, 24], [32, 45, '#f2c14e', 10], [50, 48, '#2f8f58', 0], [68, 45, '#2f6fdf', -10], [87, 35, '#e07b2e', -24]].map(([x, y, col, a]) => <g key={x} transform={turn(a, x, y)}><rect x={x - 4} y={y - 1} width="8" height="7" rx="1.5" fill="#4a5a50" /><path d={`M${x - 6} ${y + 6} h12 c4 9 -2 18 -6 24 c-4 -6 -10 -15 -6 -24Z`} fill={col} /></g>)}</g>
  ), 'christmas bulbs xmas decoration'),
  mitten: sticker('Mittens', '#2f6f8f', (c) => (
    <g><g transform="rotate(-14 30 50)"><path d="M12 72 V34 C12 12 46 12 46 34 V44 C50 38 60 42 56 52 C54 60 48 64 46 72Z" fill={c} /><rect x="9" y="70" width="40" height="16" rx="6" fill="#ffffff" stroke="#c8d6e5" strokeWidth="2" /><Star x={29} y={44} r={10} c="#ffffff" n={6} inner={0.35} /></g><g transform="rotate(14 72 54)"><path d="M88 80 V42 C88 20 54 20 54 42 V52 C50 46 40 50 44 60 C46 68 52 72 54 80Z" fill={c} /><rect x="51" y="78" width="40" height="16" rx="6" fill="#ffffff" stroke="#c8d6e5" strokeWidth="2" /><Star x={71} y={52} r={10} c="#ffffff" n={6} inner={0.35} /></g></g>
  ), 'winter gloves snow christmas'),
  cocoa: sticker('Hot cocoa', '#b3261e', (c) => (
    <g><path d="M74 44 h8 c14 0 14 28 -6 28 h-6" fill="none" stroke={c} strokeWidth="7" /><path d="M16 34 H78 V80 C78 90 70 94 62 94 H32 C24 94 16 90 16 80Z" fill={c} /><ellipse cx="47" cy="34" rx="31" ry="8" fill="#5b2e1f" /><g fill="#ffffff" stroke="#e4dccf" strokeWidth="1.5"><rect x="28" y="22" width="14" height="12" rx="3" transform="rotate(-10 35 28)" /><rect x="44" y="25" width="14" height="12" rx="3" transform="rotate(12 51 31)" /></g><Line d="M66 32 L74 8 C77 0 88 3 86 11" c="#ffffff" w={6} /><Line d="M66 32 L74 8 C77 0 88 3 86 11" c={RED} w={6} strokeDasharray="4 7" strokeLinecap="butt" /><Star x={47} y={66} r={14} c="#ffffff" n={6} inner={0.3} /></g>
  ), 'winter christmas hot chocolate drink marshmallow'),
  angel: sticker('Angel', '#fffaf0', (c) => (
    <g><path d="M42 44 C24 22 4 26 4 44 C4 60 22 68 40 60Z M58 44 C76 22 96 26 96 44 C96 60 78 68 60 60Z" fill="#dcebf5" stroke="#b3cbdb" strokeWidth="2" /><path d="M50 36 C62 40 74 76 78 92 C62 98 38 98 22 92 C26 76 38 40 50 36Z" fill={c} stroke="#dbcfb6" strokeWidth="2" /><circle cx="50" cy="26" r="14" fill="#f0c4a0" /><path d="M36 28 C34 10 66 10 64 28 C60 20 40 20 36 28Z" fill="#a8743c" /><ellipse cx="50" cy="6" rx="14" ry="4" fill="none" stroke={GOLD} strokeWidth="3.5" /><Dots at={[[45, 27], [55, 27]]} r={1.8} /><Line d="M46 33 q4 3 8 0" w={2} /><path d="M50 62 L40 50 H60Z" fill="#f0c4a0" /></g>
  ), 'christmas faith wings heaven'),
  bethlehem: sticker('Christmas star', '#f2c14e', (c) => (
    <g><path fill={c} d="M50 0 C52 26 56 32 80 36 C56 40 53 50 50 100 C47 50 44 40 20 36 C44 32 48 26 50 0Z" /><path fill={c} opacity=".6" d="M50 36 L70 16 L56 36 L70 56 L50 40 L30 56 L44 36 L30 16Z" /></g>
  ), 'bethlehem nativity faith christmas'),
  penguin: sticker('Penguin', '#2f3a4a', (c) => (
    <g><path d="M50 8 C74 8 80 28 80 46 C90 56 92 68 86 72 C82 72 80 68 78 66 C76 84 66 92 50 92 C34 92 24 84 22 66 C20 68 18 72 14 72 C8 68 10 56 20 46 C20 28 26 8 50 8Z" fill={c} /><path d="M50 34 C56 20 72 24 70 40 C74 70 66 86 50 86 C34 86 26 70 30 40 C28 24 44 20 50 34Z" fill="#ffffff" /><Eyes y={36} gap={9} r={3.4} /><polygon points="43,43 57,43 50,52" fill="#f2a93b" /><path d="M26 54 C40 62 60 62 74 54 V61 C60 69 40 69 26 61Z" fill="#c8322b" /><path d="M62 62 h9 l2 18 h-9Z" fill="#c8322b" /><ellipse cx="38" cy="93" rx="11" ry="4.5" fill="#f2a93b" /><ellipse cx="62" cy="93" rx="11" ry="4.5" fill="#f2a93b" /></g>
  ), 'winter snow bird cold animal'),
}

const Glass = ({ x, a, c }) => (
  <g transform={turn(a, x, 60)}><path d={`M${x - 9} 20 H${x + 9} L${x + 7} 56 Q${x} 66 ${x - 7} 56Z`} fill="#e8f3f8" stroke="#a9bccb" strokeWidth="2" /><path d={`M${x - 8.2} 32 H${x + 8.2} L${x + 6.6} 55 Q${x} 64 ${x - 6.6} 55Z`} fill={c} /><Dots at={[[x - 2, 50], [x + 3, 44], [x - 2, 38]]} r={1.3} c="#ffffff" /><Line d={`M${x} 62 V90 M${x - 9} 91 H${x + 9}`} c="#a9bccb" w={3} /></g>
)
const Burst = ({ x, y, r, c, n = 12 }) => (
  <g>{around(n).map((a) => <g key={a} transform={turn(a, x, y)}><line x1={x} y1={y - r * 0.3} x2={x} y2={y - r * 0.78} stroke={c} strokeWidth={r * 0.09} strokeLinecap="round" /><circle cx={x} cy={y - r * 0.95} r={r * 0.07} fill={c} /></g>)}</g>
)

export const NEWYEAR = {
  fireworks: sticker('Fireworks', '#e2474c', (c) => <g><Burst x={36} y={38} r={34} c={c} n={14} /><Burst x={76} y={28} r={21} c="#2f6fdf" /><Burst x={70} y={74} r={24} c={GOLD} /></g>, 'new year july 4th fourth independence celebrate'),
  champagne: sticker('Toast', '#f5cf6b', (c) => <g><Glass x={30} a={14} c={c} /><Glass x={70} a={-14} c={c} /><Line d="M50 14 V4 M39 14 L34 6 M61 14 L66 6" c={GOLD} w={3.5} /></g>, 'new year champagne cheers glasses wedding anniversary drink'),
  midnight: sticker('Midnight clock', '#1d2b4f', (c) => (
    <g><circle cx="50" cy="50" r="46" fill={GOLD} /><circle cx="50" cy="50" r="39" fill={c} />{around(12).map((a) => <circle key={a} cx="50" cy="17" r={a % 90 ? 1.8 : 3.4} fill={GOLD} transform={turn(a)} />)}<Line d="M50 50 V22" c="#ffffff" w={4} /><Line d="M50 50 V33" c="#ffffff" w={7} /><circle cx="50" cy="50" r="5" fill={GOLD} /></g>
  ), 'new year eve twelve time countdown'),
  popper: sticker('Party popper', '#8a55c9', (c) => (
    <g><path d="M4 96 L26 44 L56 74Z" fill={c} /><path d="M15 70 L20 58 L43 80 L31 85Z" fill={GOLD} /><ellipse cx="41" cy="59" rx="21" ry="8" fill="#5f3a94" transform="rotate(45 41 59)" /><Line d="M44 50 C44 34 58 34 54 18 M54 60 C70 62 70 46 90 50" c="#e2474c" w={4} /><Line d="M50 54 C62 46 62 30 78 26" c="#2f9fd0" w={4} /><Dots at={[[34, 28], [70, 12], [92, 32], [76, 72], [92, 70]]} r={3.6} c={GOLD} /><g fill="#58b368"><rect x="38" y="8" width="7" height="7" transform="rotate(20 41 11)" /><rect x="86" y="10" width="7" height="7" transform="rotate(40 89 13)" /><rect x="66" y="82" width="7" height="7" transform="rotate(15 69 85)" /></g></g>
  ), 'confetti celebrate new year birthday'),
  noisemaker: sticker('Party horn', '#2f9fd0', (c) => (
    <g transform="rotate(-20 50 50)"><path d="M4 48 H20 L58 32 V72 L20 57 H4Z" fill={c} /><path d="M28 45 L36 41.5 V63.5 L28 60Z M46 37 L54 33.7 V70.3 L46 67Z" fill={GOLD} /><Line d="M58 52 H82 C98 52 98 28 82 30 C72 32 74 44 82 42" c="#e2474c" w={8} /></g>
  ), 'new year birthday blower celebrate'),
}

export const VALENTINE = {
  hearts: sticker('Two hearts', '#e2445c', (c) => <g><Heart x={64} y={36} s={0.74} c="#f7a8b8" /><Heart x={40} y={58} s={0.88} c={c} /></g>, 'love valentine wedding anniversary'),
  arrowheart: sticker('Heart and arrow', '#d7263d', (c) => (
    <g><Heart x={50} y={52} s={0.92} c={c} /><Shine d="M18 36 C18 28 24 22 32 22 C26 27 23 32 22 40Z" /><Line d="M4 78 L30 65 M62 48 L90 33" c="#7a4a26" w={5} /><polygon points="99,28 82,29 89,43" fill={GOLD} /><path d="M2 70 L12 66 L16 74 L6 80Z M8 82 L18 76 L21 82 L10 89Z" fill="#8fd3e8" /></g>
  ), 'love valentine cupid'),
  loveletter: sticker('Love letter', '#fbe3e6', (c) => (
    <g><rect x="4" y="20" width="92" height="64" rx="5" fill={c} stroke="#e0a3ad" strokeWidth="2.5" /><Line d="M6 82 L38 52 M94 82 L62 52" c="#e0a3ad" w={2.5} /><path d="M5 23 L50 60 L95 23" fill={c} stroke="#e0a3ad" strokeWidth="2.5" strokeLinejoin="round" /><Heart x={50} y={56} s={0.3} /></g>
  ), 'valentine mail envelope card'),
  chocolates: sticker('Box of chocolates', '#c2314a', (c) => (
    <g><Heart x={50} y={52} s={1.08} c={c} /><Heart x={50} y={51} s={0.88} c="#fbe3e6" />{[[32, 34], [66, 34], [49, 46], [34, 52], [65, 53], [50, 65]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="8" fill={i % 2 ? '#7a4a2b' : '#4d2f1b'} /><Line d={`M${x - 4} ${y - 1} q4 -4 8 0`} c={i % 2 ? '#f3d9b8' : '#f0739a'} w={2} /></g>)}</g>
  ), 'valentine candy sweets'),
  rings: sticker('Wedding rings', '#e0aa35', (c) => (
    <g><circle cx="34" cy="62" r="25" fill="none" stroke={c} strokeWidth="8" /><circle cx="66" cy="62" r="25" fill="none" stroke={c} strokeWidth="8" /><path d="M20.4 41 A25 25 0 0 1 59 62" fill="none" stroke={c} strokeWidth="8" /><path d="M56 22 H76 L83 30 L66 46 L49 30Z" fill="#a9e0f0" /><Line d="M49 30 H83 M59 30 L66 46 L73 30" c="#ffffff" w={1.8} /></g>
  ), 'marriage anniversary engagement love'),
}

const Clover = ({ c, n }) => (
  <g transform={n === 4 ? 'translate(9 0) scale(.82)' : undefined}>
    <Line d={n === 4 ? 'M50 52 C50 84 54 104 66 118' : 'M50 52 C50 72 56 84 66 94'} c={c} w={6} />
    {(n === 3 ? [0, 105, -105] : [45, 135, 225, 315]).map((a) => <g key={a} transform={turn(a, 50, 50)}><g transform="translate(50 27) scale(.52)"><path fill={c} d="M0 44 C-30 16 -46 2 -46 -16 C-46 -32 -32 -42 -20 -42 C-10 -42 -4 -36 0 -28 C4 -36 10 -42 20 -42 C32 -42 46 -32 46 -16 C46 2 30 16 0 44Z" /><path d="M0 36 V-10" stroke="#ffffff" strokeOpacity=".4" strokeWidth="4" strokeLinecap="round" /></g></g>)}
  </g>
)

export const PATRICK = {
  shamrock: sticker('Shamrock', '#2f8f46', (c) => <Clover c={c} n={3} />, 'saint patrick irish clover green'),
  fourleaf: sticker('Four-leaf clover', '#3fa055', (c) => <Clover c={c} n={4} />, 'saint patrick irish lucky luck green'),
  potofgold: sticker('Pot of gold', '#2f353d', (c) => (
    <g><g fill={GOLD} stroke="#d99a24" strokeWidth="2">{[[30, 32], [50, 34], [70, 32], [40, 22], [60, 22], [50, 13]].map(([x, y]) => <circle key={`${x},${y}`} cx={x} cy={y} r="10" />)}</g><path d="M14 42 H86 C98 62 88 90 72 90 H28 C12 90 2 62 14 42Z" fill={c} /><rect x="9" y="34" width="82" height="12" rx="6" fill={c} /><Shine d="M16 56 C14 68 18 78 26 84 C22 74 21 66 23 56Z" o={0.25} /><Line d="M28 90 L24 97 M72 90 L76 97" c={c} w={7} /></g>
  ), 'saint patrick irish leprechaun rainbow coins'),
  greenhat: sticker('Leprechaun hat', '#2f8f46', (c) => (
    <g><path d="M24 12 H76 L72 72 H28Z" fill={c} /><ellipse cx="50" cy="12" rx="26" ry="5" fill="#000000" opacity=".12" /><path d="M26.5 52 H73.5 L72 72 H28Z" fill={INK} /><rect x="38" y="50" width="24" height="24" rx="2" fill="none" stroke={GOLD} strokeWidth="6" /><path d="M2 74 C20 68 80 68 98 74 C96 88 4 88 2 74Z" fill={c} /></g>
  ), 'saint patrick irish top hat green'),
  horseshoe: sticker('Horseshoe', '#8f98a1', (c) => (
    <g><path d="M20 90 C2 56 10 8 50 8 C90 8 98 56 80 90 L64 86 C78 58 72 26 50 26 C28 26 22 58 36 86Z" fill={c} /><Dots at={[[22, 66], [18, 48], [24, 30], [38, 18], [62, 18], [76, 30], [82, 48], [78, 66]]} r={2.8} /></g>
  ), 'lucky luck western'),
}

const EGG = 'M50 6 C70 6 86 38 86 60 C86 82 70 95 50 95 C30 95 14 82 14 60 C14 38 30 6 50 6Z'
export const EASTER = {
  easteregg: sticker('Easter egg', '#8fc9e8', (c) => (
    <g><path d={EGG} fill={c} /><path d="M19 40 L28 33 L37 42 L46 33 L55 42 L64 33 L73 42 L80 36 C82 41 84 46 85 51 H15 C16 47 17 43 19 40Z" fill="#ffffff" /><path d="M14 60 C14 63 14.5 66 15.4 69 H84.6 C85.5 66 86 63 86 60 Q77 53 68 60 T50 60 T32 60 T14 60Z" fill="#f7a8c4" /><Dots at={[[30, 80], [43, 82], [57, 82], [70, 80]]} r={4} c={GOLD} /><Dots at={[[42, 22], [58, 22], [50, 15]]} r={3} c="#ffffff" /></g>
  ), 'easter spring'),
  easteregg2: sticker('Spotted egg', '#b69be0', (c) => (
    <g><path d={EGG} fill={c} /><Dots at={[[38, 30], [64, 40], [30, 56], [52, 60], [74, 66], [38, 80], [60, 83]]} r={7} c="#fff0b3" /><Shine d="M26 46 C28 34 34 24 41 18 C36 28 32 38 31 48Z" /></g>
  ), 'easter spring'),
  bunny: sticker('Easter bunny', '#f2ece4', (c) => (
    <g><g stroke="#cbbfae" strokeWidth="2"><path d="M40 40 C24 26 20 2 32 2 C44 2 48 24 48 40Z M60 40 C76 26 80 2 68 2 C56 2 52 24 52 40Z" fill={c} /><path d="M50 34 C74 34 84 48 84 64 C84 84 68 95 50 95 C32 95 16 84 16 64 C16 48 26 34 50 34Z" fill={c} /></g><path d="M41 34 C31 24 28 9 33 9 C39 9 43 22 44 34Z M59 34 C69 24 72 9 67 9 C61 9 57 22 56 34Z" fill="#f7b7c4" /><Eyes y={58} gap={16} r={4.6} /><Cheeks y={70} gap={24} /><path d="M45 67 h10 l-5 6Z" fill="#e2718a" /><path d="M45 79 h10 v8 h-10Z" fill="#ffffff" stroke="#b7a98f" strokeWidth="1.5" /><Line d="M50 73 v4 M39 75 q5 6 11 2 q6 4 11 -2" w={2.4} /><Line d="M50 80 v7" c="#b7a98f" w={1.5} /></g>
  ), 'easter rabbit spring animal'),
  chick: sticker('Chick', '#fbd34a', (c) => (
    <g><path d="M46 14 q-3 -9 -9 -10 M50 13 q0 -8 2 -11 M54 14 q4 -8 9 -8" stroke={c} strokeWidth="4" fill="none" strokeLinecap="round" /><circle cx="50" cy="42" r="31" fill={c} /><Eyes y={38} gap={13} r={4} /><polygon points="42,45 58,45 50,55" fill="#f28c28" /><Cheeks y={48} gap={21} r={5} /><path d="M10 58 L20 66 L30 56 L40 67 L50 57 L60 67 L70 56 L80 66 L90 58 C90 82 72 95 50 95 C28 95 10 82 10 58Z" fill="#fffaf0" stroke="#dccfb4" strokeWidth="2" strokeLinejoin="round" /></g>
  ), 'easter baby bird spring egg animal'),
  easterbasket: sticker('Easter basket', '#c08a4e', (c) => (
    <g><path d="M14 54 C14 -6 86 -6 86 54" fill="none" stroke={c} strokeWidth="6" /><g><ellipse cx="32" cy="46" rx="12" ry="16" fill="#f7a8c4" transform="rotate(-14 32 46)" /><ellipse cx="51" cy="42" rx="12" ry="16" fill="#8fc9e8" /><ellipse cx="70" cy="46" rx="12" ry="16" fill="#b69be0" transform="rotate(14 70 46)" /></g><path d="M8 58 l5 -9 l5 8 l6 -9 l6 9 l7 -9 l6 9 l7 -9 l6 9 l7 -9 l6 9 l7 -9 l5 9 l6 -8 l5 9Z" fill="#6fb04c" /><path d="M8 56 H92 L82 92 H18Z" fill={c} /><Line d="M12 68 H88 M15 80 H85 M30 57 L34 91 M50 57 V91 M70 57 L66 91" c="#8a5a2a" w={2.4} /></g>
  ), 'easter eggs spring'),
  cross: sticker('Cross', '#c9a15a', (c) => (
    <g><path d="M42 4 H58 V30 H82 V46 H58 V96 H42 V46 H18 V30 H42Z" fill={c} /><Shade d="M54 4 H58 V30 H54Z M58 42 H82 V46 H58Z M54 46 H58 V96 H54Z M18 42 H42 V46 H18Z" /></g>
  ), 'easter faith christian church religious'),
  lily: sticker('Lily', '#ffffff', (c) => (
    <g><Line d="M50 60 V97" c="#4c9a3f" w={5} /><path d="M50 92 C36 88 26 76 24 64 C38 68 48 78 50 92Z M50 88 C64 84 74 72 76 60 C62 64 52 74 50 88Z" fill="#4c9a3f" />{around(6, 30).map((a) => <path key={a} d="M50 38 C40 26 42 12 50 1 C58 12 60 26 50 38Z" fill={c} stroke="#c3cfae" strokeWidth="1.8" transform={turn(a, 50, 38)} />)}<Line d="M50 38 L43 26 M50 38 L57 26 M50 38 V24" c="#c3cfae" w={1.8} /><Dots at={[[43, 25], [57, 25], [50, 22]]} r={3} c="#e8962e" /></g>
  ), 'easter flower faith spring sympathy'),
}

export const PARENTS = {
  bouquet: sticker('Bouquet', '#f0739a', (c) => (
    <g><Line d="M30 40 L48 72 M50 30 V72 M70 40 L52 72" c="#4c9a3f" w={4} />{[[28, 30, c], [50, 18, GOLD], [72, 30, '#a066d3'], [39, 44, '#ffffff'], [62, 44, c]].map(([x, y, col]) => <g key={x}>{around(6).map((a) => <ellipse key={a} cx={x} cy={y - 8} rx="5" ry="7.5" fill={col} stroke="#000000" strokeOpacity=".12" transform={turn(a, x, y)} />)}<circle cx={x} cy={y} r="5" fill={col === GOLD ? '#a8602b' : '#f7bd2d'} /></g>)}<path d="M20 50 L50 62 L80 50 L58 96 H42Z" fill="#e9d6b8" /><Shade d="M50 62 L80 50 L58 96 H50Z" o={0.1} /><path d="M50 76 C38 66 32 82 50 78 C68 82 62 66 50 76Z" fill={RED} /></g>
  ), 'mother mom flowers birthday get well'),
  bestmom: sticker('Teacup', '#f7c9d6', (c) => (
    <g><path d="M74 38 C94 34 94 64 68 62" fill="none" stroke={c} strokeWidth="6" /><path d="M14 32 H78 C78 60 66 76 46 76 C26 76 14 60 14 32Z" fill={c} /><ellipse cx="46" cy="32" rx="32" ry="7" fill="#a8602b" /><Heart x={46} y={53} s={0.26} /><ellipse cx="46" cy="84" rx="40" ry="8" fill={c} /><Shade d="M20 82 C30 88 62 88 72 82 C62 80 30 80 20 82Z" /><Line d="M38 20 c-5 -6 5 -8 0 -14 M54 20 c-5 -6 5 -8 0 -14" c="#c9bfb4" w={3.5} /></g>
  ), 'mother mom tea drink'),
  necktie: sticker('Necktie', '#2f5f9f', (c) => (
    <g><path d="M38 4 H62 L58 24 H42Z" fill={c} /><Shade d="M38 4 H62 L58 24 H42Z" o={0.25} /><path d="M42 24 H58 L70 78 L50 97 L30 78Z" fill={c} /><path d="M39.3 36 L59 28.5 L60.5 35 L37.5 44Z M35.6 53 L62.7 42.7 L64.3 50 L34 61.5Z M32 70 L66.5 56.8 L68 64 L30.5 78.5Z" fill={GOLD} /></g>
  ), 'father dad work clothes'),
  tools: sticker('Hammer and wrench', '#d7463d', (c) => (
    <g><g transform="rotate(45 50 50)"><rect x="45" y="30" width="11" height="66" rx="4" fill={c} /><path d="M26 10 H62 C72 10 76 18 76 26 L64 24 V32 H38 V28 H26Z" fill="#6f7a84" /></g><g transform="rotate(-45 50 50)"><path d="M44 34 H56 V74 H44Z" fill="#aab3bb" /><path d="M38 4 C24 14 26 34 44 38 H56 C74 34 76 14 62 4 V20 L50 26 L38 20Z" fill="#aab3bb" /><circle cx="50" cy="82" r="14" fill="#aab3bb" /><circle cx="50" cy="82" r="6.5" fill="#ffffff" /></g></g>
  ), 'father dad fix build labor day work'),
  grill: sticker('Barbecue grill', '#c8322b', (c) => (
    <g><Line d="M34 62 L22 96 M66 62 L78 96 M50 66 V88" c="#6f7a84" w={5} /><Line d="M32 12 c-5 -5 5 -7 0 -11 M66 12 c-5 -5 5 -7 0 -11" c="#b9aea3" w={3.5} /><path d="M10 40 C12 14 88 14 90 40Z" fill={c} /><Line d="M42 20 q8 -8 16 0" w={4} /><rect x="6" y="40" width="88" height="6" rx="3" fill={INK} /><path d="M10 47 H90 C86 66 72 72 50 72 C28 72 14 66 10 47Z" fill={c} /><Shade d="M10 47 H90 C86 66 72 72 50 72 C28 72 14 66 10 47Z" o={0.18} /><circle cx="24" cy="90" r="7" fill={INK} /></g>
  ), 'father dad cookout bbq july summer labor day memorial'),
}

export const PATRIOTIC = {
  usflag: sticker('American flag', '#b22234', (c) => (
    <g><rect x="6" y="6" width="5" height="92" rx="2.5" fill="#a8743c" /><circle cx="8.5" cy="5" r="5" fill={GOLD} />{Array.from({ length: 13 }, (_, i) => <path key={i} d={`M11 ${12 + i * 4} q21.5 -7 43 0 t43 0 v4.05 q-21.5 7 -43 0 t-43 0Z`} fill={i % 2 ? '#ffffff' : c} />)}<path d="M11 12 q18 -6 38 -1.2 v28 q-20 -4.8 -38 1.2Z" fill="#2f4170" />{[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((k) => <Star key={`${r}${k}`} x={16 + k * 7} y={14.5 + r * 6.5 - (k > 0 && k < 4 ? 1.2 : 0)} r={2.4} c="#ffffff" />))}</g>
  ), 'usa america july 4th fourth independence memorial veterans patriotic'),
  starbadge: sticker('Stars and stripes', '#2f4f9f', (c) => (
    <g><path d="M50 4 C60 12 76 14 88 10 C98 50 86 82 50 97 C14 82 2 50 12 10 C24 14 40 12 50 4Z" fill="#ffffff" stroke={c} strokeWidth="4" /><path d="M10 38 H90 C89 32 88 22 86 14 C74 17 60 15 50 8 C40 15 26 17 14 14 C12 22 11 32 10 38Z" fill={c} /><path d="M20 38 H31 V82 C27 78 23 73 20 67Z M44.5 38 H55.5 V92 L50 94.5 L44.5 92Z M69 38 H80 V67 C77 73 73 78 69 82Z" fill="#b22234" /><Star x={50} y={25} r={9} c="#ffffff" /><Star x={27} y={27} r={6} c="#ffffff" /><Star x={73} y={27} r={6} c="#ffffff" /></g>
  ), 'usa america shield july 4th fourth independence veterans patriotic president'),
  tophat: sticker('Patriotic hat', '#2f4f9f', (c) => (
    <g><path d="M22 8 H78 L74 74 H26Z" fill="#ffffff" stroke="#d5dde4" strokeWidth="1.5" /><path d="M22 8 H31 L33.5 52 H24.6Z M40 8 H50 V52 H41.5Z M59.5 8 H69 L66.7 52 H58.3Z" fill="#b22234" /><path d="M24.6 52 H75.4 L74 74 H26Z" fill={c} /><Star x={36} y={63} r={6} c="#ffffff" /><Star x={50} y={63} r={6} c="#ffffff" /><Star x={64} y={63} r={6} c="#ffffff" /><path d="M2 76 C20 70 80 70 98 76 C94 90 6 90 2 76Z" fill={c} /></g>
  ), 'usa america july 4th fourth independence president'),
  firecracker: sticker('Rocket firework', '#d7263d', (c) => (
    <g transform="rotate(24 50 50)"><rect x="47" y="60" width="5" height="44" fill="#a8743c" /><rect x="36" y="24" width="28" height="48" rx="2" fill={c} /><path d="M36 34 L64 26 V36 L36 44Z M36 54 L64 46 V56 L36 64Z" fill="#ffffff" /><path d="M30 26 L50 -6 L70 26Z" fill="#2f4f9f" /><Star x={50} y={16} r={6} c="#ffffff" /><Line d="M36 80 l-6 12 M64 80 l6 12 M42 82 l-2 9 M58 82 l2 9" c={GOLD} w={4} /></g>
  ), 'july 4th fourth independence new year'),
  sparkler: sticker('Sparkler', '#f2b632', (c) => (
    <g><Line d="M12 96 L58 42" c="#7d8790" w={4} />{around(16).map((a, i) => <line key={a} x1="62" y1={i % 2 ? 24 : 16} x2="62" y2={i % 2 ? 9 : 3} stroke={i % 2 ? '#e2574c' : c} strokeWidth="3" strokeLinecap="round" transform={turn(a, 62, 38)} />)}<Star x={62} y={38} r={19} c={c} n={8} inner={0.5} /><circle cx="62" cy="38" r="6" fill="#ffffff" /></g>
  ), 'july 4th fourth independence new year fire'),
  eagle: sticker('Eagle', '#6b4226', (c) => (
    <g><path d="M16 96 C10 70 18 54 30 44 L74 58 C74 74 78 86 86 96Z" fill={c} /><path d="M20 62 C12 28 32 6 56 8 C74 9 84 20 84 32 C74 34 66 38 66 46 C68 56 72 60 74 66 L64 62 L62 72 L52 64 L44 74 L38 64 L28 72 L28 60Z" fill="#ffffff" stroke="#c8d0d8" strokeWidth="2" strokeLinejoin="round" /><path d="M66 24 C82 20 97 28 93 50 C89 44 84 42 68 42 C62 38 62 28 66 24Z" fill="#f2b632" /><Line d="M68 36 C76 38 84 37 90 38" c="#b07a18" w={2.2} /><Dots at={[[56, 27]]} r={4} /><Line d="M46 20 L62 23" w={4} /></g>
  ), 'usa america bird july veterans patriotic'),
  dogtags: sticker('Dog tags', '#b8c0c8', (c) => (
    <g><path d="M36 44 C6 20 22 2 50 2 C78 2 92 20 62 44" fill="none" stroke="#8f98a1" strokeWidth="3.5" strokeDasharray="1 5" strokeLinecap="round" /><rect x="46" y="38" width="32" height="54" rx="14" fill={c} transform="rotate(-16 62 64)" /><Shade d="M46 46 L60 38 L80 86 L66 92Z" o={0.12} /><g transform="rotate(12 36 64)"><rect x="20" y="38" width="32" height="54" rx="14" fill={c} stroke="#7d8790" strokeWidth="2" /><circle cx="36" cy="46" r="3" fill="#5f6a74" /><Star x={36} y={62} r={8} c="#5f6a74" /><Line d="M28 76 h16 M30 82 h12" c="#5f6a74" w={2.4} /></g></g>
  ), 'veterans memorial military army soldier service'),
  poppy: sticker('Poppy', '#d7263d', (c) => (
    <g><Line d="M50 56 C52 74 48 84 44 97" c="#4c7a3f" w={4.5} /><path d="M49 78 C60 66 72 68 80 72 C72 84 58 86 48 84Z" fill="#4c7a3f" /><path d="M50 34 C30 44 10 38 10 22 C12 6 36 0 50 10 C64 0 88 6 90 22 C90 38 70 44 50 34Z" fill={c} /><path d="M50 30 C32 26 14 36 18 50 C22 64 42 66 50 58 C58 66 78 64 82 50 C86 36 68 26 50 30Z" fill={c} /><Shade d="M50 30 C32 26 14 36 18 50 C22 64 42 66 50 58 C58 66 78 64 82 50 C86 36 68 26 50 30Z" o={0.13} /><circle cx="50" cy="34" r="9" fill={INK} /><Dots at={[[50, 34]]} r={3.5} c="#5a8f5c" /></g>
  ), 'veterans memorial remembrance flower'),
  hardhat: sticker('Hard hat', '#f2b632', (c) => (
    <g><path d="M12 66 C12 34 28 18 50 18 C72 18 88 34 88 66Z" fill={c} /><rect x="42" y="12" width="16" height="42" rx="6" fill={c} stroke="#000000" strokeOpacity=".16" strokeWidth="2" /><Line d="M28 28 C24 36 23 44 23 54 M72 28 C76 36 77 44 77 54" c="#000000" w={2.5} opacity=".18" /><path d="M2 68 C2 62 98 62 98 68 C98 80 88 80 80 78 C62 74 38 74 20 78 C12 80 2 80 2 68Z" fill={c} /><Shade d="M12 66 H88 V69 H12Z" /></g>
  ), 'labor day work builder construction'),
}

export const JUNETEENTH = {
  freedom: sticker('Juneteenth star', '#c8322b', (c) => (
    <g><path d="M3 62 C30 44 70 44 97 62 A48 48 0 0 1 3 62Z" fill={c} /><path d="M3 62 C30 44 70 44 97 62 A48 48 0 1 0 3 62Z" fill="#24407f" /><Star x={50} y={46} r={36} c="#ffffff" n={12} inner={0.72} /><Star x={50} y={46} r={30} c="#24407f" n={12} inner={0.76} /><Star x={50} y={47} r={20} c="#ffffff" /></g>
  ), 'juneteenth freedom june 19 emancipation celebration'),
  brokenchain: sticker('Broken chain', '#8f98a1', (c) => (
    <g><g fill="none" stroke={c} strokeWidth="8"><rect x="-2" y="54" width="34" height="20" rx="10" transform="rotate(-24 15 64)" /><rect x="68" y="54" width="34" height="20" rx="10" transform="rotate(24 85 64)" /><path d="M40 40 L30 44 C18 50 24 66 36 62 L44 58 M60 40 L70 44 C82 50 76 66 64 62 L56 58" strokeLinecap="round" /></g><Line d="M50 34 V14 M38 28 L30 12 M62 28 L70 12" c={GOLD} w={5} /></g>
  ), 'juneteenth freedom justice emancipation king'),
}

export const HALLOWEEN = {
  jackolantern: sticker('Jack-o’-lantern', '#ef7d23', (c) => (
    <g><path d="M46 22 C46 12 42 8 38 5 L48 2 C54 8 56 14 56 22Z" fill="#4c7a3f" /><ellipse cx="26" cy="57" rx="23" ry="34" fill={c} /><ellipse cx="74" cy="57" rx="23" ry="34" fill={c} /><ellipse cx="50" cy="57" rx="27" ry="37" fill={c} /><Line d="M36 26 C24 40 24 74 36 89 M64 26 C76 40 76 74 64 89" c="#000000" w={3} opacity=".15" /><g fill="#4d2010"><polygon points="22,52 34,36 43,52" /><polygon points="78,52 66,36 57,52" /><polygon points="45,61 50,53 55,61" /><path d="M16 62 L28 68 L34 64 L42 71 L50 67 L58 71 L66 64 L72 68 L84 62 C80 80 66 86 50 86 C34 86 20 80 16 62Z" /></g><g fill="#ffd84d"><polygon points="26,51 34,41 40,51" /><polygon points="74,51 66,41 60,51" /></g></g>
  ), 'halloween pumpkin scary'),
  ghost: sticker('Ghost', '#f4f6fb', (c) => (
    <g><path d="M50 4 C76 4 84 24 84 46 C94 42 98 50 94 56 C92 60 86 62 84 62 L86 94 L74 84 L62 96 L50 86 L38 96 L26 84 L14 94 L16 62 C14 62 8 60 6 56 C2 50 6 42 16 46 C16 24 24 4 50 4Z" fill={c} stroke="#b9bfd6" strokeWidth="2.5" strokeLinejoin="round" /><ellipse cx="38" cy="36" rx="5" ry="7" fill={INK} /><ellipse cx="62" cy="36" rx="5" ry="7" fill={INK} /><ellipse cx="50" cy="55" rx="6" ry="8" fill={INK} /><Cheeks y={48} gap={21} r={5} /></g>
  ), 'halloween boo spooky scary'),
  bat: sticker('Bat', '#3b3247', (c) => (
    <g><path fill={c} d="M42 30 L42 16 L48 24 H52 L58 16 L58 30 C62 34 62 36 63 40 C72 34 80 24 82 18 C92 26 98 42 98 58 C90 50 82 52 78 60 C74 54 66 56 62 62 C60 72 54 80 50 84 C46 80 40 72 38 62 C34 56 26 54 22 60 C18 52 10 50 2 58 C2 42 8 26 18 18 C20 24 28 34 37 40 C38 36 38 34 42 30Z" /><Dots at={[[45, 38], [55, 38]]} r={3} c="#ffd84d" /><path d="M44 46 H56 L54 52 L52 47 H48 L46 52Z" fill="#ffffff" /></g>
  ), 'halloween spooky animal vampire'),
  witchhat: sticker('Witch hat', '#3b3247', (c) => (
    <g><path d="M24 74 C34 48 40 22 58 4 C62 10 76 14 82 24 C74 22 68 24 66 28 C68 46 72 60 76 74Z" fill={c} /><path d="M29 61 C40 68 62 68 72.5 61 L76 74 H24Z" fill="#8a55c9" /><rect x="42" y="61" width="17" height="16" rx="1.5" fill="none" stroke={GOLD} strokeWidth="5" /><path d="M0 78 C18 68 82 68 100 78 C94 94 6 94 0 78Z" fill={c} /></g>
  ), 'halloween costume magic'),
  spider: sticker('Spider', '#3b3247', (c) => (
    <g><Line d="M50 0 V30" c="#9aa4ad" w={2} /><Line d="M36 48 C22 38 14 36 6 46 M34 58 C20 54 12 56 4 68 M36 66 C24 68 16 74 14 88 M40 72 C32 80 30 86 32 96 M64 48 C78 38 86 36 94 46 M66 58 C80 54 88 56 96 68 M64 66 C76 68 84 74 86 88 M60 72 C68 80 70 86 68 96" c={c} w={4} /><circle cx="50" cy="42" r="14" fill={c} /><ellipse cx="50" cy="63" rx="20" ry="18" fill={c} /><g fill="#ffffff"><circle cx="44" cy="41" r="5" /><circle cx="56" cy="41" r="5" /></g><Dots at={[[45, 42], [55, 42]]} r={2.4} /><path d="M44 58 H56 L46 72 H54Z" fill="#d7463d" opacity=".9" /></g>
  ), 'halloween bug scary'),
  web: sticker('Spider web', '#8d93a8', (c) => (
    <g fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round">{around(8).map((a) => <line key={a} x1="50" y1="50" x2="50" y2="3" transform={turn(a)} />)}{[14, 26, 38].map((r) => around(8).map((a) => <path key={`${r}-${a}`} d={`M50 ${50 - r} Q${50 + r * 0.27} ${50 - r * 0.65} ${50 + r * 0.7071} ${50 - r * 0.7071}`} transform={turn(a)} />))}</g>
  ), 'halloween cobweb scary'),
  candycorn: sticker('Candy corn', '#f28c28', (c) => (
    <g><path d="M50 4 C58 4 62 12 65 20 L90 76 C96 90 88 95 78 95 H22 C12 95 4 90 10 76 L35 20 C38 12 42 4 50 4Z" fill={c} /><path d="M50 4 C58 4 62 12 65 20 L71 34 H29 L35 20 C38 12 42 4 50 4Z" fill="#ffffff" stroke="#e8e0d2" strokeWidth="1.5" /><path d="M17 61 H83 L90 76 C96 90 88 95 78 95 H22 C12 95 4 90 10 76Z" fill="#ffd23c" /></g>
  ), 'halloween sweets trick treat'),
  skull: sticker('Skull', '#f3efe6', (c) => (
    <g><path d="M50 6 C80 6 92 26 90 48 C89 60 82 66 76 70 V84 C76 92 70 94 64 94 H36 C30 94 24 92 24 84 V70 C18 66 11 60 10 48 C8 26 20 6 50 6Z" fill={c} stroke="#c9c1b0" strokeWidth="2.5" /><ellipse cx="32" cy="48" rx="11" ry="12" fill={INK} /><ellipse cx="68" cy="48" rx="11" ry="12" fill={INK} /><path d="M50 60 L56 70 H44Z" fill={INK} /><Line d="M38 80 V93 M46 79 V93 M54 79 V93 M62 80 V93" w={2.6} /></g>
  ), 'halloween scary bones pirate'),
  cauldron: sticker('Cauldron', '#34363f', (c) => (
    <g><Dots at={[[34, 14], [52, 8], [68, 18]]} r={5} c="#9ad84a" /><g fill="#7fc63a"><path d="M12 40 C16 26 30 28 34 32 C38 20 54 20 58 30 C66 24 84 26 88 40Z" /><path d="M24 40 h10 v16 q-5 7 -10 0Z" /></g><path d="M12 48 H24 V56 q5 7 10 0 V48 H88 C100 66 90 92 72 92 H28 C10 92 0 66 12 48Z" fill={c} /><path d="M8 38 H92 V48 H34 V52 H24 V48 H8Z" fill={c} /><Shine d="M8 38 H92 V41 H8Z" o={0.25} /><Line d="M28 91 L24 98 M72 91 L76 98" c={c} w={7} /></g>
  ), 'halloween witch potion brew'),
  blackcat: sticker('Black cat', '#2f2b38', (c) => (
    <g><path d="M74 80 C98 82 94 48 84 36" fill="none" stroke={c} strokeWidth="8" strokeLinecap="round" /><path d="M24 4 L38 14 H54 L68 4 L70 30 C70 40 66 46 62 48 C78 58 82 80 78 95 H16 C10 80 14 58 30 48 C26 46 22 40 22 30Z" fill={c} /><ellipse cx="37" cy="28" rx="6" ry="6.5" fill="#ffd84d" /><ellipse cx="55" cy="28" rx="6" ry="6.5" fill="#ffd84d" /><ellipse cx="37" cy="28" rx="2" ry="5.5" fill={INK} /><ellipse cx="55" cy="28" rx="2" ry="5.5" fill={INK} /><path d="M43 36 h6 l-3 4Z" fill="#f0739a" /></g>
  ), 'halloween pet animal kitty'),
  tombstone: sticker('Tombstone', '#a3a9b3', (c) => (
    <g><path d="M18 90 V38 C18 -4 82 -4 82 38 V90Z" fill={c} /><Shade d="M72 14 C80 22 82 30 82 38 V90 H74 V38 C74 28 74 20 72 14Z" /><path d="M46 22 H54 V31 H63 V39 H54 V58 H46 V39 H37 V31 H46Z" fill="#6b7280" /><Line d="M30 70 l8 5 l-3 6 M66 62 l-5 7 l6 5" c="#6b7280" w={2.4} /><path d="M4 92 l6 -12 l5 9 l6 -13 l6 12 l7 -8 l7 9 l7 -10 l7 10 l8 -9 l6 9 l7 -12 l5 11 l6 -9 l7 13Z" fill="#5a8f3c" /></g>
  ), 'halloween grave cemetery spooky'),
}

export const DEADDAY = {
  sugarskull: sticker('Sugar skull', '#ffffff', (c) => (
    <g><path d="M50 4 C80 4 92 26 90 48 C89 60 82 66 76 70 V84 C76 92 70 94 64 94 H36 C30 94 24 92 24 84 V70 C18 66 11 60 10 48 C8 26 20 4 50 4Z" fill={c} stroke="#c9c1d6" strokeWidth="2.5" />{[32, 68].map((x) => <g key={x}>{around(8).map((a) => <circle key={a} cx={x} cy="35" r="4.5" fill="#e2457c" transform={turn(a, x, 47)} />)}<circle cx={x} cy="47" r="10" fill={INK} /></g>)}<Heart x={50} y={65} s={0.13} c={INK} /><Line d="M32 80 H68 M38 76 V84 M46 76 V84 M54 76 V84 M62 76 V84" w={2.2} />{around(6).map((a) => <ellipse key={a} cx="50" cy="12.5" rx="3.2" ry="5" fill="#f28c28" transform={turn(a, 50, 20)} />)}<circle cx="50" cy="20" r="3" fill="#ffd84d" /><Line d="M32 22 q4 -6 8 -2 M68 22 q-4 -6 -8 -2 M20 66 q3 -4 7 -2 M80 66 q-3 -4 -7 -2" c="#2f9fd0" w={2.6} /><Dots at={[[50, 88], [42, 90], [58, 90]]} r={1.8} c="#58b368" /></g>
  ), 'day of the dead dia de los muertos mexican'),
  marigold: sticker('Marigold', '#f28c1e', (c) => (
    <g>{[[14, 31, 16, 10], [11, 22, 12, 9], [8, 13, 8, 7]].map(([n, r, ry, rx], k) => <g key={r}>{around(n, k * 12).map((a) => <ellipse key={a} cx="50" cy={50 - r} rx={rx} ry={ry} fill={c} stroke="#a84e0a" strokeOpacity=".45" strokeWidth="1.5" transform={turn(a)} />)}</g>)}<circle cx="50" cy="50" r="7" fill="#c9600f" /></g>
  ), 'day of the dead muertos flower diwali garland'),
  papelpicado: sticker('Paper banner', '#d6457c', (c) => (
    <g><Line d="M0 12 H100" w={2.5} /><path fillRule="evenodd" fill={c} d="M8 12 H92 V80 l-7 8 l-7 -8 l-7 8 l-7 -8 l-7 8 l-7 -8 l-7 8 l-7 -8 l-7 8 l-7 -8 l-7 8 l-7 -8Z M50 28 L58 42 L74 46 L62 56 L64 72 L50 64 L36 72 L38 56 L26 46 L42 42Z M16 20 h12 l-6 9Z M72 20 h12 l-6 9Z M16 60 l6 -8 l6 8 l-6 8Z M72 60 l6 -8 l6 8 l-6 8Z M40 18 h20 l-10 6Z" /></g>
  ), 'papel picado day of the dead cinco de mayo fiesta mexican'),
  maracas: sticker('Maracas', '#e2574c', (c) => (
    <g>{[[-28, c, GOLD], [28, '#2f9f8f', '#ffffff']].map(([a, col, band]) => <g key={a} transform={turn(a, 50, 88)}><rect x="46" y="50" width="8" height="46" rx="4" fill={WOOD} /><ellipse cx="50" cy="32" rx="19" ry="25" fill={col} /><path d="M31.5 27 l6 6 l6 -6 l6.5 6 l6.5 -6 l6 6 l6 -6 q1 6 0 11 l-6 6 l-6 -6 l-6.5 6 l-6.5 -6 l-6 6 l-6 -6 q-1 -5 0 -11Z" fill={band} /></g>)}</g>
  ), 'cinco de mayo fiesta music mexican party'),
}

export const THANKSGIVING = {
  turkey: sticker('Turkey', '#9a5b2e', (c) => (
    <g>{[-80, -53, -27, 0, 27, 53, 80].map((a, i) => <g key={a} transform={turn(a, 50, 62)}><path d="M50 60 C36 40 38 10 50 4 C62 10 64 40 50 60Z" fill={['#c8322b', '#ef7d23', '#f2c14e', '#d9662b'][Math.abs(i - 3)]} /><ellipse cx="50" cy="20" rx="4" ry="8" fill="#ffffff" opacity=".4" /></g>)}<Line d="M42 86 v9 h-7 M42 95 h6 M58 86 v9 h-6 M58 95 h7" c="#e8872e" w={3} /><ellipse cx="50" cy="68" rx="25" ry="22" fill={c} /><circle cx="50" cy="44" r="15" fill={c} /><Eyes y={41} gap={6} r={3.2} /><polygon points="44,47 56,47 50,55" fill="#f2a93b" /><path d="M53 50 C60 52 60 62 55 63 C51 62 52 55 53 50Z" fill="#d7263d" /><Shade d="M28 64 C34 58 42 66 40 78 C32 80 26 74 28 64Z M72 64 C66 58 58 66 60 78 C68 80 74 74 72 64Z" /></g>
  ), 'thanksgiving bird fall november'),
  pumpkin: sticker('Pumpkin', '#e8812b', (c) => (
    <g><path d="M46 28 C46 16 42 11 36 8 L48 4 C55 11 57 18 56 28Z" fill="#6b5a2e" /><ellipse cx="24" cy="61" rx="22" ry="31" fill={c} /><ellipse cx="76" cy="61" rx="22" ry="31" fill={c} /><ellipse cx="50" cy="60" rx="25" ry="34" fill={c} /><Line d="M36 33 C24 46 24 76 36 90 M64 33 C76 46 76 76 64 90 M20 36 C10 48 10 74 20 88 M80 36 C90 48 90 74 80 88" c="#000000" w={3} opacity=".16" /><path d="M56 24 C64 14 78 14 84 20 C78 30 66 32 56 24Z" fill="#5a8f3c" /></g>
  ), 'thanksgiving fall autumn harvest halloween'),
  pie: sticker('Pumpkin pie', '#d9782b', (c) => (
    <g><path d="M4 46 L88 22 L96 40 V58 L16 84 L4 66Z" fill="#c98f4e" /><path d="M4 46 L88 22 L96 40Z" fill={c} /><path d="M96 40 V54 L12 78 L4 62 V46Z" fill={c} /><Shade d="M96 40 V54 L10 74 L4 62 V46Z" o={0.18} /><path d="M86 18 C94 18 100 28 99 40 V58 L92 61 V41 C92 34 88 28 82 24Z" fill="#dba765" /><path d="M36 38 C30 28 42 22 48 24 C50 14 66 14 64 24 C72 26 68 36 60 34 C54 42 42 44 36 38Z" fill="#fffaf0" stroke="#e4dccf" strokeWidth="1.5" /></g>
  ), 'thanksgiving food dessert slice'),
  corn: sticker('Corn', '#f7c52f', (c) => (
    <g transform="rotate(18 50 50)"><path d="M50 2 C68 10 72 40 66 76 H34 C28 40 32 10 50 2Z" fill={c} /><g fill="#000000" opacity=".13">{[18, 27, 36, 45, 54, 63].map((y) => [41, 50, 59].map((x) => <rect key={`${x}${y}`} x={x - 3.5} y={y} width="7" height="6.5" rx="2.5" />))}</g><path d="M50 98 C28 92 18 66 22 36 C36 48 46 66 50 98Z M50 98 C72 92 82 66 78 36 C64 48 54 66 50 98Z" fill="#6fa14f" /><path d="M50 98 C44 84 44 74 50 62 C56 74 56 84 50 98Z" fill="#55833a" /></g>
  ), 'thanksgiving harvest fall food farm'),
}

const Lantern = ({ c }) => (
  <g><Line d="M50 0 V12 M50 82 V98 M42 84 V94 M58 84 V94" c={GOLD} w={3} /><rect x="34" y="10" width="32" height="8" rx="2" fill={GOLD} /><ellipse cx="50" cy="47" rx="44" ry="31" fill={c} /><Line d="M50 17 V77 M34 18 C18 32 18 62 34 76 M66 18 C82 32 82 62 66 76" c={GOLD} w={2.4} /><rect x="34" y="75" width="32" height="8" rx="2" fill={GOLD} /></g>
)
const CandleRow = ({ xs, base, h, color, drop = () => 0 }) => xs.map((x, i) => (
  <g key={x}><rect x={x - 2.6} y={base - h + drop(i)} width="5.2" height={h} fill={color(i)} /><Flame x={x} y={base - h - 4 + drop(i)} s={0.55} /></g>
))

export const JEWISH = {
  menorah: sticker('Menorah', '#d9a233', (c) => (
    <g><g fill="none" stroke={c} strokeWidth="4.5"><path d="M8 40 V44 C8 86 92 86 92 44 V40 M18.5 40 V44 C18.5 74 81.5 74 81.5 44 V40 M29 40 V44 C29 63 71 63 71 44 V40 M39.5 40 V44 C39.5 53 60.5 53 60.5 44 V40 M50 30 V90" /></g><path d="M28 97 C32 88 68 88 72 97Z" fill={c} /><CandleRow xs={[8, 18.5, 29, 39.5, 60.5, 71, 81.5, 92]} base={40} h={17} color={(i) => (i % 2 ? '#ffffff' : '#3f7fd0')} /><CandleRow xs={[50]} base={31} h={18} color={() => '#3f7fd0'} /></g>
  ), 'hanukkah chanukah jewish candles hanukiah'),
  dreidel: sticker('Dreidel', '#3f7fd0', (c) => (
    <g transform="rotate(14 50 50)"><rect x="45" y="2" width="10" height="24" rx="3" fill={c} /><path d="M22 24 H78 V62 L50 96 L22 62Z" fill={c} /><Shade d="M64 24 H78 V62 L50 96 L64 62Z" /><Line d="M31 36 C31 50 34 57 45 57 C56 57 58 48 58 36 M45 36 V56" c="#ffffff" w={5} /></g>
  ), 'hanukkah chanukah jewish game spin'),
  starofdavid: sticker('Star of David', '#2f6fdf', (c) => <path d="M50 8 L86 70 H14Z M50 92 L14 30 H86Z" fill="none" stroke={c} strokeWidth="8" strokeLinejoin="round" />, 'hanukkah passover jewish faith bar mitzvah'),
  gelt: sticker('Chocolate coins', '#e8b030', (c) => (
    <g>{[[34, 64, 28], [70, 70, 24], [58, 32, 27]].map(([x, y, r]) => <g key={x}><circle cx={x} cy={y} r={r} fill={c} stroke="#b57f14" strokeWidth="2.5" /><circle cx={x} cy={y} r={r * 0.76} fill="none" stroke="#b57f14" strokeWidth="2" strokeDasharray="2 3" /><Star x={x} y={y} r={r * 0.5} c="#fff0b3" n={6} inner={0.58} /></g>)}</g>
  ), 'hanukkah gelt jewish money'),
  matzah: sticker('Matzah', '#ecd19a', (c) => (
    <g transform="rotate(-6 50 50)"><rect x="10" y="10" width="80" height="80" rx="5" fill={c} stroke="#c9a15a" strokeWidth="2.5" /><g fill="#a8743c">{[22, 33, 44, 56, 67, 78].map((y) => [18, 26, 34, 42, 50, 58, 66, 74, 82].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.4" />))}</g><g fill="#b98143" opacity=".55"><ellipse cx="32" cy="28" rx="8" ry="5" /><ellipse cx="66" cy="50" rx="9" ry="6" /><ellipse cx="36" cy="72" rx="9" ry="5" /></g></g>
  ), 'passover jewish matzo seder pesach'),
  applehoney: sticker('Apple and honey', '#d7263d', (c) => (
    <g><path d="M50 44 H94 C98 56 96 92 88 94 H56 C48 92 46 56 50 44Z" fill="#f0a92b" /><rect x="47" y="34" width="50" height="11" rx="4" fill="#fff3d6" /><Shine d="M55 52 h5 v32 h-3Z" /><Line d="M72 36 L82 6" c={WOOD} w={5} /><path d="M30 34 C22 26 2 30 2 54 C2 78 16 94 24 94 C28 94 28 92 30 92 C32 92 32 94 36 94 C46 94 58 78 58 54 C58 30 38 26 30 34Z" fill={c} /><Line d="M30 34 C30 24 32 20 36 16" c="#6b4226" w={4} /><path d="M35 26 C40 16 50 18 54 22 C50 30 42 32 35 26Z" fill="#5a9f3c" /></g>
  ), 'rosh hashanah jewish new year'),
}

export const KWANZAA = {
  kinara: sticker('Kinara', '#8b5e3c', (c) => (
    <g><CandleRow xs={[10, 23, 36, 50, 64, 77, 90]} base={52} h={26} color={(i) => (i < 3 ? '#c8322b' : i === 3 ? INK : '#2f8f46')} drop={(i) => Math.abs(i - 3) * 5 - 4} /><path d="M4 66 H16 V72 H17 V61 H29 V67 H30 V56 H42 V62 H44 V48 H56 V62 H58 V56 H70 V67 H71 V61 H83 V72 H84 V66 H96 V80 H64 L70 94 H30 L36 80 H4Z" fill={c} /></g>
  ), 'kwanzaa candles african mishumaa'),
  unitycup: sticker('Unity cup', '#a8602b', (c) => (
    <g><path d="M20 8 H80 C82 40 70 56 56 60 V78 H44 V60 C30 56 18 40 20 8Z" fill={c} /><path d="M26 94 C28 80 38 76 50 76 C62 76 72 80 74 94Z" fill={c} /><path d="M20 20 l10 10 l10 -10 l10 10 l10 -10 l10 10 l10 -10 q0 7 -1.5 13 l-8.5 8 l-10 -10 l-10 10 l-10 -10 l-10 10 l-8.5 -8 q-1.5 -6 -1.5 -13Z" fill={GOLD} /><ellipse cx="50" cy="8" rx="30" ry="5" fill="#4d2f1b" /></g>
  ), 'kwanzaa kikombe'),
}

export const LUNAR = {
  redlantern: sticker('Red lantern', '#d7263d', (c) => <Lantern c={c} />, 'lunar chinese new year spring festival asian'),
  redenvelope: sticker('Red envelope', '#d7263d', (c) => (
    <g><rect x="18" y="4" width="64" height="92" rx="5" fill={c} /><path d="M18 9 C18 5 20 4 23 4 H77 C80 4 82 5 82 9 V22 C70 38 30 38 18 22Z" fill="#000000" opacity=".16" /><circle cx="50" cy="56" r="20" fill={GOLD} /><circle cx="50" cy="56" r="15" fill="none" stroke="#b57f14" strokeWidth="2" /><rect x="44" y="50" width="12" height="12" fill={c} /><Line d="M28 86 H72" c={GOLD} /></g>
  ), 'lunar chinese new year lucky money hongbao'),
  firecrackers: sticker('Firecrackers', '#d7263d', (c) => (
    <g><Line d="M50 2 V86" c={GOLD} w={3} />{[14, 32, 50, 68].map((y) => <g key={y}>{[[-1, 34], [1, -34]].map(([s, a]) => <g key={s} transform={`translate(${50 + s * 17} ${y + 8}) rotate(${a})`}><rect x="-6.5" y="-13" width="13" height="26" rx="2" fill={c} /><path d="M-6.5 -9 h13 v3.5 h-13Z M-6.5 5.5 h13 v3.5 h-13Z" fill={GOLD} /></g>)}</g>)}<Star x={50} y={89} r={11} c="#ffb52e" n={8} inner={0.5} /></g>
  ), 'lunar chinese new year celebrate'),
}

export const DIWALI = {
  diya: sticker('Diya lamp', '#c9683c', (c) => (
    <g><circle cx="50" cy="32" r="28" fill="#ffe08a" opacity=".35" /><path d="M50 4 C64 22 64 40 50 48 C36 40 36 22 50 4Z" fill="#f28c28" /><path d="M50 20 C57 30 57 40 50 45 C43 40 43 30 50 20Z" fill="#ffe08a" /><path d="M4 50 C20 60 80 60 96 50 C94 78 74 92 50 92 C26 92 6 78 4 50Z" fill={c} /><Shade d="M4 50 C20 60 80 60 96 50 C80 46 20 46 4 50Z" o={0.3} /><Dots at={[[22, 70], [36, 76], [50, 78], [64, 76], [78, 70]]} r={3.6} c={GOLD} /></g>
  ), 'diwali deepavali hindu festival of lights'),
  rangoli: sticker('Rangoli', '#e2457c', (c) => (
    <g>{around(8, 22.5).map((a) => <path key={a} d="M50 50 C36 34 38 12 50 2 C62 12 64 34 50 50Z" fill="#f28c28" transform={turn(a)} />)}{around(8).map((a) => <path key={a} d="M50 50 C40 38 41 22 50 13 C59 22 60 38 50 50Z" fill={c} stroke="#ffffff" strokeWidth="1.5" transform={turn(a)} />)}{around(8, 22.5).map((a) => <circle key={a} cx="50" cy="27" r="3.5" fill="#2f9fd0" transform={turn(a)} />)}<Star x={50} y={50} r={15} c="#ffd84d" n={8} inner={0.6} /><circle cx="50" cy="50" r="5" fill="#8a55c9" /></g>
  ), 'diwali deepavali hindu pattern flower'),
}

export const EID = {
  crescent: sticker('Crescent and star', '#d9a233', (c) => <g><path fill={c} d="M58 6 C30 4 6 24 6 52 C6 78 28 95 50 95 C68 95 82 86 90 72 C74 80 38 76 34 46 C32 28 42 12 58 6Z" /><Star x={70} y={36} r={18} c={c} /></g>, 'ramadan eid muslim islam mubarak moon'),
  fanous: sticker('Ramadan lantern', '#2f8f8f', (c) => (
    <g><circle cx="50" cy="8" r="6" fill="none" stroke={GOLD} strokeWidth="3" /><path d="M32 32 C32 20 44 20 50 12 C56 20 68 20 68 32Z" fill={c} /><rect x="25" y="31" width="50" height="7" rx="2" fill={GOLD} /><path d="M28 38 H72 L78 60 L70 80 H30 L22 60Z" fill={c} /><path d="M41 72 V54 C41 46 47 44 50 40 C53 44 59 46 59 54 V72Z M27 62 C28 52 32 48 34 45 L36 72 H31Z M73 62 C72 52 68 48 66 45 L64 72 H69Z" fill="#ffe08a" /><Flame x={50} y={66} s={0.6} /><path d="M26 80 H74 L78 94 H22Z" fill={GOLD} /></g>
  ), 'ramadan eid muslim islam fanoos'),
  mosque: sticker('Mosque', '#4f8fb0', (c) => (
    <g><path d="M8 94 V34 L14 22 L20 34 V94Z M80 94 V34 L86 22 L92 34 V94Z" fill={c} /><path d="M6 44 H22 V49 H6Z M78 44 H94 V49 H78Z" fill={GOLD} /><path d="M24 58 C16 38 42 34 50 16 C58 34 84 38 76 58Z" fill={GOLD} /><rect x="22" y="56" width="56" height="38" fill={c} /><path d="M40 94 V76 C40 68 47 67 50 62 C53 67 60 68 60 76 V94Z M26 82 V74 q4 -7 8 0 v8Z M66 82 V74 q4 -7 8 0 v8Z" fill="#fff3d6" /><Line d="M50 16 V9" c={GOLD} w={2.5} /><path d="M52 1 a5 5 0 1 0 3 7 a4 4 0 0 1 -3 -7Z" fill={GOLD} /></g>
  ), 'ramadan eid muslim islam faith'),
}

export const BIRTHDAY = {
  cake: sticker('Birthday cake', '#f7a8c4', (c) => (
    <g>{[30, 50, 70].map((x, i) => <g key={x}><rect x={x - 2.5} y="20" width="5" height="18" fill={['#2f9fd0', GOLD, '#58b368'][i]} /><Flame x={x} y={16} s={0.7} /></g>)}<rect x="18" y="36" width="64" height="26" rx="4" fill="#fff3e2" /><rect x="8" y="60" width="84" height="30" rx="4" fill="#fff3e2" /><path d="M18 40 C18 36 20 35 23 35 H77 C80 35 82 36 82 40 V46 q-5 8 -10.5 0 q-5.5 8 -11 0 q-5 8 -10.5 0 q-5.5 8 -11 0 q-5 8 -10.5 0 q-5.5 8 -10.5 0Z M8 64 C8 60 10 59 13 59 H87 C90 59 92 60 92 64 V70 q-6 9 -12 0 q-6 9 -12 0 q-6 9 -12 0 q-6 9 -12 0 q-6 9 -12 0 q-6 9 -12 0 q-6 9 -12 0Z" fill={c} /><Dots at={[[20, 83], [35, 83], [50, 83], [65, 83], [80, 83]]} r={2.6} c="#e2457c" /><rect x="2" y="89" width="96" height="6" rx="3" fill="#b9c3cc" /></g>
  ), 'birthday party candles food dessert'),
  cupcake: sticker('Cupcake', '#f7a8c4', (c) => (
    <g><path d="M22 56 H78 L70 96 H30Z" fill="#5fb3c9" /><Line d="M36 60 L39 94 M50 60 V94 M64 60 L61 94" c="#ffffff" w={2.5} opacity=".6" /><path d="M20 60 C6 58 10 42 22 42 C20 28 34 26 36 28 C38 14 58 10 62 22 C74 22 76 32 74 40 C90 42 92 58 80 60Z" fill={c} /><Shade d="M22 42 C34 50 62 50 74 40 C64 44 38 46 22 42Z M36 28 C44 34 56 32 62 22 C54 28 44 30 36 28Z" /><circle cx="50" cy="10" r="7" fill="#d7263d" /><g strokeWidth="3" strokeLinecap="round"><path d="M32 50 l4 3 M58 38 l4 -2" stroke="#ffffff" /><path d="M66 52 l4 -2 M42 40 l3 2" stroke="#ffd23c" /></g></g>
  ), 'birthday party food dessert'),
  balloons: sticker('Balloons', '#e2474c', (c) => (
    <g><Line d="M26 46 C30 66 46 74 50 97 M52 40 V97 M76 48 C72 68 54 76 50 97" c="#8f98a1" w={1.8} />{[[26, 28, '#2f9fd0'], [76, 30, GOLD], [51, 23, c]].map(([x, y, col]) => <g key={x}><ellipse cx={x} cy={y} rx="16" ry="20" fill={col} /><polygon points={`${x},${y + 18} ${x - 4},${y + 25} ${x + 4},${y + 25}`} fill={col} /><ellipse cx={x - 6} cy={y - 8} rx="3" ry="6" fill="#ffffff" opacity=".5" transform={turn(20, x - 6, y - 8)} /></g>)}</g>
  ), 'birthday party celebrate'),
  partyhat: sticker('Party hat', '#2f9fd0', (c) => (
    <g><path d="M50 12 L84 88 C70 96 30 96 16 88Z" fill={c} /><Dots at={[[50, 36], [40, 58], [60, 62], [32, 80], [52, 82], [72, 82]]} r={5} c={GOLD} /><g fill="#e2457c">{around(8).map((a) => <ellipse key={a} cx="50" cy="5" rx="3" ry="7" transform={turn(a, 50, 12)} />)}</g></g>
  ), 'birthday new year celebrate'),
  bunting: sticker('Party banner', '#e2474c', (c) => (
    <g><Line d="M0 20 C30 40 70 40 100 20" w={3} c="#8b5e3c" />{[[4, 23, 14], [23, 31, 7], [42, 34.5, 0], [61, 33.5, -6], [79, 28.5, -14]].map(([x, y, a], i) => <polygon key={x} points={`${x},${y} ${x + 17},${y} ${x + 8.5},${y + 32}`} fill={[c, GOLD, '#58b368', '#2f9fd0', '#a066d3'][i]} transform={turn(a, x + 8.5, y)} />)}</g>
  ), 'birthday celebrate decoration flags pennant'),
  pinata: sticker('Piñata', '#e2457c', (c) => (
    <g><Line d="M50 0 V30" c="#8b5e3c" w={2.5} />{around(5).map((a, i) => <g key={a} transform={turn(a, 50, 52)}><polygon points="38,34 62,34 50,4" fill={[GOLD, '#2f9fd0', '#58b368', '#a066d3', '#f28c28'][i]} /><Line d="M50 5 l-4 -5 M50 5 v-6 M50 5 l4 -5" c="#e2474c" w={2} /></g>)}<circle cx="50" cy="52" r="23" fill={c} /><path d="M28 46 l5 5 l5 -5 l5 5 l7 -5 l7 5 l5 -5 l5 5 l5 -5 q2 6 0 12 l-5 5 l-5 -5 l-5 5 l-7 -5 l-7 5 l-5 -5 l-5 5 l-5 -5 q-2 -6 0 -12Z" fill="#ffffff" opacity=".45" /></g>
  ), 'birthday fiesta cinco de mayo party'),
}
