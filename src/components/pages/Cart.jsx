import React from "react"
import './Cart.css';

const Cart = ({
  cart,
  onUpdateQuantity,
  onRemoveFromCart,
  onClearCart,
  onCloseCart,
  onCheckout,
  selectedDeliveryDate,
}) => {

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  if (cart.length === 0) {
    return (
      <div className="cart-overlay">
        <div className="cart-modal">
          <div className="cart-header">
            <h2>🛒 Tu Carrito</h2>
            <button className="close-cart" onClick={onCloseCart}>×</button>
          </div>
          <div className="empty-cart">
            <p>Tu carrito está vacío</p>
            <span>Agrega algunos productos deliciosos 🌱</span>
          </div>
        </div>
      </div>
    );
  }

  const formatDeliveryInfo = () => {
    if (!selectedDeliveryDate) return "No seleccionada";
    return `${selectedDeliveryDate.date} (${selectedDeliveryDate.timeSlot})`;
  };


  return (
    <div className="cart-overlay">
      <div className="cart-modal">
        <div className="cart-header">
          <h2>🛒 Tu Carrito ({cart.length} productos)</h2>
          <button className="close-cart" onClick={onCloseCart}>×</button>
        </div>

        <div className="cart-items">
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <div className="item-image">
                <div
                  className="cart-item-img"
                  style={{ backgroundImage: `url(${item.image})` }}
                ></div>
              </div>

              <div className="item-details">
                <h4>{item.name}</h4>
                <p className="item-price">${item.price.toLocaleString()} CLP/{item.unit}</p>
              </div>

              <div className="item-controls">
                <div className="quantity-controls">
                  <button
                    onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                    className="quantity-btn"
                  >
                    -
                  </button>
                  <span className="quantity">{item.quantity}</span>
                  <button
                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                    className="quantity-btn"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={() => onRemoveFromCart(item.id)}
                  className="remove-btn"
                >
                  🗑️
                </button>
              </div>

              <div className="item-total">
                ${(item.price * item.quantity).toLocaleString()} CLP
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <div className="summary-row">
            <span>Subtotal:</span>
            <span>${calculateTotal().toLocaleString()} CLP</span>
          </div>
          <div className="summary-row">
            <span>Envío:</span>
            <span>Gratis</span>
          </div>
          <div className="summary-row total">
            <span>Total:</span>
            <span>${calculateTotal().toLocaleString()} CLP</span>
          </div>

          <div className="cart-actions">
            <button className="clear-cart-btn" onClick={onClearCart}>
              Vaciar Carrito
            </button>
            <button
              className="checkout-btn"
              onClick={onCheckout}
            >
              {selectedDeliveryDate ? "Confirmar Pedido" : "Seleccionar Fecha de Entrega"}
            </button>
          </div>

          <div className="summary-row">
            <span>Entrega:</span>
            <span>{formatDeliveryInfo()}</span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Cart;