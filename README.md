# HoboPress

Make holiday cards (and soon family newsletters) at home, then print them yourself.

HoboPress is a desktop app built with web technology (React + Electron), so the
same app can later run on a website.

## What it does today

- **Holiday card maker** with 5 starter designs plus blank cards
  - Flat 5 x 7 (portrait) and 7 x 5 (landscape) cards
  - Folded cards that print on ordinary letter paper
- **Drag and drop photos** from your computer onto the card. Drop a photo on a
  frame to fill it, or anywhere else to add a new one. Zoom and slide a photo
  inside its frame, round the corners, add a border.
- **Text** in six festive fonts (bundled, works offline), with size, color,
  alignment, shadow and line spacing.
- **Stickers**: snowflakes, stars, trees, ornaments, gifts, holly, a snowman
  and more, in any color.
- **Backgrounds**: any color with snowfall, polka dot, stripe, plaid or star
  patterns.
- Move, resize and rotate anything, with snapping to the center and edges.
  Undo/redo, duplicate, layers.
- **Print preview**, print, and **Save as PDF**, with layouts for 5 x 7 card
  stock, two cards per letter sheet (with cut marks), or a folded letter sheet.
- Save and open your cards as `.hobo` files. Your work is also autosaved.

## Run it

You need [Node.js](https://nodejs.org/) 20 or newer.

```bash
npm install
npm start        # build and open the desktop app
```

While working on the code:

```bash
npm run dev      # live-reloading desktop app
npm run web      # same app in your web browser at http://localhost:5173
```

Build an installer (AppImage and .deb on Linux, .exe on Windows, .dmg on Mac):

```bash
npm run dist     # output goes to release/
```

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| Ctrl+Z / Ctrl+Y | Undo / redo |
| Delete | Remove the selected item |
| Ctrl+D | Duplicate |
| Arrow keys | Nudge (Shift for bigger steps) |
| Alt while dragging | Turn off snapping |
| Ctrl+S | Save (Ctrl+Shift+S to save as) |
| Ctrl+P | Print preview |

## Printing tips

- Set scale to 100% (actual size) in the print dialog.
- For folded cards, print double-sided and choose **flip on short edge**.
  No duplex printer? Print "Outside only", flip the sheet into the tray, then
  print "Inside only".
- Turn on borderless printing if your printer has it.

## Coming next

- Family newsletter editor with templates
- AI-written articles from short notes (Claude API)
- Website version

## Project layout

```
electron/   desktop shell (window, save/open dialogs, print, PDF)
src/        the app (React)
  model.js        card formats, element types
  templates.js    starter designs
  stickers.jsx    sticker artwork
  components/     Home, Editor, panels, print preview
```

## License

MIT
