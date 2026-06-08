import { useState, useEffect, useRef } from "react";

const PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='180'%3E%3Crect fill='%231a1a2a' width='320' height='180'/%3E%3Ctext x='50%25' y='50%25' fill='%23888899' font-size='14' text-anchor='middle' dy='.3em' font-family='monospace'%3EPIXEL_STREAM_OFFLINE%3C/text%3E%3C/svg%3E";

const CATEGORIES = ["shooter", "mmorpg", "strategy", "racing", "moba", "sports"];

const GameGrid = () => {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const [categoryIndex, setCategoryIndex] = useState(0);
  const controllerRef = useRef(null);

  useEffect(() => {
    controllerRef.current = new AbortController();

    fetch(`https://www.freetogame.com/api/games?category=${CATEGORIES[0]}`, {
      signal: controllerRef.current.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`Status ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setGames(data.slice(0, 6));
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => controllerRef.current?.abort();
  }, []);

  const handleLoadMore = () => {
    const nextIndex = categoryIndex + 1;
    if (nextIndex >= CATEGORIES.length) return;

    setLoadingMore(true);

    const controller = new AbortController();
    controllerRef.current = controller;

    fetch(`https://www.freetogame.com/api/games?category=${CATEGORIES[nextIndex]}`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`Status ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setGames((prev) => [...prev, ...data.slice(0, 6)]);
        setCategoryIndex(nextIndex);
        setLoadingMore(false);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError(err.message);
          setLoadingMore(false);
        }
      });
  };

  const handleImageError = (e) => {
    e.target.src = PLACEHOLDER;
  };

  if (loading) {
    return (
      <section id="games" className="matrix-section">
        <h2 className="section-title">// LIVE_STUDIO_DATABASE_FEED</h2>
        <div className="loading-terminal">&gt; INITIALIZING_DATA_STREAM...</div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="games" className="matrix-section">
        <h2 className="section-title">// LIVE_STUDIO_DATABASE_FEED</h2>
        <div className="error-terminal">
          <p>// ERROR: {error}</p>
          <button
            className="retry-btn"
            onClick={() => window.location.reload()}
          >
            RETRY_CONNECTION
          </button>
        </div>
      </section>
    );
  }

  const hasMore = categoryIndex < CATEGORIES.length - 1;

  return (
    <section id="games" className="matrix-section">
      <h2 className="section-title">// LIVE_STUDIO_DATABASE_FEED</h2>
      <div className="cyber-grid">
        {games.map((game) => (
          <div key={game.id} className="game-card">
            <img
              src={game.thumbnail}
              alt={game.title}
              className="card-image"
              loading="lazy"
              onError={handleImageError}
            />
            <h3>{game.title}</h3>
            <p>{game.short_description}</p>
            <span className="platform-tag">{game.platform}</span>
          </div>
        ))}
      </div>

      {hasMore && (
        <div className="load-more-container">
          <button
            className="cyber-btn"
            onClick={handleLoadMore}
            disabled={loadingMore}
          >
            <span>{loadingMore ? "// LOADING..." : `LOAD MORE (${CATEGORIES[categoryIndex + 1].toUpperCase()})`}</span>
          </button>
        </div>
      )}
    </section>
  );
};

export default GameGrid;
