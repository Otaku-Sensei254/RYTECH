import { useState } from 'react'
import { CategoryFallbackIcon } from './Icons.jsx'

function ProductThumbnailInner({ src, alt, category, className = '' }) {
  const [status, setStatus] = useState(src ? 'loading' : 'error')

  if (!src || status === 'error') {
    return (
      <div className={`product-fallback ${className}`} aria-hidden="true">
        <CategoryFallbackIcon category={category} />
      </div>
    )
  }

  return (
    <span className="product-thumb-wrap">
      {status === 'loading' && (
        <span className="product-thumb-shimmer skeleton-box" aria-hidden="true" />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`${className} product-thumb-img${
          status === 'loaded' ? ' is-loaded' : ''
        }`}
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
      />
    </span>
  )
}

export function ProductThumbnail({ src, alt, category, className = '' }) {
  return (
    <ProductThumbnailInner
      key={src || alt}
      src={src}
      alt={alt}
      category={category}
      className={className}
    />
  )
}

export default function ProductCard({
  product,
  onAddToCart,
  onViewItem,
  badge,
  variant = 'default',
}) {
  const handleView = () => {
    if (onViewItem) onViewItem(product.id)
  }

  const formattedPrice =
    product.price > 0
      ? `${product.currency || 'KSH'} ${product.price.toLocaleString()}`
      : 'Price on enquiry'

  const specSummary =
    product.specifications?.processor ||
    product.specifications?.type ||
    product.specifications?.display ||
    product.categoryName

  return (
    <article
      className={`product-card product-card--${variant}`}
      onClick={handleView}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          handleView()
        }
      }}
      aria-label={`View ${product.brandName} ${product.name}`}
    >
      <div className="product-card-media">
        {badge && <span className="pill-badge product-card-badge">{badge}</span>}
        <ProductThumbnail
          src={product.image}
          alt={`${product.brandName} ${product.name}`}
          category={product.category}
          className="product-card-img"
        />
      </div>

      <div className="product-card-body">
        <div className="product-card-meta">
          <span className="product-card-brand">{product.brandName}</span>
          <span className="product-card-cat">{product.category}</span>
        </div>
        <h3 className="product-card-title">{product.name}</h3>
        <p className="product-card-spec">{specSummary}</p>

        <div className="product-card-footer">
          <span className="product-card-price">{formattedPrice}</span>
          <button
            type="button"
            className="product-card-add"
            onClick={(e) => {
              e.stopPropagation()
              onAddToCart(product)
            }}
            aria-label={`Add ${product.name} to cart`}
          >
            Add
          </button>
        </div>
      </div>
    </article>
  )
}
