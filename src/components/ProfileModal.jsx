import { useState, useEffect, useMemo } from "react";
import { useAuth } from "../context/AuthContext";

const PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='180'%3E%3Crect fill='%231a1a2a' width='320' height='180'/%3E%3Ctext x='50%25' y='50%25' fill='%23888899' font-size='14' text-anchor='middle' dy='.3em' font-family='monospace'%3EPIXEL_STREAM_OFFLINE%3C/text%3E%3C/svg%3E";

const ProfileModal = ({ onClose }) => {
  const { user, logout, getUserLibrary, getUserFavorites, getUserReviews } = useAuth();
  const [tab, setTab] = useState("library");
  const [gamesData, setGamesData] = useState({});
  const [dataLoaded, setDataLoaded] = useState(false);

  const favoriteIds = getUserFavorites();
  const libraryIds = getUserLibrary();
  const userReviews = getUserReviews();
  const ids = useMemo(() => [...new Set([...libraryIds, ...favoriteIds])], [libraryIds, favoriteIds]);

  useEffect(() => {
    if (ids.length === 0) return;

    let cancelled = false;

    Promise.all(
      ids.map((id) =>
        fetch(`https://www.freetogame.com/api/game?id=${id}`)
          .then((r) => r.json())
          .catch(() => null)
      )
    ).then((results) => {
      if (cancelled) return;
      const map = {};
      results.forEach((game) => {
        if (game && game.id) map[game.id] = game;
      });
      setGamesData(map);
      setDataLoaded(true);
    });

    return () => { cancelled = true; };
  }, [ids]);

  const renderGameCard = (id) => {
    const game = gamesData[id];
    if (!game) return null;
    return (
      <div key={id} className="profile-game-card">
        <img src={game.thumbnail || PLACEHOLDER} alt={game.title} className="profile-game-thumb" />
        <div className="profile-game-info">
          <h4>{game.title}</h4>
          <span className="platform-tag">{game.platform || "PC"}</span>
        </div>
      </div>
    );
  };

  const handleLogout = () => {
    logout();
    onClose();
  };

  const loading = !dataLoaded && ids.length > 0;
  const ready = dataLoaded || ids.length === 0;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content modal-lg" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>X</button>

        <div className="profile-header">
          <div className="profile-avatar">{user.name?.[0]?.toUpperCase() || "U"}</div>
          <div>
            <h2 className="modal-title" style={{ margin: 0 }}>{user.name?.toUpperCase()}</h2>
            <p className="profile-email">{user.email}</p>
            <p className="profile-joined">JOINED: {new Date(user.joinedAt).toLocaleDateString()}</p>
          </div>
        </div>

        <div className="auth-tabs">
          <button className={`auth-tab ${tab === "library" ? "active" : ""}`} onClick={() => setTab("library")}>LIBRARY ({libraryIds.length})</button>
          <button className={`auth-tab ${tab === "favorites" ? "active" : ""}`} onClick={() => setTab("favorites")}>FAVORITES ({favoriteIds.length})</button>
          <button className={`auth-tab ${tab === "reviews" ? "active" : ""}`} onClick={() => setTab("reviews")}>REVIEWS ({userReviews.length})</button>
        </div>

        <div className="profile-body">
          {loading && <div className="loading-terminal">&gt; LOADING_PROFILE_DATA...</div>}

          {ready && tab === "library" && (
            libraryIds.length === 0
              ? <p className="profile-empty">// NO_GAMES_IN_LIBRARY</p>
              : <div className="profile-game-list">{libraryIds.map(renderGameCard)}</div>
          )}

          {ready && tab === "favorites" && (
            favoriteIds.length === 0
              ? <p className="profile-empty">// NO_FAVORITE_GAMES</p>
              : <div className="profile-game-list">{favoriteIds.map(renderGameCard)}</div>
          )}

          {ready && tab === "reviews" && (
            userReviews.length === 0
              ? <p className="profile-empty">// NO_REVIEWS_YET</p>
              : <div className="profile-game-list">
                  {userReviews.map((r) => {
                    const game = gamesData[r.gameId];
                    return (
                      <div key={r.date} className="profile-review-card">
                        <div className="profile-review-header">
                          <span className="profile-review-game">{game?.title || r.gameId}</span>
                          <span className="rating-badge">RATING: {r.rating}/5</span>
                        </div>
                        {r.comment && <p className="profile-review-comment">{r.comment}</p>}
                        <span className="profile-review-date">{new Date(r.date).toLocaleDateString()}</span>
                      </div>
                    );
                  })}
                </div>
          )}
        </div>

        <button className="auth-submit logout-btn" onClick={handleLogout}>
          // DISCONNECT
        </button>
      </div>
    </div>
  );
};

export default ProfileModal;
