import { useState } from "react";
import "./ReviewsPage.css";

const ReviewsPage = ({ product, onBackToHome }) => {
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState("");
  const [rating, setRating] = useState(0);

  const handleSubmit = () => {
    if (!newReview || rating === 0) return alert("Por favor, agrega texto y una calificación ⭐");
    
    const newEntry = {
      id: Date.now(),
      text: newReview,
      rating,
      date: new Date().toLocaleString("es-CL")
    };

    setReviews(prev => [...prev, newEntry]);
    setNewReview("");
    setRating(0);
  };

  return (
    <div className="reviews-page">
      <button className="back-btn" onClick={onBackToHome}>⬅ Volver</button>

      <div className="product-header">
        <img src={product.image} alt={product.name} className="review-product-img" />
        <h2>Reseñas de {product.name}</h2>
      </div>

      <div className="review-form">
        <h3>Deja tu reseña</h3>
        <div className="stars">
          {[1, 2, 3, 4, 5].map(star => (
            <span
              key={star}
              className={`star ${star <= rating ? "filled" : ""}`}
              onClick={() => setRating(star)}
            >
              ⭐
            </span>
          ))}
        </div>
        <textarea
          placeholder="Escribe tu opinión sobre este producto..."
          value={newReview}
          onChange={(e) => setNewReview(e.target.value)}
        />
        <button className="submit-review" onClick={handleSubmit}>Enviar Reseña</button>
      </div>

      <div className="review-list">
        <h3>Opiniones de clientes</h3>
        {reviews.length === 0 ? (
          <p>No hay reseñas aún. Sé el primero en opinar 🌱</p>
        ) : (
          reviews.map((r) => (
            <div key={r.id} className="review-card">
              <div className="review-header">
                <strong>{r.rating} ⭐</strong>
                <span className="review-date">{r.date}</span>
              </div>
              <p>{r.text}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ReviewsPage;
