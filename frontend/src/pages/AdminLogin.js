import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginAdmin } from "../services/adminAPI";
import "./AdminLogin.css";
import "../styles/Theme.css";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      const res = await loginAdmin(email, password);
      localStorage.setItem("adminToken", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.msg || "Identifiants incorrects. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-container">
      <div className="admin-background"></div>
      
      <div className="admin-wrapper">
        <div className="admin-card">
          
          {/* En-tête */}
          <div className="admin-header">
            <div className="admin-logo">
              <span>🔐</span>
            </div>
            <h1 className="admin-title">Administration</h1>
            <p className="admin-subtitle">
              Accès sécurisé au tableau de bord d'administration
            </p>
          </div>
          
          {/* Message d'erreur */}
          {error && (
            <div className="error-container">
              <div className="error-message">
                <span className="error-icon">⚠️</span>
                <span>{error}</span>
              </div>
            </div>
          )}
          
          {/* Formulaire */}
          <form className="admin-form" onSubmit={handleSubmit}>
            
            {/* Email */}
            <div className="form-group">
              <label className="form-label">Email administrateur</label>
              <div className="input-wrapper">
                <div className="input-icon">✉️</div>
                <input
                  type="email"
                  className="admin-input"
                  placeholder="admin@entreprise.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>
            </div>
            
            {/* Mot de passe */}
            <div className="form-group">
              <label className="form-label">Mot de passe</label>
              <div className="input-wrapper">
                <div className="input-icon">🔒</div>
                <input
                  type="password"
                  className="admin-input"
                  placeholder="••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>
            </div>
            
            {/* Bouton */}
            <div className="login-button-container">
              <button 
                type="submit" 
                className={`login-button ${loading ? 'loading' : ''}`}
                disabled={loading}
              >
                {loading ? 'Connexion en cours...' : 'Se connecter'}
              </button>
            </div>
            
          </form>
          
          {/* Pied de page */}
          <div className="login-footer">
            <a href="/forgot-password" className="forgot-password">
              <span>🔓</span>
              Mot de passe oublié ?
            </a>
          </div>
          
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;