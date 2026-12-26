import { Cheeks, Dots, Eyes, INK, Line, Shade, Star, around, sticker, turn } from './parts.jsx'

const Muzzle = ({ y = 68, w = 18, c = '#fff8ef' }) => (
  <g><ellipse cx="50" cy={y} rx={w} ry={w * 0.72} fill={c} /><path d={`M43 ${y - 8} h14 q0 7 -7 8 q-7 -1 -7 -8Z`} fill={INK} /><Line d={`M50 ${y} v4 M41 ${y + 4} q5 5 9 0 q4 5 9 0`} w={2.5} /></g>
)

export const ANIMALS = {
  dog: sticker('Dog', '#b9824f', (c) => (
    <g><path d="M50 14 C76 14 86 34 84 58 C82 80 68 92 50 92 C32 92 18 80 16 58 C14 34 24 14 50 14Z" fill={c} /><path d="M28 18 C10 14 2 36 6 62 C10 74 22 68 24 54Z M72 18 C90 14 98 36 94 62 C90 74 78 68 76 54Z" fill={c} /><Shade d="M28 18 C10 14 2 36 6 62 C10 74 22 68 24 54Z M72 18 C90 14 98 36 94 62 C90 74 78 68 76 54Z" o={0.3} /><Eyes y={46} gap={15} r={5} /><path d="M44 76 h12 v8 q-6 8 -12 0Z" fill="#e2566a" /><Muzzle y={66} /></g>
  ), 'pet puppy'),
  cat: sticker('Cat', '#e39a4f', (c) => (
    <g><path d="M14 8 L38 22 H62 L86 8 L88 52 C88 78 70 92 50 92 C30 92 12 78 12 52Z" fill={c} /><path d="M20 19 L33 27 L21 36Z M80 19 L67 27 L79 36Z" fill="#f4b8b0" /><Line d="M50 24 V34 M41 25 V31 M59 25 V31" w={3.5} c="#a85f22" /><Eyes y={50} gap={18} r={5.5} /><path d="M45 61 h10 l-5 6Z" fill="#d1495b" /><Line d="M50 67 q-1 7 -9 5 M50 67 q1 7 9 5" w={2.6} /><Line d="M6 58 L26 62 M6 72 L26 68 M94 58 L74 62 M94 72 L74 68" w={2} /></g>
  ), 'pet kitten kitty'),
  bear: sticker('Bear', '#8b5e3c', (c) => (
    <g><circle cx="20" cy="24" r="14" fill={c} /><circle cx="80" cy="24" r="14" fill={c} /><circle cx="20" cy="24" r="7" fill="#d9a67d" /><circle cx="80" cy="24" r="7" fill="#d9a67d" /><ellipse cx="50" cy="54" rx="40" ry="38" fill={c} /><Eyes y={46} gap={17} r={4.6} /><Muzzle y={66} w={19} c="#e9c9a6" /></g>
  ), 'teddy cub'),
  pig: sticker('Pig', '#f4a9b8', (c) => (
    <g><path d="M14 12 L40 22 L18 42Z M86 12 L60 22 L82 42Z" fill={c} /><Shade d="M14 12 L40 22 L18 42Z M86 12 L60 22 L82 42Z" /><ellipse cx="50" cy="54" rx="41" ry="38" fill={c} /><Eyes y={45} gap={20} r={4.6} /><ellipse cx="50" cy="63" rx="16" ry="12" fill="#e77f97" /><ellipse cx="44" cy="63" rx="3" ry="5" fill="#9c3b52" /><ellipse cx="56" cy="63" rx="3" ry="5" fill="#9c3b52" /><Line d="M40 80 q10 6 20 0" /></g>
  ), 'farm hog'),
  fox: sticker('Fox', '#e2703a', (c) => (
    <g><path d="M10 6 L38 24 H62 L90 6 L92 48 C84 66 66 86 50 94 C34 86 16 66 8 48Z" fill={c} /><path d="M8 48 C24 44 42 58 50 78 C58 58 76 44 92 48 C84 66 66 86 50 94 C34 86 16 66 8 48Z" fill="#fff8ef" /><path d="M16 17 L31 27 L17 36Z M84 17 L69 27 L83 36Z" fill={INK} /><Eyes y={49} gap={18} r={4.6} /><ellipse cx="50" cy="88" rx="7" ry="5.5" fill={INK} /></g>
  ), 'forest'),
  frog: sticker('Frog', '#6fae4b', (c) => (
    <g><circle cx="27" cy="28" r="18" fill={c} /><circle cx="73" cy="28" r="18" fill={c} /><ellipse cx="50" cy="60" rx="45" ry="33" fill={c} /><circle cx="27" cy="27" r="11" fill="#ffffff" /><circle cx="73" cy="27" r="11" fill="#ffffff" /><Dots at={[[29, 28], [71, 28]]} r={5.5} /><Dots at={[[45, 52], [55, 52]]} r={1.8} /><Line d="M17 62 C32 80 68 80 83 62" w={4} /><Cheeks y={62} gap={36} /></g>
  ), 'toad pond'),
  owl: sticker('Owl', '#8a6a4a', (c) => (
    <g><path d="M14 8 C28 16 72 16 86 8 C86 24 90 36 88 56 C86 80 70 94 50 94 C30 94 14 80 12 56 C10 36 14 24 14 8Z" fill={c} /><path d="M50 58 C66 58 72 70 68 80 C60 92 40 92 32 80 C28 70 34 58 50 58Z" fill="#e8d3b4" /><Line d="M40 72 q4 5 8 0 M52 72 q4 5 8 0 M46 81 q4 5 8 0" w={2.4} c="#8a6a4a" /><circle cx="32" cy="40" r="16" fill="#fff8ef" /><circle cx="68" cy="40" r="16" fill="#fff8ef" /><circle cx="34" cy="40" r="9" fill="#f2c14e" /><circle cx="66" cy="40" r="9" fill="#f2c14e" /><Dots at={[[34, 40], [66, 40]]} r={5} /><path d="M44 48 h12 l-6 12Z" fill="#e8872e" /></g>
  ), 'bird wise night'),
  bird: sticker('Bird', '#4d94d6', (c) => (
    <g><path d="M8 40 L26 48 L14 64Z" fill={c} /><path d="M18 52 C24 40 40 42 48 34 C52 18 82 16 84 38 C86 68 70 82 50 82 C30 82 18 70 18 52Z" fill={c} /><path d="M46 80 C64 82 80 72 83 48 C70 48 56 62 46 80Z" fill="#fbe3c0" /><Shade d="M24 52 C40 48 54 50 58 60 C50 72 32 70 24 52Z" o={0.22} /><polygon points="83,32 98,37 84,43" fill="#f2a93b" /><Eyes x={71} y={34} gap={0} r={4} /><Line d="M46 82 v12 h-6 M46 94 h6 M58 81 v13 h-6 M58 94 h6" w={2.6} c="#c9762c" /></g>
  ), 'bluebird spring tweet'),
  fish: sticker('Fish', '#3fa7b5', (c) => (
    <g><path d="M68 50 L96 26 C90 42 90 58 96 74Z" fill={c} /><path d="M40 28 C48 12 62 16 64 30Z" fill={c} /><Shade d="M68 50 L96 26 C90 42 90 58 96 74Z M40 28 C48 12 62 16 64 30Z" /><path d="M4 52 C14 22 54 16 76 50 C54 84 14 80 4 52Z" fill={c} /><Dots at={[[42, 40], [54, 48], [42, 58], [60, 58], [55, 36]]} r={4} c="#ffd76e" /><Shade d="M30 26 q9 24 0 48 C14 72 6 62 4 52 C8 38 18 29 30 26Z" o={0.12} /><circle cx="21" cy="45" r="6.5" fill="#ffffff" /><Dots at={[[20, 45]]} r={3.4} /><Line d="M8 59 q6 3 11 -1" /></g>
  ), 'sea ocean fishing pet'),
  butterfly: sticker('Butterfly', '#a066d3', (c) => (
    <g><path d="M48 46 C40 10 6 8 6 32 C6 50 28 56 48 52 C28 54 16 70 24 82 C34 96 48 76 49 56Z M52 46 C60 10 94 8 94 32 C94 50 72 56 52 52 C72 54 84 70 76 82 C66 96 52 76 51 56Z" fill={c} /><Dots at={[[24, 32], [76, 32]]} r={8} c="#ffd76e" /><Dots at={[[33, 74], [67, 74]]} r={5} c="#ffb3d1" /><Line d="M50 36 V74" w={6} /><Line d="M49 34 C46 24 42 20 36 18 M51 34 C54 24 58 20 64 18" w={2.4} /></g>
  ), 'bug insect spring garden'),
  bee: sticker('Bee', '#f7c52f', (c) => (
    <g><ellipse cx="42" cy="28" rx="13" ry="21" fill="#cfe8f3" transform={turn(-18, 42, 28)} /><ellipse cx="64" cy="29" rx="12" ry="19" fill="#dff1f8" transform={turn(18, 64, 29)} /><polygon points="88,54 99,59 88,64" fill={INK} /><ellipse cx="52" cy="60" rx="40" ry="26" fill={c} /><path d="M46 34.5 C43 48 43 72 46 85.5 H57 C54 72 54 48 57 34.3Z M68 37 C66 48 66 72 68 83 C73 81 77 78 80 75 C78 66 78 54 80 45 C77 42 73 39 68 37Z" fill={INK} /><Dots at={[[25, 54]]} r={4.4} /><Line d="M19 66 q6 6 12 1" /><Line d="M24 38 C20 30 16 28 11 29 M32 35 C30 27 27 24 22 23" w={2.6} /></g>
  ), 'bug insect honey bumblebee'),
  ladybug: sticker('Ladybug', '#d7263d', (c) => (
    <g><path d="M26 34 C28 10 72 10 74 34Z" fill={INK} /><circle cx="50" cy="56" r="37" fill={c} /><Line d="M50 20 V93" w={4} /><Dots at={[[33, 42], [67, 42], [29, 64], [71, 64], [39, 80], [61, 80]]} r={6.5} /><Dots at={[[40, 23], [60, 23]]} r={3.5} c="#ffffff" /><Line d="M38 16 L31 6 M62 16 L69 6" /></g>
  ), 'bug insect spring garden'),
  turtle: sticker('Turtle', '#5a8f5c', (c) => (
    <g><ellipse cx="84" cy="50" rx="13" ry="11" fill="#a6c96a" /><path d="M20 66 h16 v16 h-14Z M58 66 h16 l-2 16 h-14Z M12 66 L4 74 L18 72Z" fill="#a6c96a" /><path d="M10 68 C10 14 76 14 76 68Z" fill={c} /><path d="M8 64 H78 V71 H8Z" fill="#d9c27a" /><g fill="none" stroke="#000000" strokeOpacity=".22" strokeWidth="3"><path d="M34 34 H52 L60 48 L52 62 H34 L26 48Z M34 34 L30 28 M52 34 L56 28 M26 48 H13 M60 48 H73" /></g><Dots at={[[87, 47]]} r={2.8} /><Line d="M86 56 q5 1 8 -2" w={2.2} /></g>
  ), 'tortoise slow pet'),
  dinosaur: sticker('Dinosaur', '#6cbf84', (c) => (
    <g><path d="M36 20 l5 -11 l8 8 l5 -10 l9 9Z M33 30 l-10 0 l5 11 l-11 2 l6 11 l-9 5 l9 9Z" fill="#f2a24b" /><path d="M36 26 C36 12 54 14 66 14 C86 12 94 22 92 32 C90 44 74 44 66 44 C66 54 74 62 72 78 L70 94 H56 L55 84 H44 L42 94 H29 L28 82 C16 86 6 80 2 66 C12 72 20 70 25 60 C30 50 36 42 36 26Z" fill={c} /><path d="M54 50 C62 58 64 70 60 82 C52 82 47 72 54 50Z" fill="#eaf5d0" /><Dots at={[[66, 25]]} r={4} /><Dots at={[[87, 24]]} r={1.6} /><Line d="M72 36 q10 2 16 -3" w={2.6} /><Line d="M68 55 l10 3 l3 -3 M78 58 l2 4" c={c} w={5} /></g>
  ), 'dino trex kid'),
  unicorn: sticker('Unicorn', '#fbf3fb', (c) => (
    <g><path d="M30 24 C8 24 2 52 8 84 C16 96 30 90 34 76Z" fill="#c8a2e8" /><path d="M36 16 C24 20 14 34 18 58 C22 72 26 64 34 60Z" fill="#ff9ec4" /><path d="M34 26 L36 8 L48 19 C66 20 76 34 80 50 C94 58 96 74 84 80 C74 84 66 78 58 74 C58 84 60 90 62 96 H24 C28 78 22 44 34 26Z" fill={c} stroke="#d8bfe0" strokeWidth="2" /><path d="M54 19 L72 0 L66 26Z" fill="#f2c14e" /><Line d="M60 14 l8 4" w={2} c="#c98f1f" /><path d="M36 14 C50 16 58 26 52 38 C44 34 38 26 36 14Z" fill="#8fd3e8" /><Dots at={[[61, 44]]} r={4.4} /><Line d="M66 40 l5 -3" w={2.4} /><Dots at={[[86, 65]]} r={2} /><Line d="M75 73 q5 2 9 0" w={2.4} /><ellipse cx="65" cy="58" rx="6" ry="4" fill="#ff9ec4" opacity=".6" /></g>
  ), 'magic horse fantasy kid'),
  octopus: sticker('Octopus', '#d8628f', (c) => (
    <g><Line d="M26 58 C20 76 8 70 6 82 M36 62 C34 82 22 82 22 93 M46 64 C46 82 40 86 42 95 M56 64 C56 82 62 86 60 95 M66 62 C68 82 78 82 80 93 M76 58 C80 76 92 70 94 82" w={10} c={c} /><path d="M50 6 C76 6 86 26 82 48 C80 68 64 70 50 70 C36 70 20 68 18 48 C14 26 24 6 50 6Z" fill={c} /><Eyes y={42} gap={14} r={5.5} /><Cheeks y={53} gap={23} /><Line d="M42 55 q8 7 16 0" /><Dots at={[[32, 20], [40, 15], [67, 19]]} r={2.8} c="#f3a6c3" /></g>
  ), 'sea ocean'),
  starfish: sticker('Starfish', '#f39a6b', (c) => (
    <g><g stroke={c} strokeWidth="14" strokeLinejoin="round"><Star x={50} y={53} r={38} c={c} inner={0.5} /></g><Eyes y={49} gap={9} r={3.6} /><Line d="M43 58 q7 6 14 0" w={2.8} />{around(5).map((a) => <g key={a} transform={turn(a, 50, 53)}><Dots at={[[50, 18], [50, 26]]} r={2.2} c="#ffe1cc" /></g>)}</g>
  ), 'sea ocean beach'),
}
