export default function BrandLogo({
  size = 36,
  showText = true,
  className = '',
}) {
  return (
    <span className={`brand-logo${className ? ` ${className}` : ''}`}>
      <span
        className="brand-logo-mark"
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        <img src="/logo.jpg" alt="" className="brand-logo-img" />
      </span>
      {showText && <span className="brand-logo-text">RYTECH</span>}
    </span>
  )
}
