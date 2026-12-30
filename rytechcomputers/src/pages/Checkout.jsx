import { useEffect, useRef, useState } from 'react'
import { ArrowLeftIcon, ShieldCheckIcon } from '../components/Icons.jsx'
import { ProductThumbnail } from '../components/ProductCard.jsx'
import HoldButton from '../components/HoldButton.jsx'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Checkout({ onComplete, onBack, cartItems }) {
  const [step, setStep] = useState('review')
  const [tapHint, setTapHint] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
    phone: '',
  })
  const confirmTimerRef = useRef(0)
  const tapTimerRef = useRef(0)

  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0)
  const formatPrice = (value) => `KSH ${value.toLocaleString()}`

  const isFormValid =
    form.name.trim().length > 0 &&
    EMAIL_RE.test(form.email.trim()) &&
    form.address.trim().length > 0

  useEffect(() => {
    return () => {
      clearTimeout(confirmTimerRef.current)
      clearTimeout(tapTimerRef.current)
    }
  }, [])

  const handleChange = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }))
  }

  const handlePlaceOrder = () => {
    if (cartItems.length === 0 || !isFormValid) return
    setTapHint(false)
    clearTimeout(confirmTimerRef.current)
    confirmTimerRef.current = window.setTimeout(() => {
      setStep('confirm')
    }, 650)
  }

  const handleShortTap = () => {
    setTapHint(true)
    clearTimeout(tapTimerRef.current)
    tapTimerRef.current = window.setTimeout(() => setTapHint(false), 2400)
  }

  if (step === 'confirm') {
    return (
      <main className="subpage-container">
        <section className="checkout-confirmed">
          <div className="confirmed-icon">
            <ShieldCheckIcon width={32} height={32} />
          </div>
          <h1>Order confirmed</h1>
          <p>
            Thank you, <strong>{form.name || 'customer'}</strong>. Your order of{' '}
            <strong>{formatPrice(total)}</strong> has been received.
          </p>
          <p className="confirmed-sub">
            A confirmation will be sent to {form.email || 'your email address'}.
          </p>
          <button type="button" className="btn-primary" onClick={onComplete}>
            Continue shopping
          </button>
        </section>
      </main>
    )
  }

  return (
    <main className="subpage-container">
      <button type="button" className="back-link" onClick={onBack}>
        <ArrowLeftIcon />
        <span>Back to store</span>
      </button>

      <h1 className="checkout-heading">Checkout</h1>

      <div className="checkout-layout">
        <form
          className="checkout-form-card"
          onSubmit={(e) => e.preventDefault()}
          noValidate
        >
          <h2>Delivery details</h2>
          <div className="form-group">
            <label htmlFor="name">Full name</label>
            <input
              id="name"
              required
              placeholder="Jane Doe"
              value={form.name}
              onChange={handleChange('name')}
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                required
                placeholder="jane@example.com"
                value={form.email}
                onChange={handleChange('email')}
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
                type="tel"
                placeholder="+254 700 000 000"
                value={form.phone}
                onChange={handleChange('phone')}
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="address">Delivery address (Nairobi / Kenya)</label>
            <input
              id="address"
              required
              placeholder="Street, building, estate or town"
              value={form.address}
              onChange={handleChange('address')}
            />
          </div>

          <div className="checkout-hold-wrap">
            <HoldButton
              className="checkout-hold-btn"
              doneLabel="Order placed"
              doneIcon={<ShieldCheckIcon width={18} height={18} />}
              backgroundColor="#111111"
              fillColor="#16a34a"
              textColor="#ffffff"
              fillTextColor="#ffffff"
              size="lg"
              radius={10}
              fillDirection="right"
              holdTime={2000}
              releaseTime={200}
              pressScale={0.97}
              wave
              waveAmplitude={6}
              glow
              resetAfter={0}
              disabled={cartItems.length === 0 || !isFormValid}
              onHold={handlePlaceOrder}
              onTap={handleShortTap}
            >
              Hold to place order &middot; {formatPrice(total)}
            </HoldButton>
            <p className={`checkout-hold-hint${tapHint ? ' emphasize' : ''}`} role="status">
              {cartItems.length === 0
                ? 'Add items to your bag to place an order.'
                : !isFormValid
                  ? 'Fill in your name, a valid email, and delivery address to confirm.'
                  : tapHint
                    ? 'Keep holding for 2 seconds to confirm your order.'
                    : 'Press and hold for 2 seconds to confirm your order.'}
            </p>
          </div>
        </form>

        <aside className="checkout-summary-card">
          <h2>Order summary</h2>
          {cartItems.length === 0 ? (
            <p className="checkout-empty">Your bag is empty.</p>
          ) : (
            <ul className="checkout-items">
              {cartItems.map((item) => (
                <li key={item.id} className="checkout-item">
                  <div className="checkout-item-media">
                    <ProductThumbnail
                      src={item.image}
                      alt={item.name}
                      category={item.category}
                      className="checkout-item-img"
                    />
                  </div>
                  <div className="checkout-item-info">
                    <p className="checkout-item-name">{item.name}</p>
                    <p className="checkout-item-meta">Qty {item.qty}</p>
                  </div>
                  <span className="checkout-item-price">
                    {formatPrice(item.price * item.qty)}
                  </span>
                </li>
              ))}
            </ul>
          )}

          <div className="checkout-total-row">
            <span>Total ({cartItems[0]?.currency || 'KSH'})</span>
            <span>{formatPrice(total)}</span>
          </div>
        </aside>
      </div>
    </main>
  )
}
