import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import LoginModal from "./LoginModal";
import ProfileModal from "./ProfileModal";

const Navbar = ({ theme, onToggleTheme }) => {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  return (
    <>
      <nav className="cyber-nav">
        <div className="nav-brand">NEON_MATRIX //</div>
        <button
          className="nav-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <ul className={`nav-links ${open ? "open" : ""}`}>
          <li>
            <a href="#games" onClick={() => setOpen(false)}>
              GAMES
            </a>
          </li>
          <li>
            <a href="#community" onClick={() => setOpen(false)}>
              COMMUNITY
            </a>
          </li>
          <li>
            <a href="#news" onClick={() => setOpen(false)}>
              NEWS
            </a>
          </li>
        </ul>
        <div className="nav-actions">
          {user ? (
            <button className="user-btn" onClick={() => setShowProfile(true)}>
              <span className="user-avatar">{user.name[0].toUpperCase()}</span>
              <span className="user-name">{user.name}</span>
            </button>
          ) : (
            <button className="theme-toggle" onClick={() => setShowLogin(true)}>
              [SIGN_IN]
            </button>
          )}
          <button
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
          <div className="server-status">
            <span className="status-dot"></span>
          </div>
        </div>
      </nav>

      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
      {showProfile && <ProfileModal onClose={() => setShowProfile(false)} />}
    </>
  );
};

export default Navbar;
