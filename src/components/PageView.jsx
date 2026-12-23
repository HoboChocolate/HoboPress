import { useLayoutEffect, useRef, useState } from 'react'
import { StickerSvg } from '../stickers.jsx'

const svgUri = (svg) => `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`

export const PATTERNS = {
  none: { label: 'None' },
  snow: {
    label: 'Snowfall',
    css: (c) => ({
      backgroundImage: svgUri(
        `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><g fill="${c}" opacity=".55"><circle cx="10" cy="14" r="2.2"/><circle cx="52" cy="6" r="1.6"/><circle cx="90" cy="22" r="2.6"/><circle cx="30" cy="48" r="1.4"/><circle cx="74" cy="56" r="2"/><circle cx="110" cy="70" r="1.6"/><circle cx="16" cy="86" r="2.6"/><circle cx="58" cy="96" r="1.8"/><circle cx="98" cy="108" r="2.2"/><circle cx="40" cy="116" r="1.2"/></g></svg>`,
      ),
      backgroundSize: '120px 120px',
    }),
  },
  dots: {
    label: 'Polka dots',
    css: (c) => ({
      backgroundImage: svgUri(`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><circle cx="8" cy="8" r="3" fill="${c}"/><circle cx="24" cy="24" r="3" fill="${c}"/></svg>`),
      backgroundSize: '32px 32px',
    }),
  },
  stripes: {
    label: 'Candy stripes',
    css: (c) => ({
      backgroundImage: `repeating-linear-gradient(45deg, ${c} 0 10px, transparent 10px 28px)`,
    }),
  },
  plaid: {
    label: 'Plaid',
    css: (c) => ({
      backgroundImage: `repeating-linear-gradient(0deg, ${c}55 0 14px, transparent 14px 42px), repeating-linear-gradient(90deg, ${c}55 0 14px, transparent 14px 42px)`,
    }),
  },
  stars: {
    label: 'Little stars',
    css: (c) => ({
      backgroundImage: svgUri(
        `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><g fill="${c}"><polygon points="16,6 18.5,13 26,13 20,17.5 22,25 16,20.5 10,25 12,17.5 6,13 13.5,13"/><polygon transform="translate(40 40) scale(.7)" points="16,6 18.5,13 26,13 20,17.5 22,25 16,20.5 10,25 12,17.5 6,13 13.5,13"/></g></svg>`,
      ),
      backgroundSize: '80px 80px',
    }),
  },
}

export function backgroundStyle(bg) {
  const base = { backgroundColor: bg?.color || '#ffffff' }
  const pat = PATTERNS[bg?.pattern]
  if (pat?.css) Object.assign(base, pat.css(bg.patternColor || '#ffffff'))
  return base
}

