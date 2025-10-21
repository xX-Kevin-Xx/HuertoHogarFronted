import { useEffect, useState } from "react";
import "./OrderTracking.css";

const OrderTracking = ({ orderData, onBackToHome }) => {
  const [statusIndex, setStatusIndex] = useState(0);

  const orderStages = [
    "Preparando tu pedido 🧺",
    "Listo para envío 🚚",
    "En camino 🛣️",
    "Entregado ✅"
  ];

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
    <div className="order-tracking">
      <h2>📦 Seguimiento del Pedido</h2>

      <div className="order-info">
        <p><strong>Cliente:</strong> {orderData?.user?.name || "Usuario"}</p>
        <p><strong>Fecha de entrega:</strong> {orderData?.deliveryDate}</p>
        <p><strong>Hora:</strong> {orderData?.deliveryTime}</p>
      </div>

      <div className={`status ${statusIndex === orderStages.length - 1 ? 'delivered' : ''}`}>
        {currentStatus}
      </div>

      {statusIndex < orderStages.length - 1 ? (
        <p className="updating">⏳ Actualizando en tiempo real...</p>
      ) : (
        <p className="done">✅ Pedido entregado</p>
      )}

      <button onClick={onBackToHome} className="back-btn">
        Volver al inicio 🏠
      </button>
    </div>
  );
};

export default OrderTracking;
