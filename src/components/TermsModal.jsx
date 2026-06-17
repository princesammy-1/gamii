const TermsModal = ({ onClose }) => (
  <div className="modal-overlay" onClick={onClose}>
    <div className="modal-content modal-lg" onClick={(e) => e.stopPropagation()}>
      <button className="modal-close" onClick={onClose}>X</button>
      <h2 className="modal-title">// TERMS_OF_SERVICE</h2>
      <div className="terms-body">
        <h3>1. ACCEPTANCE OF TERMS</h3>
        <p>By accessing or using NEON_MATRIX, you agree to be bound by these terms. If you do not agree, do not use the platform.</p>

        <h3>2. USER ACCOUNTS</h3>
        <p>You are responsible for maintaining the confidentiality of your account credentials. You must provide accurate information during registration.</p>

        <h3>3. ACCEPTABLE USE</h3>
        <p>You agree not to misuse the platform, including but not limited to: hacking, distributing malware, harassing other users, or violating any applicable laws.</p>

        <h3>4. USER CONTENT</h3>
        <p>Reviews and other content you submit must not violate any third-party rights. You retain ownership of your content but grant us a license to display it on the platform.</p>

        <h3>5. DISCLAIMER</h3>
        <p>NEON_MATRIX is provided "as is" without warranties of any kind. Game data is sourced from third-party APIs and may not be accurate or available at all times.</p>

        <h3>6. PRIVACY</h3>
        <p>We collect only the information you provide (name, email). Data is stored locally in your browser. We do not share your data with third parties.</p>

        <h3>7. CHANGES</h3>
        <p>We reserve the right to modify these terms at any time. Continued use after changes constitutes acceptance of the new terms.</p>

        <p className="terms-footer">NEON_MATRIX // ALL_RIGHTS_RESERVED</p>
      </div>
    </div>
  </div>
);

export default TermsModal;