function ElementBody({ el, mode, editing, onTextInput, textScale }) {
  switch (el.type) {
    case 'image': {
      const frame = {
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        borderRadius: `${el.radius || 0}%`,
        boxSizing: 'border-box',
        border: el.borderWidth ? `${el.borderWidth}px solid ${el.borderColor}` : 'none',
        background: el.src ? '#ddd' : 'transparent',
      }
      if (!el.src) {
        if (mode === 'print') return null
        return (
          <div className="photo-placeholder" style={frame}>
            <div>
              <span className="ph-icon">📷</span>
              {mode === 'edit' && <span className="ph-text">Drop a photo here</span>}
            </div>
          </div>
        )
      }
      return (
        <div style={frame} data-3d={el.stereo && mode === 'print' ? el.id : undefined}>
          <img
            src={el.src}
            alt=""
            draggable={false}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: `${el.panX ?? 50}% ${el.panY ?? 50}%`,
              transform: `scale(${el.zoom || 1})`,
              transformOrigin: `${el.panX ?? 50}% ${el.panY ?? 50}%`,
              display: 'block',
              pointerEvents: 'none',
            }}
          />
        </div>
      )
    }
    case 'text': {
      const style = {
        width: '100%',
        height: '100%',
        fontFamily: `'${el.fontFamily}', serif`,
        fontSize: el.fontSize,
        color: el.color,
        textAlign: el.align,
        fontWeight: el.bold ? 700 : 400,
        fontStyle: el.italic ? 'italic' : 'normal',
        lineHeight: el.lineHeight,
        whiteSpace: 'pre-wrap',
        overflowWrap: 'break-word',
        textShadow: el.shadow ? '0 2px 6px rgba(0,0,0,.35)' : 'none',
        outline: 'none',
        cursor: editing ? 'text' : 'inherit',
      }
      if (el.columns > 1) {
        Object.assign(style, { columnCount: el.columns, columnGap: Math.round(el.fontSize * 1.6), columnFill: 'balance', overflow: 'hidden' })
      }
      if (editing) {
        return (
          <div
            className="text-editing"
            style={style}
            contentEditable
            suppressContentEditableWarning
            ref={(n) => {
              if (n && !n.dataset.init) {
                n.dataset.init = '1'
                n.innerText = el.text
                n.focus()
                const r = document.createRange()
                r.selectNodeContents(n)
                const s = window.getSelection()
                s.removeAllRanges()
                s.addRange(r)
              }
            }}
            onInput={(e) => onTextInput?.(e.currentTarget.innerText.replace(/\n$/, ''), false)}
            onBlur={(e) => onTextInput?.(e.currentTarget.innerText.replace(/\n$/, ''), true)}
            onPointerDown={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              e.stopPropagation()
              if (e.key === 'Escape') e.currentTarget.blur()
            }}
          />
        )
      }
      if (mode === 'edit') return <TextBody style={style} text={el.text} />
      if (textScale > 1) {
        // Drawn large, then shrunk back to the same size and place.
        Object.assign(style, {
          width: `${textScale * 100}%`,
          height: `${textScale * 100}%`,
          fontSize: el.fontSize * textScale,
          transform: `scale(${1 / textScale})`,
          transformOrigin: '0 0',
        })
        if (style.columnGap) style.columnGap *= textScale
        if (el.shadow) style.textShadow = `0 ${2 * textScale}px ${6 * textScale}px rgba(0,0,0,.35)`
      }
      return <div style={style}>{el.text}</div>
    }
    case 'sticker':
      return <StickerSvg kind={el.kind} color={el.color} style={{ opacity: el.opacity ?? 1 }} />
    case 'shape':
      return (
        <div
          style={{
            width: '100%',
            height: '100%',
            background: el.fill,
            opacity: el.opacity ?? 1,
            borderRadius: el.shape === 'ellipse' ? '50%' : `${el.radius || 0}px`,
            boxSizing: 'border-box',
            border: el.strokeWidth ? `${el.strokeWidth}px solid ${el.strokeColor}` : 'none',
          }}
        />
      )
    default:
      return null
  }
}

// Text on the editing canvas: shows a warning tab when the words don't fit.
function TextBody({ style, text }) {
  const ref = useRef(null)
  const [over, setOver] = useState(false)
  useLayoutEffect(() => {
    const n = ref.current
    if (!n) return
    const check = () => setOver(n.scrollHeight > n.clientHeight + 2 || n.scrollWidth > n.clientWidth + 2)
    check()
    document.fonts?.ready.then(check)
  })
  return (
    <>
      <div ref={ref} className="text-body" style={style}>{text}</div>
      {over && <div className="overflow-flag" title="There are more words than fit in this box. Make the box bigger or the text smaller.">More text ▾</div>}
    </>
  )
}

/**
 * Renders one page at real size (96 px per inch).
 * mode: 'edit' | 'thumb' | 'print'
 * textScale: lay text out this many times larger, then shrink it back (web pages)
 */
export default function PageView({ page, size, mode = 'thumb', margin, editingId, onElementPointerDown, onElementDoubleClick, onTextInput, textScale = 1, children }) {
  return (
    <div
      className={`page page-${mode}`}
      style={{ width: size.w, height: size.h, position: 'relative', overflow: 'hidden', ...backgroundStyle(page.background) }}
    >
      {mode === 'edit' && margin > 0 && <div className="margin-guide" style={{ inset: margin }} />}
      {page.elements.map((el) => (
        <div
          key={el.id}
          data-el-id={el.id}
          className={`el el-${el.type}`}
          style={{
            position: 'absolute',
            left: el.x,
            top: el.y,
            width: el.w,
            height: el.h,
            transform: el.rotation ? `rotate(${el.rotation}deg)` : undefined,
          }}
          onPointerDown={onElementPointerDown ? (e) => onElementPointerDown(e, el) : undefined}
          onDoubleClick={onElementDoubleClick ? (e) => onElementDoubleClick(e, el) : undefined}
        >
          <ElementBody
            el={el}
            mode={mode}
            editing={editingId === el.id}
            textScale={textScale}
            onTextInput={onTextInput ? (t, done) => onTextInput(el.id, t, done) : undefined}
          />
        </div>
      ))}
      {children}
    </div>
  )
}
