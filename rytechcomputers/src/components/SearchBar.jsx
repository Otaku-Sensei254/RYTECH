import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { ArrowRightIcon, SearchIcon } from './Icons.jsx'
import { ProductThumbnail } from './ProductCard.jsx'

const MAX_DROPDOWN_RESULTS = 6

export default function SearchBar({
  value = '',
  onSearch,
  onSubmit,
  products = [],
  onSelectProduct,
  placeholder = 'Search products...',
}) {
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const containerRef = useRef(null)
  const inputRef = useRef(null)
  const listboxId = useId()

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

  const visibleMatches = matches.slice(0, MAX_DROPDOWN_RESULTS)
  const showDropdown = open && trimmed.length > 0 && Boolean(onSelectProduct)

  useEffect(() => {
    const handlePointerDown = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false)
        setActiveIndex(-1)
      }
    }
    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [])

  const handleChange = (e) => {
    setOpen(true)
    setActiveIndex(-1)
    if (onSearch) onSearch(e.target.value)
  }

  const handleSelect = (product) => {
    setOpen(false)
    setActiveIndex(-1)
    inputRef.current?.blur()
    if (onSelectProduct) onSelectProduct(product.id)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (showDropdown && activeIndex >= 0 && visibleMatches[activeIndex]) {
      handleSelect(visibleMatches[activeIndex])
      return
    }
    setOpen(false)
    setActiveIndex(-1)
    inputRef.current?.blur()
    if (onSubmit) onSubmit(value)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setOpen(false)
      setActiveIndex(-1)
      inputRef.current?.blur()
      return
    }
    if (!showDropdown || visibleMatches.length === 0) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((prev) => (prev + 1) % visibleMatches.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((prev) =>
        prev <= 0 ? visibleMatches.length - 1 : prev - 1
      )
    }
  }

  const formatPrice = (product) =>
    product.price > 0
      ? `${product.currency || 'KSH'} ${product.price.toLocaleString()}`
      : 'Enquire'

  return (
    <div className="searchbar-wrap" ref={containerRef}>
      <form className="searchbar" onSubmit={handleSubmit} role="search">
        <input
          ref={inputRef}
          type="search"
          className="searchbar-input"
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          aria-label="Search products"
          aria-autocomplete="list"
          aria-expanded={showDropdown}
          aria-controls={showDropdown ? listboxId : undefined}
          aria-activedescendant={
            showDropdown && activeIndex >= 0
              ? `${listboxId}-opt-${activeIndex}`
              : undefined
          }
          autoComplete="off"
        />
        <button type="submit" className="searchbar-icon-btn" aria-label="Search">
          <SearchIcon width={18} height={18} />
        </button>
      </form>

      {showDropdown && (
        <div
          id={listboxId}
          className="search-dropdown"
          role="listbox"
          aria-label="Search results"
        >
          {visibleMatches.length === 0 ? (
            <p className="search-dropdown-empty">
              No products found for &ldquo;{trimmed}&rdquo;
            </p>
          ) : (
            <>
              <ul className="search-dropdown-list">
                {visibleMatches.map((product, idx) => (
                  <li key={product.id} role="presentation">
                    <button
                      id={`${listboxId}-opt-${idx}`}
                      type="button"
                      role="option"
                      aria-selected={idx === activeIndex}
                      className={`search-dropdown-item${
                        idx === activeIndex ? ' is-active' : ''
                      }`}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => handleSelect(product)}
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

              {matches.length > 0 && (
                <button
                  type="button"
                  className="search-dropdown-footer"
                  onClick={handleSubmit}
                >
                  <span>
                    View all {matches.length} result
                    {matches.length === 1 ? '' : 's'} for &ldquo;{trimmed}&rdquo;
                  </span>
                  <ArrowRightIcon width={14} height={14} />
                </button>
              )}
            </>
          )}
        </div>
      )}
    </div>
  )
}
