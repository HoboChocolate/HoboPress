import { Cheeks, Dots, Eyes, GOLD, Heart, INK, Line, Shade, Shine, Star, sticker } from './parts.jsx'

// HoboPress's own face: a wide pebble with a cowlick.
const Pebble = ({ c, children, cheeks = true }) => (
  <g>
    <path fill={c} d="M46 20 C40 10 48 1 60 5 C53 8 53 13 58 20Z" />
    <path fill={c} d="M50 16 C78 14 96 34 95 57 C94 82 74 94 49 94 C24 94 5 80 5 55 C5 32 24 17 50 16Z" />
    <Shade d="M95 57 C94 82 74 94 49 94 C30 94 14 86 8 70 C24 88 78 92 95 57Z" o={0.1} />
    <Shine d="M18 42 C21 32 29 26 37 25 C29 30 24 36 20 44Z" o={0.45} />
    {cheeks && <Cheeks y={62} gap={30} r={6.5} />}
    {children}
  </g>
)

const face = (label, color, features, words) => sticker(label, color, (c) => <Pebble c={c}>{features}</Pebble>, `face feeling ${words}`)
const Tear = ({ x, y, s = 1 }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -9 C5 -2 6 2 6 5 A6 6 0 0 1 -6 5 C-6 2 -5 -2 0 -9Z" fill="#4aa8e0" />

export const FACES = {
  facehappy: face('Happy', '#f6a56b', <><Eyes /><Line d="M32 63 C40 77 60 77 68 63" w={4} /></>, 'smile glad'),
  facelaugh: face('Laughing', '#ffc65c', <>
    <Line d="M27 49 q7 -9 14 0 M59 49 q7 -9 14 0" w={4} />
    <path d="M30 60 H70 C70 78 60 86 50 86 C40 86 30 78 30 60Z" fill={INK} />
    <path d="M38 79 C42 72 58 72 62 79 C58 84 54 86 50 86 C46 86 42 84 38 79Z" fill="#e2566a" />
    <path d="M33 60 H67 V65 H33Z" fill="#ffffff" />
  </>, 'laugh funny lol joy'),
  facewink: face('Wink', '#8fcf9b', <><Dots at={[[34, 48]]} r={4.8} /><Line d="M58 49 q8 -6 15 1" w={4} /><Line d="M36 66 C46 74 58 73 67 61" w={4} /></>, 'joke flirt'),
  facelove: face('In love', '#f49ab0', <><Heart x={32} y={47} s={0.24} /><Heart x={68} y={47} s={0.24} /><Line d="M33 65 C41 78 59 78 67 65" w={4} /></>, 'heart eyes valentine'),
  facecool: face('Cool', '#6fc3c9', <>
    <path d="M16 40 H84 V46 C84 60 58 62 53 46 H47 C42 62 16 60 16 46Z" fill={INK} />
    <path d="M24 44 h10 l-7 9 q-4 -3 -3 -9Z M60 44 h10 l-7 9 q-4 -3 -3 -9Z" fill="#ffffff" opacity=".35" />
    <Line d="M36 72 C46 79 58 77 66 68" w={4} />
  </>, 'sunglasses shades summer'),
  facesilly: face('Silly', '#b8a1e3', <>
    <circle cx="34" cy="46" r="10" fill="#ffffff" /><circle cx="67" cy="47" r="7" fill="#ffffff" />
    <Dots at={[[37, 49], [65, 44]]} r={3.6} />
    <path d="M44 70 C44 88 62 88 62 69Z" fill="#e2566a" /><Line d="M53 72 V79" w={2} c="#b13349" />
    <Line d="M32 65 C42 74 58 74 69 64" w={4} />
  </>, 'tongue goofy crazy'),
  facesurprised: face('Surprised', '#7fb8e8', <><circle cx="33" cy="47" r="9" fill="#ffffff" /><circle cx="67" cy="47" r="9" fill="#ffffff" /><Dots at={[[33, 47], [67, 47]]} r={3.4} /><Line d="M25 33 q7 -5 14 -2 M61 31 q8 -3 14 2" /><ellipse cx="50" cy="75" rx="8" ry="10" fill={INK} /></>, 'wow shock oh'),
  facesleepy: face('Sleepy', '#a9b6e6', <>
    <Line d="M26 48 q7 7 14 0 M60 48 q7 7 14 0" w={4} />
    <ellipse cx="50" cy="71" rx="6" ry="7" fill={INK} />
    <Line d="M72 22 h10 l-10 11 h10" w={3.5} c="#4b5aa8" /><Line d="M86 5 h9 l-9 10 h9" c="#4b5aa8" />
  </>, 'sleep tired zzz night'),
  facesad: face('Sad', '#86a9cf', <><Eyes y={51} /><Line d="M26 40 q6 -2 11 -7 M74 40 q-6 -2 -11 -7" /><Line d="M34 76 C42 66 58 66 66 76" w={4} /></>, 'unhappy frown sorry'),
  facecrying: face('Crying', '#9cc9ea', <><Line d="M25 47 q8 6 16 0 M59 47 q8 6 16 0" w={4} /><Tear x={29} y={64} /><Tear x={72} y={62} s={0.8} /><Tear x={74} y={80} /><path d="M36 80 C38 64 62 64 64 80 C56 76 44 76 36 80Z" fill={INK} /></>, 'cry tears sad'),
  facegrumpy: face('Grumpy', '#e8705a', <><Eyes y={52} /><Line d="M24 38 L42 46 M76 38 L58 46" w={5} /><Line d="M34 76 C42 69 58 69 66 76" w={4} /></>, 'angry mad cross'),
  facegrin: face('Big grin', '#a8d46f', <><Eyes y={45} /><path d="M26 60 H74 C74 76 64 84 50 84 C36 84 26 76 26 60Z" fill="#ffffff" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" /><Line d="M28 71 H72 M38 61 V81 M50 61 V83 M62 61 V81" w={2} /></>, 'teeth smile cheese photo'),
  facenerdy: face('Bookworm', '#f3b98d', <>
    <Eyes /><g fill="#ffffff" fillOpacity=".25" stroke={INK} strokeWidth="4"><circle cx="33" cy="48" r="13" /><circle cx="67" cy="48" r="13" /></g><Line d="M46 47 q4 -3 8 0" w={4} />
    <Line d="M36 70 q14 9 28 0" w={4} /><path d="M45 73 h10 v7 h-10Z" fill="#ffffff" stroke={INK} strokeWidth="1.5" /><Line d="M50 74 V79" w={1.5} />
  </>, 'nerd glasses smart school'),
  facesick: face('Sick', '#b7cf7a', <>
    <Line d="M26 45 l12 6 M74 45 l-12 6" w={4} /><Line d="M32 74 q5 -6 9 0 t9 0 t9 0 t9 0" w={3.5} />
    <Line d="M58 71 L80 60" w={5} c="#ffffff" /><circle cx="81" cy="59.5" r="4" fill="#d7263d" />
    <rect x="28" y="20" width="24" height="9" rx="4" fill="#f3d9b8" transform="rotate(-14 40 24)" />
  </>, 'ill flu get well thermometer'),
  facestar: face('Star-struck', '#ff9d7a', <><Star x={32} y={47} r={13} c="#fff3b0" /><Star x={68} y={47} r={13} c="#fff3b0" /><path d="M33 64 H67 C66 78 58 82 50 82 C42 82 34 78 33 64Z" fill={INK} /><path d="M40 77 C46 72 54 72 60 77 C54 83 46 83 40 77Z" fill="#e2566a" /></>, 'wow excited amazed proud'),
  faceshy: face('Shy', '#f7b7b2', <><Eyes y={50} gap={14} r={4} /><Line d="M42 69 q8 5 16 0" w={3.5} /><g opacity=".6"><Line d="M16 61 l5 -5 M22 65 l6 -7 M78 65 l5 -7 M84 65 l4 -6" c="#d1495b" w={2.4} /></g></>, 'blush bashful'),
  facekiss: face('Kiss', '#f3a6c3', <><Dots at={[[33, 48]]} r={4.8} /><Line d="M59 48 q7 6 14 0" w={4} /><Line d="M47 62 q9 3 1 7 q9 3 0 8" w={3.5} /><Heart x={76} y={76} s={0.2} /></>, 'love smooch valentine'),
  facezany: face('Dizzy', '#d9c26b', <><Line d="M27 41 l12 12 M39 41 l-12 12 M61 41 l12 12 M73 41 l-12 12" w={4} /><Line d="M31 72 q6 -8 12 0 t12 0 t13 -2" w={4} /></>, 'confused knocked out'),
}

const Head = ({ c, top = 24 }) => (
  <g>
    <ellipse cx="17" cy="56" rx="7" ry="9" fill={c} /><ellipse cx="83" cy="56" rx="7" ry="9" fill={c} />
    <path d={`M50 ${top} C72 ${top} 82 38 82 56 C82 78 68 92 50 92 C32 92 18 78 18 56 C18 38 28 ${top} 50 ${top}Z`} fill={c} />
  </g>
)
const Nose = ({ y = 62 }) => <Shade d={`M45 ${y} q5 -9 10 0 q-5 6 -10 0Z`} o={0.18} />

// The color you pick is the skin color.
export const PEOPLE = {
  hobo: sticker('Hobo', '#e8b48c', (c) => (
    <g>
      <Head c={c} />
      <path d="M19 58 C22 98 78 98 81 58 C76 66 66 64 60 66 C54 69 46 69 40 66 C34 64 24 66 19 58Z" fill="#7a6757" />
      <Line d="M40 76 q10 7 20 0" w={3.5} c="#fff8ef" />
      <ellipse cx="50" cy="60" rx="8" ry="6" fill="#d9775f" /><Eyes y={49} gap={14} r={3.8} />
      <path d="M6 37 C28 28 72 28 94 37 C90 44 10 44 6 37Z" fill="#57503a" />
      <path d="M26 34 C24 10 34 4 46 9 C58 2 76 8 74 34Z" fill="#6f674b" />
      <path d="M26 34 L25 26 H75 L74 34Z" fill="#3d3829" />
      <rect x="54" y="12" width="12" height="11" fill="#b5623f" transform="rotate(8 60 17)" /><Line d="M53 14 l-3 -1 M53 20 l-3 0 M67 15 l3 0 M66 22 l3 1" w={1.6} c="#eadfca" />
      <g transform="translate(76 25) rotate(20)"><path d="M0 0 V-20" stroke="#5a8f5c" strokeWidth="2" /><circle cx="0" cy="-20" r="5" fill="#ffffff" /><circle cx="0" cy="-20" r="2" fill={GOLD} /></g>
    </g>
  ), 'person man tramp traveler hat beard'),
  grandma: sticker('Grandma', '#efc4a3', (c) => (
    <g>
      <circle cx="50" cy="13" r="12" fill="#c9ccd3" /><path d="M12 60 C4 20 28 14 50 14 C72 14 96 20 88 60 C84 72 16 72 12 60Z" fill="#d9dce2" />
      <Head c={c} top={30} /><path d="M18 52 C20 30 38 34 50 24 C62 34 80 30 82 52 C84 24 68 18 50 18 C32 18 16 24 18 52Z" fill="#d9dce2" />
      <Eyes y={54} gap={15} r={3.6} /><g fill="none" stroke="#7a4b8c" strokeWidth="3"><circle cx="35" cy="54" r="11" /><circle cx="65" cy="54" r="11" /></g><Line d="M46 54 h8" c="#7a4b8c" />
      <Cheeks y={69} gap={21} /><Line d="M38 74 q12 11 24 0" w={3.5} c="#b3261e" /><Dots at={[[16, 68], [84, 68]]} r={3.5} c={GOLD} />
    </g>
  ), 'person woman nana granny grandmother'),
  grandpa: sticker('Grandpa', '#e9b795', (c) => (
    <g>
      <Head c={c} top={12} /><path d="M18 52 C8 48 10 32 20 30 C24 36 22 46 18 52Z M82 52 C92 48 90 32 80 30 C76 36 78 46 82 52Z" fill="#e4e6ea" />
      <Line d="M27 38 q8 -6 14 -1 M73 38 q-8 -6 -14 -1" w={5} c="#e4e6ea" /><Eyes y={50} gap={15} r={3.6} />
      <g fill="none" stroke={INK} strokeWidth="2.5"><rect x="24" y="42" width="22" height="16" rx="5" /><rect x="54" y="42" width="22" height="16" rx="5" /></g><Line d="M46 49 h8" w={2.5} />
      <Nose y={63} /><path d="M50 67 C42 63 30 67 27 76 C36 80 45 78 50 74 C55 78 64 80 73 76 C70 67 58 63 50 67Z" fill="#e4e6ea" /><Line d="M43 82 q7 4 14 0" w={3} />
    </g>
  ), 'person man granddad grandfather papa'),
  mom: sticker('Woman', '#d99e78', (c) => (
    <g>
      <path d="M50 6 C82 4 90 30 88 56 C88 76 96 84 88 92 C76 96 24 96 12 92 C4 84 12 76 12 56 C10 30 18 4 50 6Z" fill="#5b2e1f" />
      <Head c={c} top={20} /><path d="M17 54 C18 30 36 38 62 20 C66 34 80 34 83 54 C88 24 70 12 50 12 C30 12 12 24 17 54Z" fill="#5b2e1f" />
      <Eyes y={54} gap={14} r={4} /><Line d="M29 50 l-5 -3 M71 50 l5 -3" w={2.4} /><Cheeks y={66} gap={21} /><Nose y={65} /><path d="M38 73 C46 77 54 77 62 73 C58 84 42 84 38 73Z" fill="#c2314a" />
    </g>
  ), 'person mom mother lady wife girl'),
  dad: sticker('Man', '#e8b48c', (c) => (
    <g>
      <Head c={c} top={14} /><path d="M17 50 C10 18 30 4 54 6 C80 4 90 24 83 50 C78 44 78 34 74 28 C58 34 38 32 27 26 C22 34 22 44 17 50Z" fill="#6b4226" />
      <path d="M19 62 C22 96 78 96 81 62 C76 72 66 68 50 68 C34 68 24 72 19 62Z" fill="#6b4226" />
      <Eyes y={50} gap={15} r={4} /><Line d="M28 41 q7 -4 13 0 M59 41 q7 -4 13 0" w={3.5} c="#6b4226" /><Nose y={62} /><path d="M38 75 H62 C60 84 40 84 38 75Z" fill="#ffffff" />
    </g>
  ), 'person dad father husband guy boy beard'),
  girl: sticker('Girl', '#8d5a3b', (c) => (
    <g>
      <circle cx="16" cy="22" r="15" fill="#2a1a14" /><circle cx="84" cy="22" r="15" fill="#2a1a14" /><Head c={c} top={18} />
      <path d="M18 50 C16 24 34 12 50 12 C66 12 84 24 82 50 C76 36 66 28 50 28 C34 28 24 36 18 50Z" fill="#2a1a14" />
      <Dots at={[[25, 28], [75, 28]]} r={5} c="#ff5c8a" /><Eyes y={54} gap={15} r={4.6} /><Cheeks y={66} gap={22} /><path d="M36 69 H64 C62 82 38 82 36 69Z" fill="#ffffff" />
    </g>
  ), 'person kid child daughter'),
  boy: sticker('Boy', '#f0c4a0', (c) => (
    <g>
      <Head c={c} top={18} /><path d="M17 50 C12 22 28 10 40 14 C44 4 58 4 58 10 C72 6 90 24 83 50 C78 40 74 36 70 32 L62 38 L56 30 L46 38 L40 31 L30 38 C24 40 20 44 17 50Z" fill="#c4622d" />
      <Eyes y={54} gap={15} r={4.6} /><Dots at={[[28, 66], [33, 69], [35, 64], [67, 69], [72, 66], [65, 64]]} r={1.3} c="#b8693f" /><Line d="M36 72 C44 82 56 82 64 72" w={3.5} /><path d="M46 77.5 h8 v4 h-8Z" fill="#ffffff" />
    </g>
  ), 'person kid child son freckles'),
  baby: sticker('Baby', '#f3cbb0', (c) => (
    <g>
      <Head c={c} top={12} /><Line d="M50 13 C44 4 56 0 57 7 C57 11 52 11 52 8" c="#8b5e3c" />
      <Eyes y={50} gap={16} r={5} /><Cheeks y={64} gap={24} r={7} /><ellipse cx="50" cy="72" rx="13" ry="9" fill="#5fb3d9" /><circle cx="50" cy="72" r="5.5" fill="none" stroke="#ffffff" strokeWidth="2.5" />
    </g>
  ), 'person newborn birth announcement shower'),
}
