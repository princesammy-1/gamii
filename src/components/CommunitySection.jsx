import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import LoginModal from "./LoginModal";

const stats = [
  { number: "2.4M", label: "ACTIVE_PLAYERS" },
  { number: "89K", label: "DISCORD_MEMBERS" },
  { number: "14.7K", label: "TWITCH_STREAMERS" },
  { number: "4.9/5", label: "USER_RATING" },
];

const PlatformReviewForm = ({ onSubmitted }) => {
  const { user } = useAuth();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [hover, setHover] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  if (!user) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating === 0) return;
    onSubmitted(rating, comment);
    setRating(0);
    setComment("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return submitted ? (
    <p className="review-success">// REVIEW_SUBMITTED // THANK_YOU</p>
  ) : (
    <form className="platform-review-form" onSubmit={handleSubmit}>
      <div className="rating-stars">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            className={`star ${(hover || rating) >= star ? "active" : ""}`}
            onClick={() => setRating(star)}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(0)}
          >
            ★
          </button>
        ))}
        <span className="rating-label">{rating ? `${rating}/5` : "RATE"}</span>
      </div>
      <textarea
        className="auth-input review-textarea"
        placeholder="SHARE_YOUR_THOUGHTS..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />
      <button className="auth-submit" type="submit" disabled={rating === 0}>
        // SUBMIT_REVIEW
      </button>
    </form>
  );
};

const CommunitySection = () => {
  const { user, addPlatformReview, getPlatformReviews } = useAuth();
  const [showLogin, setShowLogin] = useState(false);

  const reviews = getPlatformReviews();
  const avg = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : null;

  const handleReview = (rating, comment) => {
    addPlatformReview(rating, comment);
  };

  return (
    <section id="community" className="section">
      <h2 className="section-title">// COMMUNITY_NEXUS</h2>
      <div className="community-grid">
        {stats.map((s) => (
          <div key={s.label} className="stat-card">
            <div className="stat-number">{s.number}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
      <div className="community-cta">
        <p>Join thousands of players already hacking the system.</p>
        <button className="cyber-btn" onClick={() => setShowLogin(true)}><span>JOIN THE NETWORK</span></button>
      </div>

      <div className="platform-reviews">
        <h3>// PLATFORM_REVIEWS</h3>

        {avg && (
          <div className="avg-rating">
            <span className="big">{avg}</span> / 5 ({reviews.length} reviews)
          </div>
        )}

        {user ? (
          <PlatformReviewForm onSubmitted={handleReview} />
        ) : (
          <p className="platform-review-empty">
            <button className="link" onClick={() => setShowLogin(true)}>SIGN_IN</button> to leave a platform review
          </p>
        )}

        <div className="platform-reviews-list">
          {reviews.length === 0 ? (
            <p className="platform-review-empty">// NO_REVIEWS_YET</p>
          ) : (
            reviews.slice(0, 10).map((r, i) => (
              <div key={i} className="platform-review-card">
                <div className="platform-review-header">
                  <span className="platform-review-user">{r.userName}</span>
                  <span className="platform-review-date">
                    {new Date(r.date).toLocaleDateString()} {new Date(r.date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
                <div className="rating-stars" style={{ marginBottom: "0.3rem" }}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <span key={s} className={`star ${s <= r.rating ? "active" : ""}`} style={{ cursor: "default" }}>★</span>
                  ))}
                </div>
                {r.comment && <p className="platform-review-comment">{r.comment}</p>}
              </div>
            ))
          )}
        </div>
      </div>

      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
    </section>
  );
};

export default CommunitySection;
