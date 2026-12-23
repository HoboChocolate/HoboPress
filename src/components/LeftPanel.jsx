import { useMemo, useState } from 'react'
import { STICKERS, StickerSvg } from '../stickers.jsx'
import { PAGE_LAYOUTS, layoutPage } from '../newsletterTemplates.js'
import PageView from './PageView.jsx'
import Scaled from './Scaled.jsx'

const TEXT_PRESETS = [
  { label: 'Big greeting', sample: 'Merry Christmas', preset: { text: 'Merry Christmas', fontFamily: 'Great Vibes', fontSize: 56, color: '#b3261e', h: 90 } },
  { label: 'Festive title', sample: 'Happy Holidays', preset: { text: 'Happy Holidays', fontFamily: 'Mountains of Christmas', fontSize: 48, color: '#1f5c3a', bold: true, h: 80 } },
  { label: 'Classic caps', sample: "SEASON'S GREETINGS", preset: { text: "Season's Greetings", fontFamily: 'Cinzel', fontSize: 30, color: '#333333', bold: true, h: 56 } },
  { label: 'Handwritten note', sample: 'With love, The Family', preset: { text: 'With love,\nThe Family', fontFamily: 'Dancing Script', fontSize: 28, color: '#333333', h: 90 } },
  { label: 'Paragraph', sample: 'Write a message…', preset: { text: 'Write your message here.', fontFamily: 'Playfair Display', fontSize: 20, color: '#333333', lineHeight: 1.5, h: 120 } },
  { label: 'Small print', sample: 'The Family · 2026', preset: { text: 'The Family', fontFamily: 'Lato', fontSize: 16, color: '#555555', h: 30 } },
]

// Text styles for newsletters. Colors and fonts follow the newsletter's theme.
const newsletterPresets = (t) => [
  { label: 'Newsletter name', sample: 'The Family Gazette', preset: { text: 'The Family Gazette', fontFamily: t.head, fontSize: 54, color: t.accent, bold: true, w: 720, h: 74, role: 'masthead' } },
  { label: 'Headline', sample: 'Big News!', preset: { text: 'Headline', fontFamily: t.head, fontSize: 34, color: t.accent, bold: true, align: 'left', lineHeight: 1.15, w: 480, h: 50, role: 'headline' } },
  { label: 'Subheading', sample: 'A smaller heading', preset: { text: 'A smaller heading', fontFamily: 'Lato', fontSize: 18, color: t.ink, bold: true, align: 'left', w: 340, h: 30 } },
  { label: 'Story text', sample: 'Once upon a time…', preset: { text: 'Double-click to write your story.', fontFamily: t.body, fontSize: 14, color: t.ink, align: 'left', lineHeight: 1.6, w: 340, h: 300, role: 'article', notes: '' } },
  { label: 'Photo caption', sample: 'Our trip to the lake', preset: { text: 'Add a caption', fontFamily: t.body, fontSize: 12, color: '#6b6258', italic: true, align: 'left', w: 300, h: 24, role: 'caption' } },
  { label: 'Pull quote', sample: '“Best day ever!”', preset: { text: '“Best day ever!”', fontFamily: 'Playfair Display', fontSize: 26, color: t.accent, italic: true, w: 340, h: 80 } },
  { label: 'Sign-off', sample: 'With love, The Family', preset: { text: 'With love,\nThe Family', fontFamily: 'Dancing Script', fontSize: 30, color: t.accent, w: 340, h: 90 } },
]

const SHAPES = [
  { id: 'line', label: 'Line', preset: { shape: 'rect', w: 400, h: 3 } },
  { id: 'thick', label: 'Thick bar', preset: { shape: 'rect', w: 720, h: 14 } },
  { id: 'box', label: 'Box', preset: { shape: 'rect', w: 320, h: 220, radius: 10, opacity: 0.15 } },
  { id: 'banner', label: 'Banner', preset: { shape: 'rect', w: 720, h: 110, radius: 10 } },
  { id: 'circle', label: 'Circle', preset: { shape: 'ellipse', w: 160, h: 160, opacity: 0.25 } },
]

