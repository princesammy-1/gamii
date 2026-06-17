import { createContext, useContext, useState, useCallback, useEffect } from "react";

const AuthContext = createContext(null);

const LS_USERS = "gamii-users";
const LS_SESSION = "gamii-session";
const LS_LIBRARY = "gamii-library";
const LS_FAVORITES = "gamii-favorites";
const LS_REVIEWS = "gamii-reviews";
const LS_PLATFORM_REVIEWS = "gamii-platform-reviews";

function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}

function save(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

let nextId = Date.now();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => load(LS_SESSION, null));
  const [users, setUsers] = useState(() => load(LS_USERS, []));
  const [library, setLibrary] = useState(() => load(LS_LIBRARY, {}));
  const [favorites, setFavorites] = useState(() => load(LS_FAVORITES, {}));
  const [reviews, setReviews] = useState(() => load(LS_REVIEWS, {}));
  const [platformReviews, setPlatformReviews] = useState(() => load(LS_PLATFORM_REVIEWS, []));

  useEffect(() => { save(LS_SESSION, user); }, [user]);
  useEffect(() => { save(LS_USERS, users); }, [users]);
  useEffect(() => { save(LS_LIBRARY, library); }, [library]);
  useEffect(() => { save(LS_FAVORITES, favorites); }, [favorites]);
  useEffect(() => { save(LS_REVIEWS, reviews); }, [reviews]);
  useEffect(() => { save(LS_PLATFORM_REVIEWS, platformReviews); }, [platformReviews]);

  const signup = useCallback((name, email, password) => {
    if (users.find((u) => u.email === email)) return { ok: false, error: "Email already registered" };
    const newUser = { id: String(++nextId), name, email, password, joinedAt: new Date().toISOString() };
    setUsers((prev) => [...prev, newUser]);
    setUser({ id: newUser.id, name: newUser.name, email: newUser.email, joinedAt: newUser.joinedAt });
    return { ok: true };
  }, [users]);

  const login = useCallback((email, password) => {
    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) return { ok: false, error: "Invalid email or password" };
    setUser({ id: found.id, name: found.name, email: found.email, joinedAt: found.joinedAt });
    return { ok: true };
  }, [users]);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const userId = user?.id;

  const addToLibrary = useCallback((gameId) => {
    if (!userId) return;
    setLibrary((prev) => {
      const list = prev[userId] ? [...prev[userId]] : [];
      if (!list.includes(gameId)) list.push(gameId);
      return { ...prev, [userId]: list };
    });
  }, [userId]);

  const removeFromLibrary = useCallback((gameId) => {
    if (!userId) return;
    setLibrary((prev) => ({
      ...prev,
      [userId]: (prev[userId] ?? []).filter((id) => id !== gameId),
    }));
  }, [userId]);

  const isInLibrary = useCallback((gameId) => {
    return userId ? (library[userId] ?? []).includes(gameId) : false;
  }, [userId, library]);

  const addToFavorites = useCallback((gameId) => {
    if (!userId) return;
    setFavorites((prev) => {
      const list = prev[userId] ? [...prev[userId]] : [];
      if (!list.includes(gameId)) list.push(gameId);
      return { ...prev, [userId]: list };
    });
  }, [userId]);

  const removeFromFavorites = useCallback((gameId) => {
    if (!userId) return;
    setFavorites((prev) => ({
      ...prev,
      [userId]: (prev[userId] ?? []).filter((id) => id !== gameId),
    }));
  }, [userId]);

  const isFavorite = useCallback((gameId) => {
    return userId ? (favorites[userId] ?? []).includes(gameId) : false;
  }, [userId, favorites]);

  const addReview = useCallback((gameId, rating, comment) => {
    if (!userId) return;
    const review = { userId, userName: user.name, rating, comment, date: new Date().toISOString() };
    setReviews((prev) => {
      const existing = (prev[gameId] ?? []).filter((r) => r.userId !== userId);
      return { ...prev, [gameId]: [...existing, review] };
    });
  }, [userId, user]);

  const getReviews = useCallback((gameId) => {
    return reviews[gameId] ?? [];
  }, [reviews]);

  const getUserRating = useCallback((gameId) => {
    if (!userId || !reviews[gameId]) return null;
    const r = reviews[gameId].find((rev) => rev.userId === userId);
    return r ?? null;
  }, [userId, reviews]);

  const getUserLibrary = useCallback(() => {
    return userId ? (library[userId] ?? []) : [];
  }, [userId, library]);

  const getUserFavorites = useCallback(() => {
    return userId ? (favorites[userId] ?? []) : [];
  }, [userId, favorites]);

  const getUserReviews = useCallback(() => {
    if (!userId) return [];
    const result = [];
    for (const [gameId, revs] of Object.entries(reviews)) {
      for (const r of revs) {
        if (r.userId === userId) result.push({ gameId, ...r });
      }
    }
    return result;
  }, [userId, reviews]);

  const addPlatformReview = useCallback((rating, comment) => {
    if (!userId) return;
    const review = { userId, userName: user.name, rating, comment, date: new Date().toISOString() };
    setPlatformReviews((prev) => [review, ...prev]);
  }, [userId, user]);

  const getPlatformReviews = useCallback(() => platformReviews, [platformReviews]);

  return (
    <AuthContext.Provider value={{
      user, login, signup, logout,
      addToLibrary, removeFromLibrary, isInLibrary,
      addToFavorites, removeFromFavorites, isFavorite,
      addReview, getReviews, getUserRating,
      getUserLibrary, getUserFavorites, getUserReviews,
      addPlatformReview, getPlatformReviews,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
