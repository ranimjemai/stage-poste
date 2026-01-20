import { useState, useEffect } from "react";
import axios from "axios";
import "./Demande.css";

export default function Demande() {
  const [operations, setOperations] = useState([]);
  const [demandes, setDemandes] = useState([]);
  const [operationId, setOperationId] = useState("");
  const [details, setDetails] = useState("");

  const fetchOperations = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/operations");
      setOperations(res.data);
    } catch (err) {
      console.error("Erreur fetchOperations:", err);
    }
  };

  const fetchDemandes = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/demandes");
      setDemandes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchOperations();
    fetchDemandes();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) return alert("Veuillez vous connecter avant d'envoyer une demande !");
    try {
      await axios.post(
        "http://localhost:5000/api/demandes",
        { operation_id: operationId, details },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setOperationId("");
      setDetails("");
      fetchDemandes();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="demande-container">
      <h2>Nouvelle Demande</h2>
      <form onSubmit={handleSubmit}>
        <select value={operationId} onChange={(e) => setOperationId(e.target.value)} required>
          <option value="">Choisir une opération</option>
          {operations.map((op) => (
            <option key={op.id} value={op.id}>{op.type}</option>
          ))}
        </select>
        <textarea
          placeholder="Détails (optionnel)"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        />
        <button type="submit">Envoyer</button>
      </form>

      <ul>
        {demandes.map((d) => (
          <li key={d.id}>Demande #{d.id} — opération {d.operation_id}</li>
        ))}
      </ul>
    </div>
  );
}
