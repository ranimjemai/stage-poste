import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getDemandes, updateDemandeStatus } from "../services/adminAPI";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const [demandes, setDemandes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("all");
  const token = localStorage.getItem("adminToken");

  useEffect(() => {
    // Vérifier si admin est connecté
    if (!token) {
      navigate("/admin/login");
      return;
    }

    fetchDemandes();
  }, [token, navigate]);

  const fetchDemandes = async () => {
    setLoading(true);
    try {
      const res = await getDemandes(token);
      setDemandes(res.data);
    } catch (err) {
      console.error("Erreur lors du chargement des demandes:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updateDemandeStatus(id, status, token);
      // Mettre à jour localement sans recharger toute la liste
      setDemandes(demandes.map(demande => 
        demande.id === id ? { ...demande, status } : demande
      ));
    } catch (err) {
      console.error("Erreur lors de la mise à jour:", err);
      alert("Erreur lors de la mise à jour du statut");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login");
  };

  // Filtrer les demandes
  const filteredDemandes = filterStatus === "all" 
    ? demandes 
    : demandes.filter(d => d.status.toLowerCase() === filterStatus.toLowerCase());

  // Statistiques
  const stats = {
    total: demandes.length,
    pending: demandes.filter(d => d.status === "pending").length,
    validee: demandes.filter(d => d.status === "VALIDEE_ADMIN").length,
    guichet: demandes.filter(d => d.status === "ORIENTEE_VERS_GUICHET").length,
    refusee: demandes.filter(d => d.status === "REFUSEE").length
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div style={{ 
          textAlign: 'center', 
          padding: '50px',
          color: '#1e3a8a'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '3px solid #3b82f6',
            borderTopColor: 'transparent',
            borderRadius: '50%',
            margin: '0 auto 20px',
            animation: 'spin 1s linear infinite'
          }}></div>
          <p>Chargement des demandes...</p>
        </div>
        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="admin-brand">
            <div className="admin-logo">A</div>
            <div>
              <h1 className="admin-title">Administration Poste Tunisienne</h1>
              <p className="admin-subtitle">Gestion des demandes clients</p>
            </div>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            Déconnexion
          </button>
        </div>
      </header>

      {/* Statistiques */}
      <div className="stats-container">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-title">Total Demandes</div>
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">Toutes demandes confondues</div>
          </div>
          
          <div className="stat-card">
            <div className="stat-title">En Attente</div>
            <div className="stat-value">{stats.pending}</div>
            <div className="stat-label">À traiter</div>
          </div>
          
          <div className="stat-card">
            <div className="stat-title">Validées</div>
            <div className="stat-value">{stats.validee}</div>
            <div className="stat-label">Approuvées par l'admin</div>
          </div>
          
          <div className="stat-card">
            <div className="stat-title">Au Guichet</div>
            <div className="stat-value">{stats.guichet}</div>
            <div className="stat-label">Envoyées au guichet</div>
          </div>
        </div>
      </div>

      {/* Filtres */}
      <div className="filters-container">
        <h3 className="filters-title">Filtrer par statut</h3>
        <div className="filter-group">
          <select 
            className="filter-select"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">Toutes les demandes</option>
            <option value="pending">En attente</option>
            <option value="VALIDEE_ADMIN">Validées</option>
            <option value="ORIENTEE_VERS_GUICHET">Au guichet</option>
            <option value="REFUSEE">Refusées</option>
          </select>
        </div>
      </div>

      {/* Liste des demandes */}
      <div className="demandes-container">
        <h2 className="section-title">Gestion des Demandes</h2>
        
        {filteredDemandes.length === 0 ? (
          <div className="no-demande">
            <p>Aucune demande {filterStatus !== "all" ? "avec ce statut" : ""} pour le moment.</p>
          </div>
        ) : (
          <div className="demandes-grid">
            {filteredDemandes.map((demande) => (
              <div key={demande.id} className="demande-card">
                <div className="demande-info">
                  <div className="info-group">
                    <div className="info-label">Client</div>
                    <div className="info-value">{demande.client_nom || "N/A"}</div>
                  </div>
                  
                  <div className="info-group">
                    <div className="info-label">Opération</div>
                    <div className="info-value">{demande.operation_type || demande.operation}</div>
                  </div>
                  
                  <div className="info-group">
                    <div className="info-label">Détails</div>
                    <div className="info-value">{demande.details || "Aucun détail fourni"}</div>
                  </div>
                  
                  <div className="info-group">
                    <div className="info-label">Statut</div>
                    <div>
                      <span className={`badge ${demande.status.toLowerCase()}`}>
                        {demande.status.replace(/_/g, ' ')}
                      </span>
                    </div>
                  </div>
                  
                  {demande.created_at && (
                    <div className="info-group">
                      <div className="info-label">Date de création</div>
                      <div className="info-value">
                        {new Date(demande.created_at).toLocaleDateString('fr-FR', {
                          day: '2-digit',
                          month: '2-digit',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Boutons d'action selon le statut */}
                {demande.status === "pending" && (
                  <div className="actions-buttons">
                    <button 
                      className="action-btn valider"
                      onClick={() => handleStatusChange(demande.id, "VALIDEE_ADMIN")}
                    >
                      ✓ Valider
                    </button>
                    <button 
                      className="action-btn guichet"
                      onClick={() => handleStatusChange(demande.id, "ORIENTEE_VERS_GUICHET")}
                    >
                      📋 Envoyer au guichet
                    </button>
                    <button 
                      className="action-btn refuser"
                      onClick={() => handleStatusChange(demande.id, "REFUSEE")}
                    >
                      ✗ Refuser
                    </button>
                  </div>
                )}
                
                {demande.status === "VALIDEE_ADMIN" && (
                  <div className="actions-buttons">
                    <button 
                      className="action-btn guichet"
                      onClick={() => handleStatusChange(demande.id, "ORIENTEE_VERS_GUICHET")}
                    >
                      📋 Envoyer au guichet
                    </button>
                    <button 
                      className="action-btn refuser"
                      onClick={() => handleStatusChange(demande.id, "REFUSEE")}
                    >
                      ✗ Refuser
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;