import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRightIcon, CloseIcon, SearchIcon } from './Icons.jsx'
import { ProductThumbnail } from './ProductCard.jsx'

const MAX_RESULTS = 12
const QUICK_SKUS = ['LAP-0027', 'SMT-0013', 'ACC-0008', 'TAB-0014', 'MON-0055']

export default function MobileSearchOverlay({
  value = '',
  onSearch,
  onSubmit,
  products = [],
  onSelectProduct,
  hidden = false,
}) {
  const [open, setOpen] = useState(false)
  const inputRef = useRef(null)

  const trimmed = value.trim()
  const normalized = trimmed.toLowerCase()

  const matches = useMemo(() => {
    if (!normalized || products.length === 0) return []
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(normalized) ||
        (p.make || '').toLowerCase().includes(normalized) ||
        (p.brandName || '').toLowerCase().includes(normalized) ||
        (p.category || '').toLowerCase().includes(normalized) ||
        (p.sku || '').toLowerCase().includes(normalized) ||
        (p.model || '').toLowerCase().includes(normalized)
    )
  }, [normalized, products])

  const suggested = useMemo(() => {
    const picked = QUICK_SKUS.map((sku) =>
      products.find((p) => p.sku === sku)
    ).filter(Boolean)
    return picked.length > 0 ? picked : products.slice(0, 5)
  }, [products])

  const visibleList = normalized ? matches.slice(0, MAX_RESULTS) : suggested

  useEffect(() => {
    if (!open) return undefined
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus()
    }, 60)

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  const close = () => {
    setOpen(false)
    inputRef.current?.blur()
  }

  const handleSelect = (id) => {
    close()
    if (onSelectProduct) onSelectProduct(id)
  }

  const handleFormSubmit = (e) => {
    e.preventDefault()
    if (!trimmed) return
    close()
    if (onSubmit) onSubmit(value)
  }

  const formatPrice = (product) =>
    product.price > 0
      ? `${product.currency || 'KSH'} ${product.price.toLocaleString()}`
      : 'Enquire'

  return (
    <>
      {!hidden && !open && (
        <button
          type="button"
          className="mobile-search-fab"
          aria-label="Search products"
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <SearchIcon width={22} height={22} />
        </button>
      )}

      {open && (
        <div className="mobile-search-backdrop" onClick={close}>
          <div
            className="mobile-search-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Search products"
            onClick={(e) => e.stopPropagation()}
          >
            <form className="mobile-search-header" onSubmit={handleFormSubmit} role="search">
              <div className="mobile-search-input-box">
                <SearchIcon width={18} height={18} className="mobile-search-lead-icon" />
                <input
                  ref={inputRef}
                  type="search"
                  className="mobile-search-input"
                  placeholder="Search laptops, phones, SKUs..."
                  value={value}
                  onChange={(e) => onSearch?.(e.target.value)}
                  aria-label="Search products"
                  autoComplete="off"
                />
                {trimmed && (
                  <button
                    type="button"
                    className="mobile-search-clear"
                    onClick={() => {
                      onSearch?.('')
                      inputRef.current?.focus()
                    }}
                    aria-label="Clear search"
                  >
                    <CloseIcon width={15} height={15} />
                  </button>
                )}
              </div>
              <button
                type="button"
                className="mobile-search-cancel"
                onClick={close}
              >
                Cancel
              </button>
            </form>

            <div className="mobile-search-body">
              <p className="mobile-search-section-label">
                {normalized
                  ? `${matches.length} result${matches.length === 1 ? '' : 's'}`
                  : 'Popular products'}
              </p>

              {normalized && matches.length === 0 ? (
                <div className="mobile-search-empty">
                  <p>No products found for &ldquo;{trimmed}&rdquo;.</p>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => {
                      onSearch?.('')
                      inputRef.current?.focus()
                    }}
                  >
                    Clear search
                  </button>
                </div>
              ) : (
                <ul className="mobile-search-results">
                  {visibleList.map((product) => (
                    <li key={product.id}>
                      <button
                        type="button"
                        className="mobile-search-result"
                        onClick={() => handleSelect(product.id)}
                      >
                        <span className="search-dropdown-thumb-box">
                          <ProductThumbnail
                            src={product.image}
                            alt={product.name}
                            category={product.category}
                            className="search-dropdown-thumb"
                          />
                        </span>
                        <span className="search-dropdown-info">
                          <span className="search-dropdown-name">
                            {product.name}
                          </span>
                          <span className="search-dropdown-meta">
                            {product.brandName} &middot; {product.category}
                          </span>
                        </span>
                        <span className="search-dropdown-price">
                          {formatPrice(product)}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {normalized && matches.length > 0 && (
                <button
                  type="button"
                  className="mobile-search-view-all"
                  onClick={handleFormSubmit}
                >
                  <span>
                    View all {matches.length} result
                    {matches.length === 1 ? '' : 's'}
                  </span>
                  <ArrowRightIcon width={15} height={15} />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
