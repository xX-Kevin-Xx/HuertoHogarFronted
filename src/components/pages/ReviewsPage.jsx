import { useState } from "react";
import "./ReviewsPage.css";

const ReviewsPage = ({ product, user, onBackToHome, onLoginRedirect }) => {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      name: "María López",
      rating: 5,
      comment: "Excelente calidad, muy frescas las frutas 🍎",
      date: "20/10/2025",
    },
    {
      id: 2,
      name: "Pedro García",
      rating: 4,
      comment: "Muy buenas, aunque un poco caras.",
      date: "19/10/2025",
    },
  ]);

  const [newReview, setNewReview] = useState("");
  const [rating, setRating] = useState(0);

  const handleSubmit = () => {
    if (!user) {
      alert("Debes iniciar sesión para dejar una reseña.");
      onLoginRedirect();
      return;
    }

    if (!newReview || rating === 0) {
      alert("Por favor, agrega texto y una calificación ⭐");
      return;
    }

    const newEntry = {
      id: Date.now(),
      name: user.name || "Usuario",
      rating,
      comment: newReview,
      date: new Date().toLocaleDateString("es-CL"),
    };

    setReviews((prev) => [newEntry, ...prev]);
    setNewReview("");
    setRating(0);
  };

  return (
    <div className="reviews-page">
      <button className="back-btn" onClick={onBackToHome}>
        ⬅ Volver
      </button>

      <div className="product-header">
        <img
          src={product.image}
          alt={product.name}
          className="review-product-img"
        />
        <h2>Reseñas de {product.name}</h2>
      </div>

      <div className="review-form">
        <h3>Deja tu reseña</h3>

        {!user ? (
          <div className="login-warning">
            <p>Debes iniciar sesión para dejar una reseña.</p>
            <button className="login-btn" onClick={onLoginRedirect}>
              Iniciar Sesión
            </button>
          </div>
        ) : (
          <>
            <div className="stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={`star ${star <= rating ? "filled" : ""}`}
                  onClick={() => setRating(star)}
                >
                  ★
                </span>
              ))}
            </div>
            <textarea
              placeholder="Escribe tu opinión sobre este producto..."
              value={newReview}
              onChange={(e) => setNewReview(e.target.value)}
            />
            <button className="submit-review" onClick={handleSubmit}>
              Enviar Reseña
            </button>
          </>
        )}
      </div>

      <div className="reviews-list">
        <h3>📢 Opiniones recientes</h3>
        {reviews.length === 0 ? (
          <p className="no-reviews">
            Aún no hay reseñas. Sé el primero en opinar 💬
          </p>
        ) : (
          reviews.map((r) => (
            <div key={r.id} className="review-card">
              <div className="review-header">
                <strong>{r.name}</strong>
                <div className="stars-display">
                  {"★".repeat(r.rating)}
                  {"☆".repeat(5 - r.rating)}
                </div>
                <span className="review-date">{r.date}</span>
              </div>
              <p className="review-text">{r.comment}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ReviewsPage;
