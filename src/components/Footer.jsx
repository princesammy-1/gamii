import { useState } from "react";
import TermsModal from "./TermsModal";

const Footer = () => {
  const [showTerms, setShowTerms] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);

  return (
    <>
      <footer className="cyber-footer">
        <div className="footer-links">
          <a href="#games">GAMES</a>
          <a href="#community">COMMUNITY</a>
          <a href="#news">NEWS</a>
          <button className="footer-link-btn" onClick={() => setShowPrivacy(true)}>PRIVACY</button>
          <button className="footer-link-btn" onClick={() => setShowTerms(true)}>TERMS</button>
        </div>
        <div className="footer-copy">
          &copy; {new Date().getFullYear()} NEON_MATRIX // ALL_RIGHTS_RESERVED
        </div>
      </footer>
      {showTerms && <TermsModal onClose={() => setShowTerms(false)} />}
      {showPrivacy && <TermsModal onClose={() => setShowPrivacy(false)} />}
    </>
  );
};

export default Footer;
