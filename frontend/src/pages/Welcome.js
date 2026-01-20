import React from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/images (3).png";
import tunisiaFlag from "../assets/TN-1x1.66_2.png";
import "./Welcome.css";

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="welcome-container">
      <img src={tunisiaFlag} alt="Tunisia Flag" className="flag" />
      <div className="welcome-card">
        <img src={logo} alt="Poste Tunisienne" className="logo" />
        <h1>Bienvenue à la Poste Tunisienne</h1>
        <p>
          Plateforme digitale officielle pour faciliter vos opérations postales
          en toute sécurité.
        </p>
        <div className="buttons">
          <button onClick={() => navigate("/login")}>Se connecter</button>
          <button className="secondary" onClick={() => navigate("/register")}>
            Créer un compte
          </button>
        </div>
        <span className="footer-text">© 2026 Poste Tunisienne — Projet académique</span>
      </div>
    </div>
  );
};

export default Welcome;
