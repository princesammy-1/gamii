const Footer = () => {
  return (
    <footer className="cyber-footer">
      <div className="footer-links">
        <a href="#games">GAMES</a>
        <a href="#community">COMMUNITY</a>
        <a href="#news">NEWS</a>
        <a href="#">PRIVACY</a>
        <a href="#">TERMS</a>
      </div>
      <div className="footer-copy">
        &copy; {new Date().getFullYear()} NEON_MATRIX // ALL_RIGHTS_RESERVED
      </div>
    </footer>
  );
};

export default Footer;
