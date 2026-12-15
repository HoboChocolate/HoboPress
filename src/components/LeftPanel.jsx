import { useState } from 'react'
import { STICKERS, StickerSvg } from '../stickers.jsx'

const TEXT_PRESETS = [
  { label: 'Big greeting', sample: 'Merry Christmas', preset: { text: 'Merry Christmas', fontFamily: 'Great Vibes', fontSize: 56, color: '#b3261e', h: 90 } },
  { label: 'Festive title', sample: 'Happy Holidays', preset: { text: 'Happy Holidays', fontFamily: 'Mountains of Christmas', fontSize: 48, color: '#1f5c3a', bold: true, h: 80 } },
  { label: 'Classic caps', sample: "SEASON'S GREETINGS", preset: { text: "Season's Greetings", fontFamily: 'Cinzel', fontSize: 30, color: '#333333', bold: true, h: 56 } },
  { label: 'Handwritten note', sample: 'With love, The Family', preset: { text: 'With love,\nThe Family', fontFamily: 'Dancing Script', fontSize: 28, color: '#333333', h: 90 } },
  { label: 'Paragraph', sample: 'Write a message…', preset: { text: 'Write your message here.', fontFamily: 'Playfair Display', fontSize: 20, color: '#333333', lineHeight: 1.5, h: 120 } },
  { label: 'Small print', sample: 'The Family · 2026', preset: { text: 'The Family', fontFamily: 'Lato', fontSize: 16, color: '#555555', h: 30 } },
]

export default function LeftPanel({ photos, onImport, onUsePhoto, onAddText, onAddSticker, onAddFrame }) {
  const [tab, setTab] = useState('photos')
  return (
    <aside className="left-panel">
      <nav className="tabs">
        {[
          ['photos', '📷', 'Photos'],
          ['text', 'Aa', 'Text'],
          ['stickers', '★', 'Stickers'],
        ].map(([id, icon, label]) => (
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
            <p className="hint">Or drag photos from your computer straight onto the card. Drop one on a frame to fill it.</p>
            <div className="row-2">
              <button className="btn block" onClick={() => onAddFrame(false)}>▭ Square frame</button>
              <button className="btn block" onClick={() => onAddFrame(true)}>◯ Round frame</button>
            </div>
            {photos.length > 0 && <h4>Your photos</h4>}
            <div className="photo-grid">
              {photos.map((p, i) => (
                <button
                  key={i}
                  className="photo-thumb"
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
            <p className="hint">Click a style to add it. Double-click text on the card to type.</p>
            {TEXT_PRESETS.map((t) => (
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

        {tab === 'stickers' && (
          <>
            <p className="hint">Click to add, or drag onto the card. You can change colors after.</p>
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
