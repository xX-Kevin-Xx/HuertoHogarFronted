import './OrderReceipt.css';

const OrderReceipt = ({ orderData, onTrackOrder, onBackToHome }) => {
  return (
    <div className="order-receipt">
      <h2>🧾 Boleta Digital</h2>

      <div className="receipt-details">
        <p><strong>Cliente:</strong> {orderData?.user?.name || "Usuario"}</p>
        <p><strong>Fecha de entrega:</strong> {orderData?.deliveryDate || "No seleccionada"}</p>
        <p><strong>Hora:</strong> {orderData?.deliveryTime || "No seleccionada"}</p>
        <p><strong>Total:</strong> ${orderData?.total?.toLocaleString() || 0} CLP</p>
      </div>

      <div className="receipt-actions">
        <button className="track-btn" onClick={onTrackOrder}>
          🚚 Ver seguimiento del pedido
        </button>
        <button className="home-btn" onClick={onBackToHome}>
          🏠 Volver al inicio
        </button>
      </div>
    </div>
  );
};

export default OrderReceipt;
