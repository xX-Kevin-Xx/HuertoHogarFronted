import './OrderConfirmation.css';

const OrderConfirmation = ({ order, onBackToHome }) => {
  if (!order) {
    return (
      <div className="order-confirmation">
        <h2>No hay orden para mostrar</h2>
        <button onClick={onBackToHome}>Volver al Inicio</button>
      </div>
    );
  }

  return (
    <div className="order-confirmation">
      <div className="confirmation-header">
        <h1>✅ ¡Pedido Confirmado!</h1>
        <p>Gracias por tu compra en HuertoHogar</p>
      </div>

      <div className="order-details">
        <div className="order-info">
          <h3>📋 Detalles del Pedido</h3>
          <p><strong>N° de Orden:</strong> {order.id}</p>
          <p><strong>Fecha:</strong> {order.date}</p>
          <p><strong>Estado:</strong> <span className={`status ${order.status}`}>{order.status}</span></p>
        </div>

        <div className="customer-info">
          <h3>👤 Información de Entrega</h3>
          <p><strong>Nombre:</strong> {order.customer.name}</p>
          <p><strong>Email:</strong> {order.customer.email}</p>
          <p><strong>Teléfono:</strong> {order.customer.phone || 'No especificado'}</p>
          <p><strong>Dirección:</strong> {order.customer.address || 'No especificada'}</p>
        </div>

        <div className="shipping-info">
          <h3>🚚 Información de Envío</h3>
          <p><strong>Fecha de entrega:</strong> {order.delivery.date}</p>
          <p><strong>Horario:</strong> {order.delivery.timeSlot}</p>
          <p><strong>Dirección:</strong> {order.delivery.address}</p>
          <p><strong>N° de Seguimiento:</strong> {order.delivery.trackingNumber}</p>
          {order.delivery.driver && (
            <>
              <p><strong>Repartidor:</strong> {order.delivery.driver.name}</p>
              <p><strong>Contacto:</strong> {order.delivery.driver.phone}</p>
              <p><strong>Vehículo:</strong> {order.delivery.driver.vehicle}</p>
            </>
          )}
        </div>
      </div>

      <div className="order-items">
        <h3>🛒 Productos</h3>
        {order.items.map(item => (
          <div key={item.id} className="order-item">
            <span className="item-name">{item.name}</span>
            <span className="item-quantity">x{item.quantity}</span>
            <span className="item-price">${(item.price * item.quantity).toLocaleString()} CLP</span>
          </div>
        ))}
      </div>

      <div className="order-total">
        <h3>💰 Total: ${order.total.toLocaleString()} CLP</h3>
      </div>

      <div className="status-timeline">
        <h3>📦 Seguimiento en Tiempo Real</h3>
        <div className="tracking-info">
          <p><strong>N° de Seguimiento:</strong> {order.delivery.trackingNumber}</p>
          <p><strong>Estado actual:</strong> <span className={`status ${order.status}`}>{order.status}</span></p>
        </div>
        <div className="timeline">
          {order.statusHistory.map((step, index) => (
            <div key={index} className={`timeline-step ${index === 0 ? 'current' : ''}`}>
              <div className="timeline-dot">{step.icon}</div>
              <div className="timeline-content">
                <strong>{step.description}</strong>
                <span>{step.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="confirmation-actions">
        <button onClick={onBackToHome} className="continue-shopping-btn">
          Seguir Comprando
        </button>
      </div>
    </div>
  );
};

export default OrderConfirmation;