import { CloseIcon } from './Icons.jsx'
import { ProductThumbnail } from './ProductCard.jsx'

export default function CartModal({ isOpen, onClose, items, onRemove, onCheckout }) {
  const formatPrice = (value) => `KSH ${value.toLocaleString()}`
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0)

  if (!isOpen) return null

  return (
    <div className="cart-modal-backdrop" onClick={onClose}>
      <div
        className="cart-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Bag"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cart-modal-header">
          <div>
            <h2 className="cart-modal-title">Shopping Bag</h2>
            <p className="cart-modal-subtitle">
              {items.reduce((sum, item) => sum + item.qty, 0)} item(s)
            </p>
          </div>
          <button
            type="button"
            className="cart-modal-close"
            onClick={onClose}
            aria-label="Close shopping bag"
          >
            <CloseIcon width={18} height={18} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart-modal-empty">
            <p>Your bag is currently empty.</p>
            <button type="button" className="btn-secondary" onClick={onClose}>
              Browse products
            </button>
          </div>
        ) : (
          <ul className="cart-modal-list">
            {items.map((item) => (
              <li key={item.id} className="cart-modal-item">
                <div className="cart-modal-item-media">
                  <ProductThumbnail
                    src={item.image}
                    alt={item.name}
                    category={item.category}
                    className="cart-modal-item-image"
                  />
                </div>
                <div className="cart-modal-item-info">
                  <div className="cart-modal-item-top">
                    <div>
                      <p className="cart-modal-item-brand">{item.brand}</p>
                      <h4 className="cart-modal-item-name">{item.name}</h4>
                    </div>
                    <button
                      type="button"
                      className="cart-modal-remove"
                      onClick={() => onRemove(item.id, -item.qty)}
                      aria-label={`Remove ${item.name} from bag`}
                    >
                      Remove
                    </button>
                  </div>
                  <div className="cart-modal-item-bottom">
                    <div className="cart-modal-item-qty">
                      <button
                        type="button"
                        className="cart-modal-qty-btn"
                        onClick={() => onRemove(item.id, -1)}
                        aria-label={`Decrease ${item.name} quantity`}
                      >
                        &minus;
                      </button>
                      <span className="cart-modal-qty">{item.qty}</span>
                      <button
                        type="button"
                        className="cart-modal-qty-btn"
                        onClick={() => onRemove(item.id, 1)}
                        aria-label={`Increase ${item.name} quantity`}
                      >
                        +
                      </button>
                    </div>
                    <span className="cart-modal-item-price">
                      {formatPrice(item.price * item.qty)}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="cart-modal-footer">
          <div className="cart-modal-total-row">
            <span>Subtotal</span>
            <span className="cart-modal-total">{formatPrice(total)}</span>
          </div>
          <div className="cart-modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Continue shopping
            </button>
            <button
              type="button"
              className="btn-primary"
              onClick={onCheckout}
              disabled={items.length === 0}
            >
              Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
