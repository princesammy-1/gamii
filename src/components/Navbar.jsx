import { useState } from "react";

const Navbar = ({ theme, onToggleTheme }) => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="cyber-nav">
      <div className="nav-brand">NEON_MATRIX //</div>
      <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
        <span></span>
        <span></span>
        <span></span>
      </button>
      <ul className={`nav-links ${open ? "open" : ""}`}>
        <li><a href="#games" onClick={() => setOpen(false)}>GAMES</a></li>
        <li><a href="#community" onClick={() => setOpen(false)}>COMMUNITY</a></li>
        <li><a href="#news" onClick={() => setOpen(false)}>NEWS</a></li>
      </ul>
      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <button className="theme-toggle" onClick={onToggleTheme}>
          {theme === "dark" ? "[LIGHT_MODE]" : "[DARK_MODE]"}
        </button>
        <div className="server-status">
          <span className="status-dot"></span> SYSTEM_ONLINE
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
