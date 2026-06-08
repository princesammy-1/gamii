import { useState, useEffect, useRef } from "react";
import GameCard from "./GameCard";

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
          <button className="retry-btn" onClick={() => window.location.reload()}>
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
          <GameCard key={game.id} game={game} />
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
