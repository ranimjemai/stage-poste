import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/images (3).png";
import tunisiaFlag from "../assets/TN-1x1.66_2.png";
import "./Welcome.css";

const Welcome = () => {
  const navigate = useNavigate();
  const [language, setLanguage] = useState("Français");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      navigate("/login");
      setIsLoading(false);
    }, 300);
  };

  const handleRegister = () => {
    setIsLoading(true);
    setTimeout(() => {
      navigate("/register");
      setIsLoading(false);
    }, 300);
  };

  const toggleLanguage = () => {
    setLanguage(language === "Français" ? "العربية" : "Français");
  };

  // Statistiques d'exemple
  const stats = [
    { number: "500K+", label: "Clients" },
    { number: "1200+", label: "Agences" },
    { number: "98%", label: "Satisfaction" }
  ];

  return (
    <div className="welcome-container">
      {/* Arrière-plan */}
      <div className="background-pattern"></div>

      {/* En-tête */}
      <header className="header-container">
        <div className="flag-container">
          <img 
            src={tunisiaFlag} 
            alt="Drapeau de la Tunisie" 
            className="flag"
          />
          <span className="flag-text">Poste Tunisienne</span>
        </div>

        <div className="language-selector">
          <button 
            className="lang-btn"
            onClick={toggleLanguage}
          >
            <span>🌐</span>
            {language}
          </button>
        </div>
      </header>

      {/* Carte principale */}
      <main className="welcome-card">
        {/* Logo et badge */}
        <section className="logo-section">
          <img 
            src={logo} 
            alt="Logo Poste Tunisienne" 
            className="logo"
          />
          <div className="logo-badge">
            <span>✓</span>
            Service Officiel
          </div>
        </section>

        {/* Contenu */}
        <section className="content-section">
          <h1 className="welcome-title highlight">
            Plateforme Digitale Poste Tunisienne
          </h1>
          <p className="welcome-subtitle">
            Services postaux sécurisés et innovants
          </p>
          <p className="welcome-description">
            Gérez vos envois, suivez vos colis et accédez à tous nos services 
            en ligne de manière simple et sécurisée.
          </p>
        </section>

        {/* Statistiques */}
        <section className="stats-section">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </section>

        {/* Boutons d'action */}
        <section className="action-buttons">
          <button 
            className={`primary-btn ${isLoading ? 'loading' : ''}`}
            onClick={handleLogin}
            disabled={isLoading}
          >
            <span className="btn-icon">🔐</span>
            <span>Se connecter</span>
          </button>
          
          <button 
            className={`secondary-btn ${isLoading ? 'loading' : ''}`}
            onClick={handleRegister}
            disabled={isLoading}
          >
            <span className="btn-icon">📝</span>
            <span>Créer un compte</span>
          </button>
        </section>

        {/* Footer */}
        <footer className="footer-section">
          <p className="footer-text">
            © 2024 Poste Tunisienne. Tous droits réservés.
          </p>
          <p className="footer-text">
            Plateforme officielle - Version 2.4.1
          </p>
          
          <div className="footer-links">
            <a href="/about" className="footer-link">À propos</a>
            <a href="/contact" className="footer-link">Contact</a>
            <a href="/privacy" className="footer-link">Confidentialité</a>
            <a href="/terms" className="footer-link">Conditions</a>
            <a href="/help" className="footer-link">Aide</a>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Welcome;