import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginPage.css";
import companyLogo from "../assets/company-logo.png";

export default function LoginPage() {
  const [identifier, setIdentifier] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const staticIdentifier = "admin";

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!identifier.trim()) {
      setError("Veuillez entrer votre identifiant.");
      return;
    }

    if (identifier !== staticIdentifier) {
      setError("Identifiant incorrect.");
      return;
    }

    localStorage.setItem("isAuthenticated", "true");
    localStorage.setItem("userIdentifier", identifier);
    setError("");
    navigate("/dashboard");
  };

  return (
    <div className="login-page">
      <div className="login-background-shape shape-one"></div>
      <div className="login-background-shape shape-two"></div>

      <div className="login-wrapper">
        <div className="login-card glass-card">
          <div className="login-left">
            <h1 className="login-title">Espace Passeport</h1>
            <p className="login-subtitle">
              Bienvenue dans votre passeport
            </p>

            <form className="login-form" onSubmit={handleSubmit}>
              <div className="input-group">
                <label htmlFor="identifier">Identifiant</label>
                <div className="input-wrapper">
                  <input
                    id="identifier"
                    type="text"
                    placeholder="Entrez votre identifiant"
                    value={identifier}
                    onChange={(e) => {
                      setIdentifier(e.target.value);
                      setError("");
                    }}
                  />
                  <span className="input-icon">👤</span>
                </div>
              </div>

              {error && <p className="login-error">{error}</p>}

              <button type="submit" className="login-button">
                Se connecter
              </button>
            </form>

            <p className="login-footer-text">
              Accès simple avec identifiant statique
            </p>
          </div>

          <div className="login-right">
            <div className="logo-visual-box">
              <div className="logo-ambient-light"></div>
              <div className="logo-ring ring-one"></div>
              <div className="logo-ring ring-two"></div>
              <div className="logo-shine"></div>

              <div className="logo-center-piece">
                <img
                  src={companyLogo}
                  alt="Logo société"
                  className="animated-company-logo"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}