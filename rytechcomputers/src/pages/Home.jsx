import { useEffect, useMemo, useState } from 'react'
import ProductCard, { ProductThumbnail } from '../components/ProductCard.jsx'
import Reveal from '../components/Reveal.jsx'
import {
  CategoryTileSkeleton,
  ProductCardSkeleton,
} from '../components/Skeletons.jsx'
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CreditCardIcon,
  HeadsetIcon,
  ShieldCheckIcon,
  TruckIcon,
} from '../components/Icons.jsx'
import { categories, products, productsByCategory } from '../data/catalogue.js'
import heroLaptopImage from '../images/hero-removebg.png'

const HERO_SLIDES = [
  {
    id: '01',
    badge: 'NEW',
    title: 'Dell XPS 14',
    subtitle: 'Supercharged for everyday flow.',
    description:
      'The performance you need. The precision aluminum design that moves with you everywhere.',
    cta: 'Shop now',
    productSku: 'LAP-0027',
    image: heroLaptopImage,
    imageClass: 'hero-img-default',
  },
  {
    id: '02',
    badge: 'FLAGSHIP',
    title: 'Dell XPS 16',
    subtitle: 'Studio power. Effortless clarity.',
    description:
      'Desktop-class multitasking, vibrant high-contrast visuals, and all-day battery for demanding creators.',
    cta: 'Explore XPS 16',
    productSku: 'LAP-0086',
    image: heroLaptopImage,
    imageClass: 'hero-img-zoom',
  },
  {
    id: '03',
    badge: 'ULTRALIGHT',
    title: 'Dell XPS 13',
    subtitle: 'Iconic minimalism. All-day stamina.',
    description:
      'Engineered to be featherlight without compromising speed, acoustics, or sharp edge-to-edge display.',
    cta: 'View XPS 13',
    productSku: 'LAP-0095',
    image: heroLaptopImage,
    imageClass: 'hero-img-angle',
  },
]

const BENEFITS = [
  {
    title: 'Fast delivery',
    subtitle: 'Receive in 24/48h across Kenya',
    Icon: TruckIcon,
  },
  {
    title: 'Official warranty',
    subtitle: '100% genuine products',
    Icon: ShieldCheckIcon,
  },
  {
    title: 'Flexible payments',
    subtitle: 'Up to 12 monthly installments',
    Icon: CreditCardIcon,
  },
  {
    title: 'Expert support',
    subtitle: "We're always here to help",
    Icon: HeadsetIcon,
  },
]

const FEATURED_CATEGORY_NAMES = [
  'Laptops',
  'Smartphones',
  'Tablets',
  'Monitors',
  'Accessories',
]

const NEW_ARRIVAL_SKUS = [
  'LAP-0027',
  'SMT-0013',
  'ACC-0008',
  'TAB-0014',
  'MON-0055',
]

