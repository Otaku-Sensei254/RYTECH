export function CategoryTileSkeleton() {
  return (
    <div className="category-tile skeleton-tile" aria-hidden="true">
      <div className="category-tile-media skeleton-box" />
      <div className="category-tile-body">
        <div className="skeleton-line skeleton-line--title" />
        <div className="skeleton-line skeleton-line--short" />
      </div>
    </div>
  )
}

export function ProductCardSkeleton({ variant = 'default' }) {
  return (
    <div
      className={`product-card product-card--${variant} skeleton-card`}
      aria-hidden="true"
    >
      <div className="product-card-media skeleton-box" />
      <div className="product-card-body">
        <div className="skeleton-row">
          <div className="skeleton-line skeleton-line--xs" />
          <div className="skeleton-line skeleton-line--xs" />
        </div>
        <div className="skeleton-line skeleton-line--title" />
        <div className="skeleton-line skeleton-line--med" />
        <div className="skeleton-footer">
          <div className="skeleton-line skeleton-line--price" />
          <div className="skeleton-pill" />
        </div>
      </div>
    </div>
  )
}

export function ItemDetailSkeleton() {
  return (
    <div className="item-detail skeleton-detail" aria-hidden="true">
      <div className="item-detail-media skeleton-box" />
      <div className="item-detail-info">
        <div className="skeleton-line skeleton-line--xs" />
        <div className="skeleton-line skeleton-line--hero" />
        <div className="skeleton-line skeleton-line--short" />
        <div className="skeleton-line skeleton-line--price-lg" />
        <div className="skeleton-line skeleton-line--med" />
        <div className="skeleton-btn-lg skeleton-box" />
        <div className="skeleton-specs">
          <div className="skeleton-line skeleton-line--spec skeleton-box" />
          <div className="skeleton-line skeleton-line--spec skeleton-box" />
          <div className="skeleton-line skeleton-line--spec skeleton-box" />
          <div className="skeleton-line skeleton-line--spec skeleton-box" />
        </div>
      </div>
    </div>
  )
}
