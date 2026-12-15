// Shows real-size content (like a page) shrunk or enlarged to a given scale.
export default function Scaled({ w, h, scale, children, className = '', style }) {
  return (
    <div className={`scaled ${className}`} style={{ width: w * scale, height: h * scale, position: 'relative', ...style }}>
      <div style={{ width: w, height: h, transform: `scale(${scale})`, transformOrigin: '0 0', position: 'absolute', left: 0, top: 0 }}>
        {children}
      </div>
    </div>
  )
}
