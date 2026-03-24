import { useEffect, useState } from "react";
import axios from "axios";
import "./Demande.css";
import "../styles/Theme.css";

function Demande() {
  const [operations, setOperations] = useState([]);
  const [operationId, setOperationId] = useState("");
  const [details, setDetails] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);
  const [operationsLoading, setOperationsLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchOperations = async () => {
      try {
        setOperationsLoading(true);
        const res = await axios.get("http://localhost:5000/api/operations");
        setOperations(res.data);
      } catch (err) {
        console.error("Erreur lors du chargement des opérations:", err);
        showMessage("❌ Erreur lors du chargement des opérations", "error");
      } finally {
        setOperationsLoading(false);
      }
    };

    fetchOperations();
  }, []);

  const showMessage = (msg, type) => {
    setMessage(msg);
    setMessageType(type);
    setTimeout(() => {
      setMessage("");
      setMessageType("");
    }, 5000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!token) {
      showMessage("❌ Vous devez vous connecter pour effectuer une demande", "error");
      setLoading(false);
      return;
    }

    if (!operationId) {
      showMessage("❌ Veuillez sélectionner un type d'opération", "error");
      setLoading(false);
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/demandes",
        {
          operation_id: Number(operationId),
          details,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      showMessage("✅ Demande envoyée avec succès", "success");
      setOperationId("");
      setDetails("");
      
      // Récupérer l'opération sélectionnée pour le log
      const selectedOp = operations.find(op => op.id === Number(operationId));
      console.log(`Demande "${selectedOp?.type}" créée:`, res.data);
      
    } catch (err) {
      console.error("Erreur lors de l'envoi:", err);
      const errorMsg = err.response?.data?.msg || 
                      err.response?.data?.error || 
                      "❌ Erreur lors de l'envoi de la demande";
      showMessage(errorMsg, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="demande-container">
      <div className="demande-wrapper">
        <div className="demande-card">
          
          {/* En-tête */}
          <div className="demande-header">
            <h1 className="demande-title">Nouvelle Demande</h1>
            <p className="demande-subtitle">
              Soumettez votre demande pour un service postal
            </p>
          </div>
          
          {/* Message d'état */}
          {message && (
            <div className={`demande-message message-${messageType}`}>
              <span className="message-icon">
                {messageType === "success" ? "✅" : "❌"}
              </span>
              <span>{message}</span>
            </div>
          )}
          
          {/* Formulaire */}
          <form className="demande-form" onSubmit={handleSubmit}>
            
            {/* Type d'opération */}
            <div className="form-group">
              <label className="form-label">Type d'opération</label>
              <div className="select-wrapper">
                <select
                  className="demande-select"
                  value={operationId}
                  onChange={(e) => setOperationId(e.target.value)}
                  disabled={loading || operationsLoading}
                  required
                >
                  <option value="">-- Sélectionner une opération --</option>
                  {operations.map((op) => (
                    <option key={op.id} value={op.id}>
                      {op.type}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            {/* Détails */}
            <div className="form-group">
              <label className="form-label">
                Détails supplémentaires
                <span className="form-label-hint"> (Optionnel)</span>
              </label>
              <textarea
                className="demande-textarea"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Décrivez votre demande en détail (montant, CIN, nom, informations complémentaires)..."
                disabled={loading}
                rows={5}
              />
            </div>
            
            {/* Bouton d'envoi */}
            <button 
              type="submit" 
              className="submit-button"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="loading-spinner"></span>
                  <span>Envoi en cours...</span>
                </>
              ) : (
                <>
                  <span>📨</span>
                  <span>Envoyer la demande</span>
                </>
              )}
            </button>
            
          </form>
          
          {/* Section des opérations disponibles */}
          {operations.length > 0 && (
            <div className="operations-section">
              <div className="operations-header">
                <h2 className="operations-title">Services disponibles</h2>
                <p className="operations-description">
                  Sélectionnez l'une de ces opérations pour votre demande
                </p>
              </div>
              
              {operationsLoading ? (
                <div className="loading-operations">
                  Chargement des services...
                </div>
              ) : (
                <div className="operations-grid">
                  {operations.map((op) => (
                    <div 
                      key={op.id}
                      className={`operation-card ${operationId === String(op.id) ? 'selected' : ''}`}
                      onClick={() => setOperationId(String(op.id))}
                    >
                      <h3 className="operation-name">{op.type}</h3>
                      <p className="operation-description">
                        {op.description || "Service postal disponible"}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
          
        </div>
      </div>
    </div>
  );
}

export default Demande;