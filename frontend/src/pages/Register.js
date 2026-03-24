import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Auth.css";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    password: "",
    cin: "",
    telephone: "",
    date_naissance: "",
    adresse: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/users/register", formData);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.error || "Erreur lors de l'inscription");
    }
  };

  return (
    <div className="auth-container">
      <form onSubmit={handleRegister} className="auth-form">
        <h2>Créer un compte</h2>
        {error && <p className="error">{error}</p>}
        <input type="text" name="nom" placeholder="Nom et prénom" value={formData.nom} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        <input type="password" name="password" placeholder="Mot de passe" value={formData.password} onChange={handleChange} required />
        <input type="text" name="cin" placeholder="CIN" value={formData.cin} onChange={handleChange} required />
        <input type="text" name="telephone" placeholder="Téléphone" value={formData.telephone} onChange={handleChange} required />
        <input type="date" name="date_naissance" placeholder="Date de naissance" value={formData.date_naissance} onChange={handleChange} required />
        <input type="text" name="adresse" placeholder="Adresse" value={formData.adresse} onChange={handleChange} required />
        <button type="submit">Inscription</button>
        <p>
          Déjà un compte ? <span className="link" onClick={() => navigate("/login")}>Se connecter</span>
        </p>
      </form>
    </div>
  );
};

export default Register;
