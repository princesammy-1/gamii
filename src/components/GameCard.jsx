import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import ReviewModal from "./ReviewModal";
import LoginModal from "./LoginModal";

const PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='180'%3E%3Crect fill='%231a1a2a' width='320' height='180'/%3E%3Ctext x='50%25' y='50%25' fill='%23888899' font-size='14' text-anchor='middle' dy='.3em' font-family='monospace'%3EPIXEL_STREAM_OFFLINE%3C/text%3E%3C/svg%3E";

const GameCard = ({ game }) => {
  const { user, isInLibrary, isFavorite, addToLibrary, removeFromLibrary, addToFavorites, removeFromFavorites, getReviews } = useAuth();
  const [showReview, setShowReview] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const inLibrary = isInLibrary(game.id);
  const fav = isFavorite(game.id);
  const reviews = getReviews(game.id);
  const avgRating = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : null;

  const handleImageError = (e) => {
    e.target.src = PLACEHOLDER;
  };

  const requireAuth = (action) => {
    if (!user) setShowLogin(true);
    else action();
  };

  return (
    <>
      <div className="game-card">
        <img
          src={game.thumbnail}
          alt={game.title}
          className="card-image"
          loading="lazy"
          onError={handleImageError}
        />
        <div className="card-body">
          <h3>{game.title}</h3>
          <p>{game.short_description}</p>
          <div className="card-footer-row">
            <span className="platform-tag">{game.platform}</span>
            {avgRating && <span className="rating-badge">★ {avgRating}</span>}
          </div>

          <div className="card-actions">
            <button
              className={`card-btn ${fav ? "active-fav" : ""}`}
              title={fav ? "Remove from favorites" : "Add to favorites"}
              onClick={() => requireAuth(() => fav ? removeFromFavorites(game.id) : addToFavorites(game.id))}
            >
              {fav ? "[★_FAVED]" : "[☆_FAVE]"}
            </button>
            <button
              className={`card-btn ${inLibrary ? "active-lib" : ""}`}
              title={inLibrary ? "Remove from library" : "Add to library"}
              onClick={() => requireAuth(() => inLibrary ? removeFromLibrary(game.id) : addToLibrary(game.id))}
            >
              {inLibrary ? "[✓_OWNED]" : "[+_ADD]"}
            </button>
            <button
              className="card-btn"
              title="Write a review"
              onClick={() => requireAuth(() => setShowReview(true))}
            >
              "[★_REVIEW]"
            </button>
          </div>
        </div>
      </div>

      {showReview && <ReviewModal game={game} onClose={() => setShowReview(false)} />}
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
    </>
  );
};

export default GameCard;
