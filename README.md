# HoboPress

Make holiday cards and family newsletters at home, then print them yourself.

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
- **Family newsletter maker** (letter size, 8.5 x 11 in)
  - 4 starters: Family Update (2 pages), Holiday Letter, Year in Pictures,
    and a blank newsletter
  - Add up to 12 pages, from 5 page layouts (big story with photo, two
    stories, photo page, letter page, blank). Copy, delete and reorder pages.
  - Headlines, stories, captions, pull quotes and sign-offs; story text can
    flow in 1, 2 or 3 columns. A red "More text" tab warns when words don't
    fit, and "Fit box to the words" resizes the box.
  - Lines, boxes, banners and circles for sidebars and dividers.
  - A dashed margin guide (0.5 in) and snapping to the margin and to other
    items, so things line up.
  - Each story has a "Notes for this story" box, saved with the newsletter,
    ready for AI-written stories (see `src/ai/articles.js`).
  - Print preview, print and Save as PDF, one page per letter sheet, with
    odd/even page printing for printers without double-sided printing.

- **Export for the web** (newsletters and cards). From Print preview, writes a
  folder you copy onto a website:
  - `newsletter.html` - the same pages the app prints, as a real web page.
    Scales to fit a phone, with an **Actual size** button, because a letter
    page shrunk to a phone screen puts body text at about six pixels.
  - `newsletter.pdf` - the print version, at true page size.
  - `img/` - the photos, written out as ordinary files at web size. Inside a
    project they are data URLs up to 2400px for printing; inlining those into
    HTML would be megabytes of base64 over somebody's phone.
  - `news-entry.json` - the block to paste into a site's news feed, with
    the newsletter and PDF as a `links` field rather than paths buried in
    the body text.
  - `HOW-TO-PUBLISH.txt` - where to copy it and what to paste.

  The app never writes to your website itself. It writes a folder; you copy it
  over when you are ready.

  Fonts in the exported page come from Google Fonts rather than being bundled,
  since the page is going on the internet anyway and it keeps the folder small.
  The app itself still works offline.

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

## One-click launcher (Linux)

Tired of the terminal? Run this once from the HoboPress folder:

```bash
bash launcher/install.sh
```

It puts a **HoboPress** icon on your desktop and in the menu (under Office).
Each time you double-click it, it gets the newest version from GitHub (the
`main` branch), installs anything new, rebuilds if needed and opens the app.
A small window shows what it is doing. If something goes wrong, it says so and
keeps the details in `~/.cache/hobopress-launcher.log`.

It uses Node.js 22 from nvm when you have it. If you have changed code in the
folder yourself, it skips the update and opens what you have.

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
| Page Up / Page Down | Previous / next page (newsletters) |

## Printing tips

- Set scale to 100% (actual size) in the print dialog.
- For folded cards, print double-sided and choose **flip on short edge**.
  No duplex printer? Print "Outside only", flip the sheet into the tray, then
  print "Inside only".
- Turn on borderless printing if your printer has it.

## Coming next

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
