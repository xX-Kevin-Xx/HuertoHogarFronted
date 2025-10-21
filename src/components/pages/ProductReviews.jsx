import { useState } from "react";
import "./ProductReviews.css";

const ProductReviews = ({ product, onBack }) => {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      name: "María López",
      rating: 5,
      comment: "Excelente calidad, muy frescas las frutas 🍎",
      date: "2025-10-20",
    },
    {
      id: 2,
      name: "Pedro García",
      rating: 4,
      comment: "Muy buenas, aunque un poco caras",
      date: "2025-10-19",
    },
  ]);

  const [newReview, setNewReview] = useState({
    name: "",
    rating: 0,
    comment: "",
  });

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!newReview.name || !newReview.comment || newReview.rating === 0) {
      alert("Por favor completa todos los campos antes de enviar tu reseña.");
      return;
    }

    const review = {
      ...newReview,
      id: Date.now(),
      date: new Date().toLocaleDateString("es-CL"),
    };

    setReviews((prev) => [review, ...prev]);
    setNewReview({ name: "", rating: 0, comment: "" });
  };

  return (
    <div className="reviews-container">
      <button className="back-btn" onClick={onBack}>← Volver</button>
      <h2>Reseñas de {product?.name}</h2>

      <div className="review-form">
        <h3>Deja tu reseña</h3>
        <form onSubmit={handleAddReview}>
          <input
            type="text"
            placeholder="Tu nombre"
            value={newReview.name}
            onChange={(e) =>
              setNewReview((prev) => ({ ...prev, name: e.target.value }))
            }
          />

          <div className="rating-input">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                onClick={() =>
                  setNewReview((prev) => ({ ...prev, rating: star }))
                }
                className={star <= newReview.rating ? "filled" : ""}
              >
                ⭐
              </span>
            ))}
          </div>

          <textarea
            placeholder="Escribe tu comentario..."
            value={newReview.comment}
            onChange={(e) =>
              setNewReview((prev) => ({ ...prev, comment: e.target.value }))
            }
          ></textarea>

          <button type="submit" className="submit-btn">
            Enviar Reseña
          </button>
        </form>
      </div>

      <div className="reviews-list">
        <h3>Opiniones de clientes</h3>
        {reviews.length === 0 ? (
          <p>Aún no hay reseñas para este producto.</p>
        ) : (
          reviews.map((r) => (
            <div key={r.id} className="review-item">
              <div className="review-header">
                <strong>{r.name}</strong>
                <span className="rating">
                  {"⭐".repeat(r.rating)}{" "}
                  <span className="date">{r.date}</span>
                </span>
              </div>
              <p>{r.comment}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ProductReviews;