export default function Home({
  query,
  onQueryChange,
  activeCategory,
  onCategoryChange,
  isAppReady = true,
  onViewItem,
  onAddToCart,
}) {
  const [activeSlide, setActiveSlide] = useState(0)
  const [isHeroPaused, setIsHeroPaused] = useState(false)
  const [itemsLoading, setItemsLoading] = useState(true)
  const [catalogueLoading, setCatalogueLoading] = useState(false)

  // Brief shimmer skeleton reveal after the page loader exits
  useEffect(() => {
    if (!isAppReady) return undefined
    const timer = window.setTimeout(() => setItemsLoading(false), 450)
    return () => window.clearTimeout(timer)
  }, [isAppReady])

  useEffect(() => {
    if (isHeroPaused) return undefined
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 6500)
    return () => window.clearInterval(timer)
  }, [isHeroPaused])

  const slide = HERO_SLIDES[activeSlide]

  const featuredCategories = useMemo(
    () =>
      FEATURED_CATEGORY_NAMES.filter((name) => categories.includes(name)).map(
        (name) => {
          const items = productsByCategory(name)
          const preview =
            name === 'Laptops'
              ? { image: heroLaptopImage, name: 'Laptops' }
              : items.find((item) => item.image) || items[0]
          return {
            name,
            count: items.length,
            image: preview?.image || '',
          }
        }
      ),
    []
  )

  const newArrivals = useMemo(() => {
    const picked = NEW_ARRIVAL_SKUS.map((sku) =>
      products.find((p) => p.sku === sku)
    ).filter(Boolean)

    if (picked.length === 5) return picked

    const seen = new Set(picked.map((p) => p.id))
    for (const p of products) {
      if (picked.length >= 5) break
      if (!seen.has(p.id)) {
        picked.push(p)
        seen.add(p.id)
      }
    }
    return picked
  }, [])

  const normalizedQuery = query.trim().toLowerCase()
  const filtered = useMemo(
    () =>
      productsByCategory(activeCategory).filter((p) => {
        if (!normalizedQuery) return true
        return (
          p.name.toLowerCase().includes(normalizedQuery) ||
          p.make.toLowerCase().includes(normalizedQuery) ||
          p.category.toLowerCase().includes(normalizedQuery) ||
          (p.sku || '').toLowerCase().includes(normalizedQuery) ||
          (p.model || '').toLowerCase().includes(normalizedQuery)
        )
      }),
    [activeCategory, normalizedQuery]
  )

  // Brief shimmer transition when switching category tabs
  const triggerCatalogueSkeleton = () => {
    setCatalogueLoading(true)
    window.setTimeout(() => setCatalogueLoading(false), 280)
  }

  const handleCategorySelect = (category) => {
    if (category === activeCategory) return
    onCategoryChange(category)
    triggerCatalogueSkeleton()
  }

  const scrollToCatalogue = (category = null) => {
    if (category !== activeCategory) {
      onCategoryChange(category)
      triggerCatalogueSkeleton()
    }
    const el = document.getElementById('catalogue')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleHeroCta = () => {
    const target = products.find((p) => p.sku === slide.productSku)
    if (target) {
      onViewItem(target.id)
    } else {
      scrollToCatalogue('Laptops')
    }
  }

  return (
    <main className="home-container">
      {/* Hero Banner */}
      <Reveal variant="scale" className="hero-reveal">
        <section
          className="hero-banner"
          aria-label="Featured showcase"
          onMouseEnter={() => setIsHeroPaused(true)}
          onMouseLeave={() => setIsHeroPaused(false)}
        >
          <div className="hero-copy" key={slide.id}>
            <span className="pill-badge hero-badge hero-anim hero-anim-1">
              {slide.badge}
            </span>
            <h1 className="hero-title hero-anim hero-anim-2">
              {slide.title}
              <span className="hero-subtitle">{slide.subtitle}</span>
            </h1>
            <p className="hero-description hero-anim hero-anim-3">
              {slide.description}
            </p>
            <button
              type="button"
              className="btn-primary hero-cta hero-anim hero-anim-4"
              onClick={handleHeroCta}
            >
              <span>{slide.cta}</span>
              <ArrowUpRightIcon />
            </button>

            <div
              className="hero-pagination"
              role="tablist"
              aria-label="Hero slides"
            >
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeSlide}
                  className={`hero-dot${idx === activeSlide ? ' active' : ''}`}
                  onClick={() => setActiveSlide(idx)}
                >
                  {s.id}
                </button>
              ))}
            </div>
          </div>

          <div className="hero-media">
            <img
              src={slide.image}
              alt={`${slide.title} showcase`}
              className={`hero-image ${slide.imageClass}`}
            />
          </div>
        </section>
      </Reveal>

      {/* Benefits / Trust Strip */}
      <section
        id="benefits-strip"
        className="benefits-strip"
        aria-label="Store benefits"
      >
        {BENEFITS.map(({ title, subtitle, Icon }, idx) => (
          <Reveal
            key={title}
            variant="up"
            delay={idx * 70}
            className="benefit-item"
          >
            <div className="benefit-icon">
              <Icon />
            </div>
            <div>
              <h2 className="benefit-title">{title}</h2>
              <p className="benefit-subtitle">{subtitle}</p>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Featured Categories */}
      <section id="featured-categories" className="home-section">
        <Reveal variant="up">
          <div className="section-header">
            <h2 className="section-title">Featured categories</h2>
            <button
              type="button"
              className="section-link"
              onClick={() => scrollToCatalogue(null)}
            >
              <span>View all</span>
              <ArrowRightIcon />
            </button>
          </div>
        </Reveal>

        <div className="featured-categories-grid">
          {itemsLoading
            ? Array.from({ length: 5 }).map((_, idx) => (
                <CategoryTileSkeleton key={idx} />
              ))
            : featuredCategories.map((cat, idx) => (
                <Reveal key={cat.name} variant="up" delay={idx * 65}>
                  <button
                    type="button"
                    className={`category-tile${
                      activeCategory === cat.name ? ' active' : ''
                    }`}
                    onClick={() => scrollToCatalogue(cat.name)}
                  >
                    <div className="category-tile-media">
                      <ProductThumbnail
                        src={cat.image}
                        alt={cat.name}
                        category={cat.name}
                        className="category-tile-img"
                      />
                    </div>
                    <div className="category-tile-body">
                      <h3 className="category-tile-title">{cat.name}</h3>
                      <span className="category-tile-link">
                        View products
                        <ArrowRightIcon width={14} height={14} />
                      </span>
                    </div>
                  </button>
                </Reveal>
              ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section id="new-arrivals" className="home-section">
        <Reveal variant="up">
          <div className="section-header">
            <h2 className="section-title">New arrivals</h2>
            <button
              type="button"
              className="section-link"
              onClick={() => scrollToCatalogue(null)}
            >
              <span>View all</span>
              <ArrowRightIcon />
            </button>
          </div>
        </Reveal>

        <div className="new-arrivals-grid">
          {itemsLoading
            ? Array.from({ length: 5 }).map((_, idx) => (
                <ProductCardSkeleton key={idx} variant="showcase" />
              ))
            : newArrivals.map((product, idx) => (
                <Reveal key={product.id} variant="up" delay={idx * 65}>
                  <ProductCard
                    product={product}
                    badge="NEW"
                    variant="showcase"
                    onViewItem={onViewItem}
                    onAddToCart={onAddToCart}
                  />
                </Reveal>
              ))}
        </div>
      </section>

      {/* Full Catalogue */}
      <section id="catalogue" className="home-section catalogue-section">
        <Reveal variant="up">
          <div className="section-header">
            <div>
              <h2 className="section-title">
                {activeCategory || 'All products'}
              </h2>
              <p className="section-count">
                {filtered.length} product{filtered.length === 1 ? '' : 's'}
                {normalizedQuery ? ` matching "${query.trim()}"` : ''}
              </p>
            </div>
            {(activeCategory || normalizedQuery) && (
              <button
                type="button"
                className="section-link"
                onClick={() => {
                  onCategoryChange(null)
                  onQueryChange('')
                  triggerCatalogueSkeleton()
                }}
              >
                Reset filters
              </button>
            )}
          </div>

          <nav className="category-chips" aria-label="Filter by category">
            <button
              type="button"
              className={`category-chip${!activeCategory ? ' active' : ''}`}
              onClick={() => handleCategorySelect(null)}
            >
              All ({products.length})
            </button>
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`category-chip${
                  activeCategory === category ? ' active' : ''
                }`}
                onClick={() => handleCategorySelect(category)}
              >
                {category}
              </button>
            ))}
          </nav>
        </Reveal>

        {itemsLoading || catalogueLoading ? (
          <div className="product-grid" aria-busy="true" aria-label="Loading products">
            {Array.from({ length: 8 }).map((_, idx) => (
              <ProductCardSkeleton key={idx} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <p className="no-results">
              No products found{normalizedQuery ? ` matching "${query.trim()}"` : ''}.
            </p>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                onCategoryChange(null)
                onQueryChange('')
                triggerCatalogueSkeleton()
              }}
            >
              Show all products
            </button>
          </div>
        ) : (
          <div className="product-grid">
            {filtered.map((product, idx) => (
              <Reveal key={product.id} variant="up" delay={(idx % 4) * 55}>
                <ProductCard
                  product={product}
                  onViewItem={onViewItem}
                  onAddToCart={onAddToCart}
                />
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
