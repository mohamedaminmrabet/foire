// pages/ClientsPage.jsx
import { useState, useEffect } from "react";
import ClientForm from "../components/ClientForm";
import ClientsList from "../components/ClientList";
import clientService from "../services/clients.service";
import "./clientsPage.css";

export default function ClientsPage() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState("list"); // "form" ou "list"
  const [editingClient, setEditingClient] = useState(null);
  const [stats, setStats] = useState({
    total: 0,
    highPriority: 0,
    recentAdded: 0
  });

  useEffect(() => {
    loadClients();
  }, []);

  useEffect(() => {
    calculateStats();
  }, [clients]);

  const loadClients = async () => {
    try {
      setLoading(true);
      const data = await clientService.getAllClients();
      setClients(data);
    } catch (error) {
      console.error("Erreur:", error);
      alert("Erreur lors du chargement des clients");
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = () => {
    const total = clients.length;
    const highPriority = clients.filter(c => c.importance === 'high').length;
    
    // Clients ajoutés dans les 30 derniers jours
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const recentAdded = clients.filter(c => {
      const createdDate = c.createdAt?.toDate?.() || new Date(c.createdAt);
      return createdDate >= thirtyDaysAgo;
    }).length;

    setStats({ total, highPriority, recentAdded });
  };

  const handleEdit = (client) => {
    setEditingClient(client);
    setViewMode("form");
  };

  const handleDelete = async (clientId) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce client ?")) {
      try {
        await clientService.deleteClient(clientId);
        await loadClients();
        alert("Client supprimé avec succès");
      } catch (error) {
        alert("Erreur lors de la suppression");
      }
    }
  };

  const handleFormSuccess = () => {
    setEditingClient(null);
    loadClients();
    setViewMode("list"); // Retour à la liste après succès
  };

  const handleNewClient = () => {
    setEditingClient(null);
    setViewMode("form");
  };

  const handleBackToList = () => {
    setEditingClient(null);
    setViewMode("list");
  };

  return (
    <div className="clients-page">
      {/* Header Global */}
      <header className="page-header">
        <div className="header-content">
          <div className="header-left">
            <h1 className="page-title">
              <span className="title-icon">👥</span>
              Gestion des Clients
            </h1>
            <p className="page-subtitle">
              {viewMode === 'list' 
                ? `${stats.total} clients enregistrés` 
                : editingClient 
                  ? 'Modification de la fiche client'
                  : 'Création d\'une nouvelle fiche'}
            </p>
          </div>
          
          <div className="header-actions">
            {viewMode === 'list' ? (
              <button 
                className="btn-primary"
                onClick={handleNewClient}
              >
                <span className="btn-icon">+</span>
                <span className="btn-text">Nouveau Client</span>
              </button>
            ) : (
              <button 
                className="btn-secondary"
                onClick={handleBackToList}
              >
                <span className="btn-icon">←</span>
                <span className="btn-text">Retour à la liste</span>
              </button>
            )}
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="page-tabs">
          <button 
            className={`tab-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => {
              if (!editingClient) setViewMode('list');
              else if (window.confirm('Abandonner les modifications ?')) {
                setEditingClient(null);
                setViewMode('list');
              }
            }}
          >
            <span className="tab-icon">📋</span>
            <span className="tab-text">Liste</span>
            <span className="tab-badge">{stats.total}</span>
          </button>
          <button 
            className={`tab-btn ${viewMode === 'form' ? 'active' : ''}`}
            onClick={handleNewClient}
          >
            <span className="tab-icon">📝</span>
            <span className="tab-text">
              {editingClient ? 'Modification' : 'Nouveau'}
            </span>
          </button>
        </nav>
      </header>

      {/* Contenu Principal */}
      <main className="page-content">
        {viewMode === "form" ? (
          <div className="form-view">
            <ClientForm 
              onSuccess={handleFormSuccess}
              editMode={!!editingClient}
              clientId={editingClient?.id}
              onBack={handleBackToList}
            />
          </div>
        ) : (
          <div className="list-view">
            {/* Stats Dashboard */}
            {!loading && clients.length > 0 && (
              <div className="stats-dashboard">
                <div className="stat-card">
                  <div className="stat-icon">📊</div>
                  <div className="stat-content">
                    <div className="stat-value">{stats.total}</div>
                    <div className="stat-label">Total Clients</div>
                  </div>
                </div>

                <div className="stat-card highlight">
                  <div className="stat-icon">🟢</div>
                  <div className="stat-content">
                    <div className="stat-value">{stats.highPriority}</div>
                    <div className="stat-label">Priorité Élevée</div>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon">🆕</div>
                  <div className="stat-content">
                    <div className="stat-value">{stats.recentAdded}</div>
                    <div className="stat-label">Ajoutés (30j)</div>
                  </div>
                </div>

                <div className="stat-card action">
                  <button 
                    className="stat-action-btn"
                    onClick={handleNewClient}
                  >
                    <div className="stat-icon">➕</div>
                    <div className="stat-content">
                      <div className="stat-label">Ajouter</div>
                      <div className="stat-sublabel">un client</div>
                    </div>
                  </button>
                </div>
              </div>
            )}

            {/* Loading State */}
            {loading && (
              <div className="state-container loading">
                <div className="state-content">
                  <div className="loading-spinner"></div>
                  <h3>Chargement en cours...</h3>
                  <p>Récupération des données clients</p>
                </div>
              </div>
            )}

            {/* Empty State */}
            {!loading && clients.length === 0 && (
              <div className="state-container empty">
                <div className="state-content">
                  <div className="empty-illustration">
                    <div className="empty-icon">📋</div>
                    <div className="empty-graphic">
                      <div className="empty-line"></div>
                      <div className="empty-line"></div>
                      <div className="empty-line"></div>
                    </div>
                  </div>
                  <h3>Aucun client enregistré</h3>
                  <p>Commencez par créer votre première fiche client pour gérer vos contacts professionnels</p>
                  <button 
                    className="btn-primary large"
                    onClick={handleNewClient}
                  >
                    <span className="btn-icon">+</span>
                    <span>Créer ma première fiche</span>
                  </button>
                </div>
              </div>
            )}

            {/* Liste des Clients */}
            {!loading && clients.length > 0 && (
              <ClientsList 
                onEdit={handleEdit}
                onDelete={handleDelete}
                onRefresh={loadClients}
              />
            )}
          </div>
        )}
      </main>
    </div>
  );
}