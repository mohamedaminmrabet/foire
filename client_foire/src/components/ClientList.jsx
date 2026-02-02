import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import ClientModal from "./ClientModal";
import "./clientList.css";

const IMPORTANCE_ICONS = {
  low: { icon: "🔴", label: "Faible", color: "#e74c3c" },
  medium: { icon: "🟡", label: "Moyen", color: "#f39c12" },
  high: { icon: "🟢", label: "Élevé", color: "#2ecc71" }
};

const COUNTRIES_FLAGS = {

  "Afghanistan": "🇦🇫",
  "Afrique du Sud": "🇿🇦",
  "Albanie": "🇦🇱",
  "Algérie": "🇩🇿",
  "Allemagne": "🇩🇪",
  "Andorre": "🇦🇩",
  "Angola": "🇦🇴",
  "Antigua-et-Barbuda": "🇦🇬",
  "Arabie Saoudite": "🇸🇦",
  "Argentine": "🇦🇷",
  "Arménie": "🇦🇲",
  "Australie": "🇦🇺",
  "Autriche": "🇦🇹",
  "Azerbaïdjan": "🇦🇿",

  "Bahamas": "🇧🇸",
  "Bahreïn": "🇧🇭",
  "Bangladesh": "🇧🇩",
  "Barbade": "🇧🇧",
  "Belgique": "🇧🇪",
  "Belize": "🇧🇿",
  "Bénin": "🇧🇯",
  "Bhoutan": "🇧🇹",
  "Biélorussie": "🇧🇾",
  "Bolivie": "🇧🇴",
  "Bosnie-Herzégovine": "🇧🇦",
  "Botswana": "🇧🇼",
  "Brésil": "🇧🇷",
  "Brunei": "🇧🇳",
  "Bulgarie": "🇧🇬",
  "Burkina Faso": "🇧🇫",
  "Burundi": "🇧🇮",

  "Cambodge": "🇰🇭",
  "Cameroun": "🇨🇲",
  "Canada": "🇨🇦",
  "Cap-Vert": "🇨🇻",
  "Chili": "🇨🇱",
  "Chine": "🇨🇳",
  "Chypre": "🇨🇾",
  "Colombie": "🇨🇴",
  "Comores": "🇰🇲",
  "Congo": "🇨🇬",
  "Costa Rica": "🇨🇷",
  "Croatie": "🇭🇷",
  "Cuba": "🇨🇺",

  "Danemark": "🇩🇰",
  "Djibouti": "🇩🇯",
  "Dominique": "🇩🇲",

  "Égypte": "🇪🇬",
  "Émirats Arabes Unis": "🇦🇪",
  "Équateur": "🇪🇨",
  "Érythrée": "🇪🇷",
  "Espagne": "🇪🇸",
  "Estonie": "🇪🇪",
  "Eswatini": "🇸🇿",
  "États-Unis": "🇺🇸",
  "Éthiopie": "🇪🇹",

  "Fidji": "🇫🇯",
  "Finlande": "🇫🇮",
  "France": "🇫🇷",

  "Gabon": "🇬🇦",
  "Gambie": "🇬🇲",
  "Géorgie": "🇬🇪",
  "Ghana": "🇬🇭",
  "Grèce": "🇬🇷",
  "Guatemala": "🇬🇹",
  "Guinée": "🇬🇳",
  "Guyana": "🇬🇾",

  "Haïti": "🇭🇹",
  "Honduras": "🇭🇳",
  "Hongrie": "🇭🇺",

  "Inde": "🇮🇳",
  "Indonésie": "🇮🇩",
  "Irak": "🇮🇶",
  "Iran": "🇮🇷",
  "Irlande": "🇮🇪",
  "Islande": "🇮🇸",
  "Israël": "🇮🇱",
  "Italie": "🇮🇹",

  "Jamaïque": "🇯🇲",
  "Japon": "🇯🇵",
  "Jordanie": "🇯🇴",

  "Kazakhstan": "🇰🇿",
  "Kenya": "🇰🇪",
  "Koweït": "🇰🇼",

  "Laos": "🇱🇦",
  "Lettonie": "🇱🇻",
  "Liban": "🇱🇧",
  "Libye": "🇱🇾",
  "Lituanie": "🇱🇹",
  "Luxembourg": "🇱🇺",

  "Madagascar": "🇲🇬",
  "Malaisie": "🇲🇾",
  "Maldives": "🇲🇻",
  "Mali": "🇲🇱",
  "Maroc": "🇲🇦",
  "Mauritanie": "🇲🇷",
  "Mexique": "🇲🇽",

  "Niger": "🇳🇪",
  "Nigeria": "🇳🇬",
  "Norvège": "🇳🇴",
  "Nouvelle-Zélande": "🇳🇿",

  "Oman": "🇴🇲",

  "Pakistan": "🇵🇰",
  "Palestine": "🇵🇸",
  "Panama": "🇵🇦",
  "Paraguay": "🇵🇾",
  "Pays-Bas": "🇳🇱",
  "Pérou": "🇵🇪",
  "Philippines": "🇵🇭",
  "Pologne": "🇵🇱",
  "Portugal": "🇵🇹",

  "Qatar": "🇶🇦",

  "Roumanie": "🇷🇴",
  "Royaume-Uni": "🇬🇧",
  "Russie": "🇷🇺",

  "Sénégal": "🇸🇳",
  "Serbie": "🇷🇸",
  "Singapour": "🇸🇬",
  "Slovaquie": "🇸🇰",
  "Slovénie": "🇸🇮",
  "Suisse": "🇨🇭",

  "Tchad": "🇹🇩",
  "Thaïlande": "🇹🇭",
  "Tunisie": "🇹🇳",
  "Turquie": "🇹🇷",

  "Ukraine": "🇺🇦",
  "Uruguay": "🇺🇾",

  "Vatican": "🇻🇦",
  "Venezuela": "🇻🇪",
  "Vietnam": "🇻🇳",

  "Yémen": "🇾🇪",
  "Zambie": "🇿🇲",
  "Zimbabwe": "🇿🇼"
}
;

