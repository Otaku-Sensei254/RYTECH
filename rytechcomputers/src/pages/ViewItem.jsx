import { useEffect, useState } from 'react'
import { ArrowLeftIcon, ShieldCheckIcon, TruckIcon } from '../components/Icons.jsx'
import ProductCard, { ProductThumbnail } from '../components/ProductCard.jsx'
import Reveal from '../components/Reveal.jsx'
import { ItemDetailSkeleton } from '../components/Skeletons.jsx'
import { products } from '../data/catalogue.js'

export default function ViewItem({ productId, onBack, onAddToCart, onViewItem }) {
  const [loading, setLoading] = useState(true)
  const product = products.find((p) => p.id === productId)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 260)
    return () => window.clearTimeout(timer)
  }, [])

  if (!product) {
    return (
      <main className="subpage-container">
        <button type="button" className="back-link" onClick={onBack}>
          <ArrowLeftIcon />
          <span>Back to store</span>
        </button>
        <div className="empty-state">
          <h2>Product not found</h2>
          <button type="button" className="btn-primary" onClick={onBack}>
            Return to store
          </button>
        </div>
      </main>
    )
  }

  const inStock = product.availability === 'in_stock' && product.stockQuantity > 0
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  const formatSpecLabel = (key) =>
    key
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (str) => str.toUpperCase())

  return (
    <main className="subpage-container">
      <button type="button" className="back-link" onClick={onBack}>
        <ArrowLeftIcon />
        <span>Back to store</span>
      </button>

      {loading ? (
        <ItemDetailSkeleton />
      ) : (
        <Reveal variant="up">
          <section className="item-detail">
            <div className="item-detail-media">
              <span className="pill-badge item-detail-badge">
                {product.categoryName}
              </span>
              <ProductThumbnail
                src={product.image}
                alt={`${product.brandName} ${product.name}`}
                category={product.category}
                className="item-detail-img"
              />
            </div>

            <div className="item-detail-info">
              <p className="item-detail-brand">{product.brandName}</p>
              <h1 className="item-detail-title">{product.name}</h1>
              <p className="item-detail-sku">SKU: {product.sku}</p>

              <p className="item-detail-price">
                {product.price > 0
                  ? `${product.currency || 'KSH'} ${product.price.toLocaleString()}`
                  : 'Price on enquiry'}
              </p>

              <div className="item-detail-status">
                <span className={`status-dot${inStock ? ' in-stock' : ''}`} />
                <span>
                  {inStock
                    ? `In stock (${product.stockQuantity} available)`
                    : 'Currently out of stock'}
                </span>
                <span className="status-sep">&middot;</span>
                <span>
                  {product.conditionLabel}
                  {product.gradeLabel ? ` (Grade ${product.gradeLabel})` : ''}
                </span>
              </div>

              <div className="item-detail-actions">
                <button
                  type="button"
                  className="btn-primary item-detail-add"
                  onClick={() => onAddToCart(product)}
                  disabled={!inStock || product.price === 0}
                >
                  {product.price === 0
                    ? 'Enquire for price'
                    : inStock
                      ? 'Add to bag'
                      : 'Out of stock'}
                </button>
              </div>

              <div className="item-detail-perks">
                <div className="item-perk">
                  <TruckIcon width={18} height={18} />
                  <span>24/48h delivery across Kenya</span>
                </div>
                <div className="item-perk">
                  <ShieldCheckIcon width={18} height={18} />
                  <span>Official warranty included</span>
                </div>
              </div>

              <div className="item-detail-specs">
                <h3>Specifications</h3>
                <ul>
                  {Object.entries(product.specifications || {}).map(([key, val]) => (
                    <li key={key}>
                      <span className="spec-key">{formatSpecLabel(key)}</span>
                      <span className="spec-val">{val}</span>
                    </li>
                  ))}
                  {Object.keys(product.specifications || {}).length === 0 && (
                    <li>
                      <span className="spec-val">No specifications recorded.</span>
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </section>
        </Reveal>
      )}

      {related.length > 0 && (
        <section className="home-section related-section">
          <Reveal variant="up">
            <div className="section-header">
              <h2 className="section-title">Related in {product.categoryName}</h2>
            </div>
          </Reveal>
          <div className="product-grid">
            {related.map((item, idx) => (
              <Reveal key={item.id} variant="up" delay={idx * 65}>
                <ProductCard
                  product={item}
                  onViewItem={onViewItem}
                  onAddToCart={onAddToCart}
                />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </main>
  )
}