export default function LeftPanel({ photos, onAdd3D, onImport, onUsePhoto, onAddText, onAddArticle, onAddShape, onAddSticker, onAddFrame, kind = 'card', theme, pageSize, onAddPage }) {
  const [tab, setTab] = useState('photos')
  const isNews = kind === 'newsletter'
  const presets = isNews ? newsletterPresets(theme) : TEXT_PRESETS
  const canAddPages = !!onAddPage
  const layouts = useMemo(() => (canAddPages ? PAGE_LAYOUTS.map((l) => ({ ...l, page: layoutPage(l.id, theme, 'Your newsletter') })) : []), [canAddPages, theme])
  const tabs = [
    ['photos', '📷', 'Photos'],
    ['text', 'Aa', 'Text'],
    ...(canAddPages ? [['pages', '▤', 'Pages']] : []),
    ['stickers', '★', isNews ? 'Decor' : 'Stickers'],
  ]
  return (
    <aside className="left-panel">
      <nav className="tabs">
        {tabs.map(([id, icon, label]) => (
          <button key={id} className={`tab ${tab === id ? 'active' : ''}`} onClick={() => setTab(id)}>
            <span className="tab-icon">{icon}</span>
            {label}
          </button>
        ))}
      </nav>

      <div className="panel-body">
        {tab === 'photos' && (
          <>
            <button className="btn primary block" onClick={onImport}>+ Add photos</button>
            {onAdd3D && <button className="btn block" onClick={onAdd3D}>👓 Make a 3D photo</button>}
            <p className="hint">Or drag photos from your computer straight onto the {kind}. Drop one on a frame to fill it.</p>
            <div className="row-2">
              <button className="btn block" onClick={() => onAddFrame(false)}>▭ Square frame</button>
              <button className="btn block" onClick={() => onAddFrame(true)}>◯ Round frame</button>
            </div>
            {photos.length > 0 && <h4>Your photos</h4>}
            <div className="photo-grid">
              {photos.map((p, i) => (
                <button
                  key={i}
                  className={`photo-thumb ${p.stereo ? 'is-3d' : ''}`}
                  draggable
                  onDragStart={(e) => e.dataTransfer.setData('application/x-hobo-photo', String(i))}
                  onClick={() => onUsePhoto(p)}
                  title="Click to put in the selected frame, or drag onto the card"
                >
                  <img src={p.src} alt="" />
                </button>
              ))}
            </div>
          </>
        )}

        {tab === 'text' && (
          <>
            <p className="hint">Click a style to add it. Double-click text on the {kind} to type.</p>
            {isNews && (
              <button className="btn primary block" onClick={onAddArticle} title="Adds a headline with a story box under it">
                + Add a story (headline and text)
              </button>
            )}
            {presets.map((t) => (
              <button key={t.label} className="text-preset" onClick={() => onAddText(t.preset)}>
                <span
                  style={{
                    fontFamily: `'${t.preset.fontFamily}'`,
                    color: t.preset.color,
                    fontWeight: t.preset.bold ? 700 : 400,
                    fontSize: Math.min(28, t.preset.fontSize * 0.6),
                  }}
                >
                  {t.sample}
                </span>
                <small>{t.label}</small>
              </button>
            ))}
          </>
        )}

        {tab === 'pages' && (
          <>
            <p className="hint">Click a layout to add it as a new page after the one you're on. You can change everything on it after.</p>
            <div className="layout-grid">
              {layouts.map((l) => (
                <button key={l.id} className="layout-btn" onClick={() => onAddPage(l.id)}>
                  <Scaled w={pageSize.w} h={pageSize.h} scale={100 / pageSize.w} className="paper">
                    <PageView page={l.page} size={pageSize} mode="thumb" />
                  </Scaled>
                  <small>{l.name}</small>
                </button>
              ))}
            </div>
          </>
        )}

        {tab === 'stickers' && (
          <>
            <h4 style={{ marginTop: 0 }}>Shapes</h4>
            <p className="hint">Lines, boxes and banners help organize a page. Put a box behind text to make a sidebar.</p>
            <div className="shape-grid">
              {SHAPES.map((sh) => (
                <button key={sh.id} className="sticker-btn" onClick={() => onAddShape(sh.preset)} title={`Add a ${sh.label.toLowerCase()}`}>
                  <div className={`shape-preview shape-${sh.id}`} />
                  <small>{sh.label}</small>
                </button>
              ))}
            </div>
            <h4>Stickers</h4>
            <p className="hint">Click to add, or drag onto the {kind}. You can change colors after.</p>
            <div className="sticker-grid">
              {Object.entries(STICKERS).map(([kind, s]) => (
                <button
                  key={kind}
                  className="sticker-btn"
                  title={s.label}
                  draggable
                  onDragStart={(e) => e.dataTransfer.setData('application/x-hobo-sticker', kind)}
                  onClick={() => onAddSticker(kind)}
                >
                  <div className="sticker-preview" style={{ background: s.color === '#ffffff' ? '#1d2b4f' : 'transparent' }}>
                    <StickerSvg kind={kind} />
                  </div>
                  <small>{s.label}</small>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </aside>
  )
}