export default function ClientList() {
  const [clients, setClients] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedClient, setSelectedClient] = useState(null);
  const [filterImportance, setFilterImportance] = useState("all");
  const [sortBy, setSortBy] = useState("client");
  const [sortOrder, setSortOrder] = useState("asc");
  const [viewMode, setViewMode] = useState("table"); // 'table' ou 'cards'
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      setLoading(true);
      const snap = await getDocs(collection(db, "clients"));
      const clientsData = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setClients(clientsData);
    } catch (error) {
      console.error("Erreur chargement clients:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("asc");
    }
  };

  const getSortedClients = (clientsList) => {
    return [...clientsList].sort((a, b) => {
      let aVal = a[sortBy] || "";
      let bVal = b[sortBy] || "";
      
      if (typeof aVal === "string") aVal = aVal.toLowerCase();
      if (typeof bVal === "string") bVal = bVal.toLowerCase();
      
      if (sortOrder === "asc") {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });
  };

  const filteredClients = getSortedClients(
    clients.filter(c => {
      const matchesSearch = 
        c.client?.toLowerCase().includes(search.toLowerCase()) ||
        c.marque?.toLowerCase().includes(search.toLowerCase()) ||
        c.contact?.toLowerCase().includes(search.toLowerCase()) ||
        c.pays?.toLowerCase().includes(search.toLowerCase());
      
      const matchesImportance = 
        filterImportance === "all" || 
        c.importance === filterImportance;
      
      return matchesSearch && matchesImportance;
    })
  );

  const getImportanceInfo = (importance) => {
    return IMPORTANCE_ICONS[importance] || IMPORTANCE_ICONS.medium;
  };

  const getCountryFlag = (country) => {
    return COUNTRIES_FLAGS[country] || "🌍";
  };

  return (
    <div className="client-list-container">
      {/* Header */}
      <div className="list-header">
        <div className="header-top">
          <div className="header-title">
            <h1>📋 Liste des Clients</h1>
            <span className="client-count">{filteredClients.length} client{filteredClients.length > 1 ? 's' : ''}</span>
          </div>
          
          <div className="view-toggle">
            <button
              className={`toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
              onClick={() => setViewMode('table')}
              title="Vue tableau"
            >
              <span>☰</span>
            </button>
            <button
              className={`toggle-btn ${viewMode === 'cards' ? 'active' : ''}`}
              onClick={() => setViewMode('cards')}
              title="Vue cartes"
            >
              <span>▦</span>
            </button>
          </div>
        </div>

        {/* Barre de recherche et filtres */}
        <div className="filters-bar">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              className="search-input"
              placeholder="Rechercher client, marque, contact, pays..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button 
                className="clear-btn"
                onClick={() => setSearch("")}
                title="Effacer"
              >
                ✕
              </button>
            )}
          </div>

          <div className="importance-filters">
            <button
              className={`filter-chip ${filterImportance === 'all' ? 'active' : ''}`}
              onClick={() => setFilterImportance('all')}
            >
              Tous
            </button>
            {Object.entries(IMPORTANCE_ICONS).map(([key, info]) => (
              <button
                key={key}
                className={`filter-chip ${filterImportance === key ? 'active' : ''}`}
                onClick={() => setFilterImportance(key)}
                style={{ 
                  borderColor: filterImportance === key ? info.color : 'transparent',
                  background: filterImportance === key ? `${info.color}15` : 'transparent'
                }}
              >
                <span>{info.icon}</span>
                <span className="filter-label">{info.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Contenu */}
      <div className="list-content">
        {loading ? (
          <div className="loading-state">
            <div className="spinner-large"></div>
            <p>Chargement des clients...</p>
          </div>
        ) : filteredClients.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">📭</span>
            <h3>Aucun client trouvé</h3>
            <p>
              {search || filterImportance !== 'all' 
                ? "Essayez de modifier vos critères de recherche" 
                : "Commencez par ajouter votre premier client"}
            </p>
          </div>
        ) : (
          <>
            {/* Vue Tableau (Desktop & Tablet) */}
            {viewMode === 'table' && (
              <div className="table-view">
                <div className="table-wrapper">
                  <table className="clients-table">
                    <thead>
                      <tr>
                        <th className="sortable" onClick={() => handleSort('importance')}>
                          <div className="th-content">
                            <span>Priorité</span>
                            {sortBy === 'importance' && (
                              <span className="sort-indicator">
                                {sortOrder === 'asc' ? '↑' : '↓'}
                              </span>
                            )}
                          </div>
                        </th>
                        <th className="sortable" onClick={() => handleSort('client')}>
                          <div className="th-content">
                            <span>Client</span>
                            {sortBy === 'client' && (
                              <span className="sort-indicator">
                                {sortOrder === 'asc' ? '↑' : '↓'}
                              </span>
                            )}
                          </div>
                        </th>
                        <th className="sortable" onClick={() => handleSort('marque')}>
                          <div className="th-content">
                            <span>Marque</span>
                            {sortBy === 'marque' && (
                              <span className="sort-indicator">
                                {sortOrder === 'asc' ? '↑' : '↓'}
                              </span>
                            )}
                          </div>
                        </th>
                        <th>Contact</th>
                        <th className="sortable" onClick={() => handleSort('pays')}>
                          <div className="th-content">
                            <span>Pays</span>
                            {sortBy === 'pays' && (
                              <span className="sort-indicator">
                                {sortOrder === 'asc' ? '↑' : '↓'}
                              </span>
                            )}
                          </div>
                        </th>
                        <th>MOQ</th>
                        <th>Target Prix</th>
                        <th className="action-col">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredClients.map(client => {
                        const importance = getImportanceInfo(client.importance || 'medium');
                        return (
                          <tr 
                            key={client.id}
                            className="client-row"
                          >
                            <td>
                              <div 
                                className="importance-badge"
                                style={{ background: `${importance.color}20`, borderColor: importance.color }}
                                title={importance.label}
                              >
                                <span style={{ color: importance.color }}>{importance.icon}</span>
                              </div>
                            </td>
                            <td>
                              <div className="client-name">
                                <span className="name-primary">{client.client || '-'}</span>
                              </div>
                            </td>
                            <td>
                              <span className="brand-name">{client.marque || '-'}</span>
                            </td>
                            <td>
                              <span className="contact-info">{client.contact || '-'}</span>
                            </td>
                            <td>
                              <div className="country-cell">
                                <span className="country-flag">{getCountryFlag(client.pays)}</span>
                                <span>{client.pays || '-'}</span>
                              </div>
                            </td>
                            <td>
                              <span className="moq-value">{client.moq || '-'}</span>
                            </td>
                            <td>
                              <span className="price-value">
                                {client.targetPrix ? `${client.targetPrix} €` : '-'}
                              </span>
                            </td>
                            <td className="action-col">
                              <button
                                className="btn-view"
                                onClick={() => setSelectedClient(client)}
                                title="Voir détails"
                              >
                                👁️
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Vue Cartes (Mobile & Option Desktop) */}
            {viewMode === 'cards' && (
              <div className="cards-view">
                <div className="cards-grid">
                  {filteredClients.map(client => {
                    const importance = getImportanceInfo(client.importance || 'medium');
                    return (
                      <div
                        key={client.id}
                        className="client-card"
                        onClick={() => setSelectedClient(client)}
                      >
                        <div className="card-header">
                          <div 
                            className="card-importance"
                            style={{ background: `${importance.color}20`, borderColor: importance.color }}
                          >
                            <span style={{ color: importance.color }}>{importance.icon}</span>
                          </div>
                          <div className="card-title">
                            <h3>{client.client || 'Sans nom'}</h3>
                            <span className="card-brand">{client.marque || '-'}</span>
                          </div>
                        </div>

                        <div className="card-body">
                          <div className="card-info-row">
                            <span className="info-icon">👤</span>
                            <div className="info-content">
                              <span className="info-label">Contact</span>
                              <span className="info-value">{client.contact || '-'}</span>
                            </div>
                          </div>

                          <div className="card-info-row">
                            <span className="info-icon">{getCountryFlag(client.pays)}</span>
                            <div className="info-content">
                              <span className="info-label">Pays</span>
                              <span className="info-value">{client.pays || '-'}</span>
                            </div>
                          </div>

                          <div className="card-stats">
                            <div className="stat-item">
                              <span className="stat-label">MOQ</span>
                              <span className="stat-value">{client.moq || '-'}</span>
                            </div>
                            <div className="stat-divider"></div>
                            <div className="stat-item">
                              <span className="stat-label">Prix cible</span>
                              <span className="stat-value">
                                {client.targetPrix ? `${client.targetPrix}€` : '-'}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="card-footer">
                          <button className="card-btn">
                            <span>Voir détails</span>
                            <span>→</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Modal */}
      {selectedClient && (
        <ClientModal
          client={selectedClient}
          onClose={() => setSelectedClient(null)}
          onUpdate={fetchClients}
        />
      )}
    </div>
  );
}