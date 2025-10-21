import { useEffect, useState } from 'react';
import './OrderConfirmation.css';

const OrderConfirmation = ({ orderData }) => {
  const [statusIndex, setStatusIndex] = useState(0);

  const orderStages = [
    "Preparando tu pedido 🧺",
    "Listo para envío 🚚",
    "En camino 🛣️",
    "Entregado ✅"
  ];

  // Actualiza el estado del pedido cada 5 segundos
  useEffect(() => {
    if (statusIndex < orderStages.length - 1) {
      const timer = setTimeout(() => {
        setStatusIndex(prev => prev + 1);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [statusIndex]);

  const currentStatus = orderStages[statusIndex];

  return (
    <div className="order-confirmation">
      <h2>🎉 ¡Gracias por tu compra!</h2>

      <div className="order-details">
        <p><strong>Cliente:</strong> {orderData?.user?.name || "Usuario"}</p>
        <p><strong>Fecha de entrega:</strong> {orderData?.deliveryDate || "No seleccionada"}</p>
        <p><strong>Hora:</strong> {orderData?.deliveryTime || "No seleccionada"}</p>
        <p><strong>Total:</strong> ${orderData?.total?.toLocaleString() || 0} CLP</p>
      </div>

      <div className="order-tracking">
        <h3>📦 Estado del pedido</h3>
        <div className={`status ${statusIndex === orderStages.length - 1 ? 'delivered' : ''}`}>
          {currentStatus}
        </div>
        {statusIndex < orderStages.length - 1 && (
          <p className="updating">⏳ Actualizando en tiempo real...</p>
        )}
      </div>
    </div>
  );
};

export default OrderConfirmation;
