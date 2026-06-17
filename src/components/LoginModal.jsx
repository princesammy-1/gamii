import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import TermsModal from "./TermsModal";

const LoginModal = ({ onClose }) => {
  const { login, signup } = useAuth();
  const [tab, setTab] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agree, setAgree] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (tab === "login") {
      const res = login(email, password);
      if (res.ok) onClose();
      else setError(res.error);
    } else {
      if (!name.trim()) { setError("Name is required"); return; }
      if (!agree) { setError("You must accept the terms"); return; }
      const res = signup(name, email, password);
      if (res.ok) onClose();
      else setError(res.error);
    }
  };

  return (
    <>
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <button className="modal-close" onClick={onClose}>X</button>
          <h2 className="modal-title">// AUTHENTICATION_GATEWAY</h2>

          <div className="auth-tabs">
            <button className={`auth-tab ${tab === "login" ? "active" : ""}`} onClick={() => setTab("login")}>SIGN_IN</button>
            <button className={`auth-tab ${tab === "signup" ? "active" : ""}`} onClick={() => setTab("signup")}>SIGN_UP</button>
          </div>

          {error && <p className="auth-error">// ERROR: {error}</p>}

          <form onSubmit={handleSubmit} className="auth-form">
            {tab === "signup" && (
              <input className="auth-input" type="text" placeholder="USERNAME" value={name} onChange={(e) => setName(e.target.value)} />
            )}
            <input className="auth-input" type="email" placeholder="EMAIL" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <input className="auth-input" type="password" placeholder="PASSWORD" value={password} onChange={(e) => setPassword(e.target.value)} required />
            {tab === "signup" && (
              <label className="terms-checkbox">
                <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
                <span>I accept the <span className="link" onClick={() => setShowTerms(true)}>terms of service</span></span>
              </label>
            )}
            <button className="auth-submit" type="submit">
              {tab === "login" ? "// SIGN_IN" : "// SIGN_UP"}
            </button>
          </form>
        </div>
      </div>
      {showTerms && <TermsModal onClose={() => setShowTerms(false)} />}
    </>
  );
};

export default LoginModal;
