import { Link } from "react-router-dom";
import logo from "../assets/images (3).png";

export default function Welcome() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 to-blue-700 flex flex-col items-center justify-center text-white px-4">
      
      <img src={logo} alt="Poste Tunisienne" className="w-40 mb-6" />

      <h1 className="text-4xl font-bold mb-4 text-center">
        Poste Tunisienne
      </h1>

      <p className="text-center max-w-xl mb-8 text-lg text-gray-200">
        Plateforme intelligente pour la gestion des demandes postales.
        Simple, rapide et sécurisée.
      </p>

      <div className="flex gap-4">
        <Link
          to="/login"
          className="bg-yellow-400 text-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition"
        >
          Connexion
        </Link>

        <Link
          to="/register"
          className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-blue-900 transition"
        >
          Inscription
        </Link>
      </div>

      <p className="mt-10 text-sm text-gray-300">
        © 2026 Poste Tunisienne — Projet de Stage
      </p>
    </div>
  );
}
