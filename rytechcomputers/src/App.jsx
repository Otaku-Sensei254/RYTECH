import { useCallback, useState } from 'react'
import './App.css'
import BrandLogo from './components/BrandLogo.jsx'
import PageLoader from './components/PageLoader.jsx'
import { ScrollProgressBar } from './components/Reveal.jsx'
import SearchBar from './components/SearchBar.jsx'
import MobileSearchOverlay from './components/MobileSearchOverlay.jsx'
import CartModal from './components/CartModal.jsx'
import { FaInstagram } from 'react-icons/fa6'
import { BagIcon, UserIcon, MenuIcon, CloseIcon } from './components/Icons.jsx'
import Home from './pages/Home.jsx'
import ViewItem from './pages/ViewItem.jsx'
import Checkout from './pages/Checkout.jsx'
import { products } from './data/catalogue.js'

const NAV_ITEMS = [
  { id: 'store', label: 'Store' },
  { id: 'categories', label: 'Categories' },
  { id: 'new-arrivals', label: 'New Arrivals' },
  { id: 'deals', label: 'Deals' },
  { id: 'support', label: 'Support' },
]

function App() {
  const [appReady, setAppReady] = useState(false)
  const [page, setPage] = useState('home')
  const [activeNav, setActiveNav] = useState('store')
  const [viewProductId, setViewProductId] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState(null)
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [accountNotice, setAccountNotice] = useState(false)

  const handleLoaderDone = useCallback(() => {
    setAppReady(true)
  }, [])

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          image: product.image,
          sku: product.sku,
          brand: product.brandName,
          category: product.categoryName,
          price: product.price,
          currency: product.currency || 'KSH',
          qty: 1,
        },
      ]
    })
    setCartOpen(true)
  }

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id !== id) return item
          const newQty = item.qty + delta
          return newQty <= 0 ? null : { ...item, qty: newQty }
        })
        .filter(Boolean)
    )
  }

  const goHome = (sectionId = null) => {
    setPage('home')
    setViewProductId(null)
    setMobileMenuOpen(false)
    if (sectionId) {
      requestAnimationFrame(() => {
        const el = document.getElementById(sectionId)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleNavClick = (id) => {
    setActiveNav(id)
    if (id === 'store') {
      setActiveCategory(null)
      setSearchQuery('')
      goHome()
      return
    }
    if (id === 'categories') {
      goHome('featured-categories')
      return
    }
    if (id === 'new-arrivals') {
      goHome('new-arrivals')
      return
    }
    if (id === 'deals') {
      setActiveCategory('Laptops')
      goHome('catalogue')
      return
    }
    if (id === 'support') {
      goHome('benefits-strip')
    }
  }

  const handleSearch = (value) => {
    setSearchQuery(value)
  }

  const handleSelectProduct = (id) => {
    setMobileMenuOpen(false)
    setPage('view')
    setViewProductId(id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSearchSubmit = (value) => {
    setSearchQuery(value)
    goHome('catalogue')
  }

  const handleCheckout = () => {
    setPage('checkout')
    setCartOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCheckoutComplete = () => {
    setCart([])
    setActiveNav('store')
    goHome()
  }

  const renderPage = () => {
    if (page === 'view' && viewProductId) {
      return (
        <ViewItem
          key={viewProductId}
          productId={viewProductId}
          onBack={() => goHome()}
          onAddToCart={addToCart}
          onViewItem={(id) => {
            setViewProductId(id)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        />
      )
    }

    if (page === 'checkout') {
      return (
        <Checkout
          cartItems={cart}
          onBack={() => goHome()}
          onComplete={handleCheckoutComplete}
        />
      )
    }

    return (
      <Home
        query={searchQuery}
        onQueryChange={setSearchQuery}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        isAppReady={appReady}
        onViewItem={(id) => {
          setPage('view')
          setViewProductId(id)
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }}
        onAddToCart={addToCart}
      />
    )
  }

  return (
    <div className="app-shell">
      {!appReady && <PageLoader onDone={handleLoaderDone} />}

      <header className="site-header">
        <div className="site-header-inner">
          <div className="header-left">
            <button
              type="button"
              className="site-brand"
              aria-label="RYTECH Home"
              onClick={() => handleNavClick('store')}
            >
              <BrandLogo size={38} showText />
            </button>

            <nav className="primary-nav" aria-label="Primary navigation">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-link${
                    page === 'home' && activeNav === item.id ? ' active' : ''
                  }`}
                  onClick={() => handleNavClick(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="header-right">
            <div className="header-search-wrap">
              <SearchBar
                value={searchQuery}
                products={products}
                onSearch={handleSearch}
                onSubmit={handleSearchSubmit}
                onSelectProduct={handleSelectProduct}
                placeholder="Search products..."
              />
            </div>

            <button
              type="button"
              className="header-action header-account"
              onClick={() => {
                setAccountNotice(true)
                window.setTimeout(() => setAccountNotice(false), 2600)
              }}
            >
              <UserIcon width={19} height={19} />
              <span>Account</span>
            </button>

            <button
              type="button"
              className="header-cart-btn"
              aria-label={`Shopping bag with ${cartCount} items`}
              aria-haspopup="dialog"
              aria-expanded={cartOpen}
              onClick={() => setCartOpen(true)}
            >
              <BagIcon width={20} height={20} />
              <span className="cart-count">{cartCount}</span>
            </button>

            <button
              type="button"
              className="mobile-menu-toggle"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? (
                <CloseIcon width={20} height={20} />
              ) : (
                <MenuIcon width={20} height={20} />
              )}
            </button>
          </div>
        </div>

        <ScrollProgressBar />

        {mobileMenuOpen && (
          <div className="mobile-nav-drawer">
            <SearchBar
              value={searchQuery}
              products={products}
              onSearch={handleSearch}
              onSubmit={handleSearchSubmit}
              onSelectProduct={handleSelectProduct}
              placeholder="Search products..."
            />
            <nav className="mobile-nav-links" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`mobile-nav-link${
                    page === 'home' && activeNav === item.id ? ' active' : ''
                  }`}
                  onClick={() => handleNavClick(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        )}
      </header>

      {accountNotice && (
        <div className="toast-notice" role="status">
          Account sign-in is coming soon. You can browse and place orders as a guest.
        </div>
      )}

      <div className="app-content">{renderPage()}</div>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <div className="footer-brand-col">
            <BrandLogo size={28} showText className="footer-brand-logo" />
            <p className="footer-copy">
              Modern laptops, smartphones, displays, and accessories delivered across Kenya with official warranty.
            </p>
          </div>
          <div className="footer-links">
            <button type="button" onClick={() => handleNavClick('store')}>Store</button>
            <button type="button" onClick={() => handleNavClick('categories')}>Categories</button>
            <button type="button" onClick={() => handleNavClick('new-arrivals')}>New Arrivals</button>
            <button type="button" onClick={() => handleNavClick('support')}>Support</button>
          </div>
          <div className="footer-right">
            <a
              href="https://www.instagram.com/rytech_computer/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              aria-label="Follow RYTECH Computers on Instagram"
              title="Instagram (@rytech_computer)"
            >
              <FaInstagram size={18} aria-hidden="true" />
            </a>
            <p className="footer-meta">&copy; {new Date().getFullYear()} RYTECH Computers</p>
          </div>
        </div>
      </footer>

      <CartModal
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onRemove={updateQty}
        onCheckout={handleCheckout}
      />

      <MobileSearchOverlay
        value={searchQuery}
        products={products}
        onSearch={handleSearch}
        onSubmit={handleSearchSubmit}
        onSelectProduct={handleSelectProduct}
        hidden={cartOpen || mobileMenuOpen || !appReady}
      />

      {!cartOpen && appReady && (
        <a
          href="https://www.instagram.com/rytech_computer/"
          target="_blank"
          rel="noopener noreferrer"
          className="instagram-fab"
          aria-label="Visit @rytech_computer on Instagram"
          title="Instagram (@rytech_computer)"
        >
          <FaInstagram size={24} aria-hidden="true" />
        </a>
      )}
    </div>
  )
}

export default App
