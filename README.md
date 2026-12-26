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
- **3D photos** from a left and right photo of the same scene. See
  [3D photos](#3d-photos).
- **Text** in eight fonts (bundled, works offline). Double-click to type, then
  drag across any words to give just those a different font, size, color,
  highlight, bold, italic, underline or cross-out. The whole box can have a
  shadow, an outline, and its own letter and line spacing.
- **Bent words and ribbons**: arcs, circles, waves, bulges and more, with a
  slider for how much, and three kinds of ribbon to put behind the words.
- **Colors**: 50 ready-made colors, the ones you already used, a full color
  picker, color codes, and copying a color from anywhere on the screen.
- **Stickers**: more than 200, in groups with a search box. Faces, people,
  animals, food, things, silly stuff (yes, turds), birthdays, and holidays all
  through the year. You can change the main color of each one. They are all
  original drawings made for HoboPress, in `src/stickers/`.
- **Backgrounds**: any color with snowfall, polka dot, stripe, plaid or star
  patterns.
- Move, resize and rotate anything, with snapping to the center and edges.
  Undo/redo, duplicate, layers.
- **Print preview**, print, and **Save as PDF**, with layouts for 5 x 7 card
  stock, two cards per letter sheet (with cut marks), or a folded letter sheet.
- Save and open your cards as `.hobo` files. Your work is also
  autosaved on this computer, however many photos it has. After a crash, pick
  **Continue** on the home screen. If autosave ever can't work, HoboPress says so.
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

## 3D photos

Press **👓 Make a 3D photo** and choose the left and right photos, in any order,
or one finished side-by-side card. HoboPress lines them up, works out which is
which, and measures how far away everything is. Then you can look around in the
picture, see it through red/cyan glasses, or free-view it side by side.

- **On paper** it prints as red/cyan (color or black & white), a side-by-side
  stereo card, or a flat photo.
- **On the family site** it is a live picture. It drifts gently on the page, and
  opens large so people can look around in it with a mouse or finger.

The measuring is done by [Stereogram Studio](https://github.com/HoboChocolate/stereogram-studio),
which has to be on the same computer and to have been started once by itself.
HoboPress looks for it next to its own folder first.

How it fits together: `electron/stereo.cjs` runs Stereogram Studio, which leaves
two photos and two depth pictures. `src/stereo/viewer.js` draws every view from
those on the graphics card. The same file is used in the app, for printing, and
in the published page (with `src/stereo/webPlayer.js`).

## Publish to the family site

In a newsletter, press **🌐 Publish**. HoboPress makes a web page (and a PDF if
you want one), shows you a preview, and only puts it online when you press
**Publish now**. It adds a post to `/family/news` for you.

- It needs the `hobochocolate_com` folder on the same computer, on the `main`
  branch, and uses the git sign-in that folder already has.
- Before publishing it checks two things the way a stranger would: that the
  website's GitHub project is private, and that the family pages ask people to
  sign in. If either check fails, or can't be done, nothing is published.
- Only the newsletter and `news.json` are sent. Other unfinished work in the
  website folder is left alone.
- Photos are shrunk for the web, which also removes hidden details such as the
  place a photo was taken. (The PDF keeps the full-size pictures.)

## Tell the family

After publishing, press **✉ Tell the family**. HoboPress fills in an email with
the link and opens it in Gmail in your web browser. You look it over and press
Send there. HoboPress never sends anything itself and has no email password.

- Paste your family's addresses once. They are kept in HoboPress's settings on
  this computer, not in this project and not on the website.
- Everyone goes in Bcc, so nobody sees anyone else's address.
- Use the same addresses that can sign in to the family pages.

## Run it

You need [Node.js](https://nodejs.org/) 20 or newer.

```bash
npm install
npm start        # build and open the desktop app
```

While working on the code:

```bash
npm run dev      # live-reloading desktop app
npm test         # checks the publishing code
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
| Ctrl+B / Ctrl+I / Ctrl+U | Bold / italic / underline, while typing |
| Esc | Finish typing |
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
  richText.js     words with their own font, size and color
  autosave.js     keeps the latest work, with photos stored once
  warp.js         bends words and draws ribbons
  components/     Home, Editor, panels, print preview
```

## License

MIT
