import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const ReviewModal = ({ game, onClose }) => {
  const { addReview, getUserRating } = useAuth();
  const existing = getUserRating(game.id);
  const [rating, setRating] = useState(existing?.rating ?? 5);
  const [comment, setComment] = useState(existing?.comment ?? "");

  const handleSubmit = (e) => {
    e.preventDefault();
    addReview(game.id, rating, comment);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>X</button>
        <h2 className="modal-title">// REVIEW: {game.title?.toUpperCase()}</h2>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="rating-stars">
            {[1, 2, 3, 4, 5].map((n) => (
              <button type="button" key={n} className={`star ${n <= rating ? "active" : ""}`} onClick={() => setRating(n)}>
                [{n <= rating ? "*" : " "}]
              </button>
            ))}
            <span className="rating-label">RATING: {rating}/5</span>
          </div>

          <textarea className="auth-input review-textarea" placeholder="WRITE_YOUR_REVIEW..." value={comment} onChange={(e) => setComment(e.target.value)} rows={4} />

          <button className="auth-submit" type="submit">
            {existing ? "// UPDATE_REVIEW" : "// SUBMIT_REVIEW"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ReviewModal;
