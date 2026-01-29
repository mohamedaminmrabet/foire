// components/ClientForm.jsx
import { useState, useEffect, useRef } from "react";
import clientService from "../services/clients.service";
import { useClientForm } from "../hooks/useClientForm";
import "./clientForm.css";

const CERTIFICATS = [
  { 
    id: 1, 
    name: "ISO 9001", 
    color: "#2196F3",
    icon: "🏅",
    description: "Système de Management de la Qualité",
    gradient: "linear-gradient(135deg, #2196F3 0%, #1976D2 100%)"
  },
  { 
    id: 2, 
    name: "ISO 14001", 
    color: "#4CAF50",
    icon: "🌱",
    description: "Management Environnemental",
    gradient: "linear-gradient(135deg, #4CAF50 0%, #388E3C 100%)"
  },
  { 
    id: 3, 
    name: "OEKO-TEX", 
    color: "#9C27B0",
    icon: "👕",
    description: "Standard 100 - Textiles non-toxiques",
    gradient: "linear-gradient(135deg, #9C27B0 0%, #7B1FA2 100%)"
  },
  { 
    id: 4, 
    name: "REACH", 
    color: "#FF9800",
    icon: "🧪",
    description: "Conformité Chimique Européenne",
    gradient: "linear-gradient(135deg, #FF9800 0%, #F57C00 100%)"
  },
  { 
    id: 5, 
    name: "GOTS", 
    color: "#00BCD4",
    icon: "🌿",
    description: "Textile Biologique Global",
    gradient: "linear-gradient(135deg, #00BCD4 0%, #0097A7 100%)"
  },
];

const IMPORTANCE_LEVELS = [
  { level: "low", label: "Faible", color: "#e74c3c", icon: "⚫", bgColor: "#FFEBEE" },
  { level: "medium", label: "Moyen", color: "#f39c12", icon: "🟡", bgColor: "#FFF3E0" },
  { level: "high", label: "Élevé", color: "#2ecc71", icon: "🟢", bgColor: "#E8F5E9" }
];

export default function ClientForm({ onSuccess, editMode = false, clientId = null, onBack }) {
  const { form, setForm, handleChange, resetForm, loading, error, isValid } = useClientForm();
  const [successMessage, setSuccessMessage] = useState("");
  const [currentCertIndex, setCurrentCertIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const formRef = useRef(null);
  const intervalRef = useRef(null);

  const enhancedForm = { 
    ...form, 
    importance: form.importance || "medium" 
  };

  useEffect(() => {
    if (editMode && clientId) {
      loadClientData(clientId);
    }
  }, [editMode, clientId]);

  useEffect(() => {
    if (isAutoPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentCertIndex((prev) => (prev + 1) % CERTIFICATS.length);
      }, 4000);
    }
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isAutoPlaying]);

  const loadClientData = async (id) => {
    try {
      const clientData = await clientService.getClientById(id);
      const formattedData = {
        ...clientData,
        createdAt: undefined,
        updatedAt: undefined,
        id: undefined
      };
      setForm(formattedData);
    } catch (error) {
      console.error("Erreur chargement client:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!isValid()) {
      alert("Veuillez remplir les champs obligatoires (Client, Marque, Contact)");
      return;
    }

    try {
      setSuccessMessage("");
      
      if (editMode && clientId) {
        await clientService.updateClient(clientId, enhancedForm);
        setSuccessMessage("✅ Fiche client mise à jour avec succès");
      } else {
        await clientService.createClient(enhancedForm);
        setSuccessMessage("✅ Fiche client créée avec succès");
        resetForm();
      }

      if (onSuccess) {
        onSuccess();
      }

      setTimeout(() => setSuccessMessage(""), 3000);

    } catch (error) {
      console.error("Erreur:", error);
      alert(error.message || "Une erreur est survenue");
    }
  };

  const handleSetImportance = (level) => {
    handleChange({ target: { name: 'importance', value: level } });
  };

  const handleRadioChange = (value) => {
    handleChange({ target: { name: 'accessoires', value } });
  };

  const handlePrevCert = () => {
    setIsAutoPlaying(false);
    setCurrentCertIndex(prev => (prev - 1 + CERTIFICATS.length) % CERTIFICATS.length);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const handleNextCert = () => {
    setIsAutoPlaying(false);
    setCurrentCertIndex(prev => (prev + 1) % CERTIFICATS.length);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const handleDotClick = (index) => {
    setIsAutoPlaying(false);
    setCurrentCertIndex(index);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <div className="form-wrapper">
      {/* Header fixe */}
      <header className="form-header">
        <div className="header-content">
          <div className="header-left">
            <h1 className="form-title">
              {editMode ? "✏️ Modifier Client" : "➕ Nouveau Client"}
            </h1>
          </div>
          <button 
            type="submit"
            form="client-form"
            className="btn-save"
            disabled={loading}
          >
            {loading ? (
              <span className="btn-loading">⏳</span>
            ) : (
              <>
                <span>💾</span>
                <span className="btn-text">Enregistrer</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Messages */}
      {(successMessage || error) && (
        <div className="message-container">
          {successMessage && (
            <div className="message success">
              <span>✓</span> {successMessage}
            </div>
          )}
          {error && (
            <div className="message error">
              <span>⚠️</span> {error}
            </div>
          )}
        </div>
      )}

      <div className="form-container">
        {/* Formulaire principal */}
        <div className="form-main">
          <form id="client-form" onSubmit={handleSubmit} ref={formRef}>
            
            {/* Section Importance */}
            <section className="form-section">
              <div className="section-header">
                <h2>🎯 Niveau d'Importance</h2>
              </div>
              <div className="importance-selector">
                {IMPORTANCE_LEVELS.map((level) => (
                  <button
                    key={level.level}
                    type="button"
                    className={`importance-btn ${enhancedForm.importance === level.level ? 'active' : ''}`}
                    style={{ 
                      '--color': level.color,
                      '--bg-color': level.bgColor
                    }}
                    onClick={() => handleSetImportance(level.level)}
                  >
                    <span className="importance-icon">{level.icon}</span>
                    <span className="importance-label">{level.label}</span>
                  </button>
                ))}
              </div>
            </section>

            {/* Informations de base */}
            <section className="form-section">
              <div className="section-header">
                <h2>👤 Informations de Base</h2>
                <span className="required-badge">Champs obligatoires</span>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>
                    <span className="label-text">Nom du Client <span className="required">*</span></span>
                    <input
                      type="text"
                      name="client"
                      value={enhancedForm.client || ''}
                      onChange={handleChange}
                      placeholder="Saisir le nom"
                      className="form-input"
                      required
                    />
                  </label>
                </div>
                
                <div className="form-group">
                  <label>
                    <span className="label-text">Marque <span className="required">*</span></span>
                    <input
                      type="text"
                      name="marque"
                      value={enhancedForm.marque || ''}
                      onChange={handleChange}
                      placeholder="Marque principale"
                      className="form-input"
                      required
                    />
                  </label>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>
                    <span className="label-text">Contact <span className="required">*</span></span>
                    <input
                      type="text"
                      name="contact"
                      value={enhancedForm.contact || ''}
                      onChange={handleChange}
                      placeholder="Personne de contact"
                      className="form-input"
                      required
                    />
                  </label>
                </div>
                
                <div className="form-group">
                  <label>
                    <span className="label-text">Pays</span>
                    <select
                      name="pays"
                      value={enhancedForm.pays || ''}
                      onChange={handleChange}
                      className="form-select"
                    >
                      <option value="">Sélectionner</option>
                      <option value="France">🇫🇷 France</option>
                      <option value="Espagne">🇪🇸 Espagne</option>
                      <option value="Italie">🇮🇹 Italie</option>
                      <option value="Allemagne">🇩🇪 Allemagne</option>
                      <option value="UK">🇬🇧 Royaume-Uni</option>
                      <option value="USA">🇺🇸 États-Unis</option>
                    </select>
                  </label>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group full-width">
                  <label>
                    <span className="label-text">Spécialité</span>
                    <input
                      type="text"
                      name="specialite"
                      value={enhancedForm.specialite || ''}
                      onChange={handleChange}
                      placeholder="Ex: Textile, Prêt-à-porter, Luxe"
                      className="form-input"
                    />
                  </label>
                </div>
              </div>
            </section>

            {/* Données commerciales */}
            <section className="form-section">
              <div className="section-header">
                <h2>💼 Données Commerciales</h2>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>
                    <span className="label-text">💰 Target Prix (€)</span>
                    <input
                      type="number"
                      name="targetPrix"
                      value={enhancedForm.targetPrix || ''}
                      onChange={handleChange}
                      placeholder="0.00"
                      className="form-input"
                      step="0.01"
                      min="0"
                    />
                  </label>
                </div>
                
                <div className="form-group">
                  <label>
                    <span className="label-text">📦 Volume Annuel</span>
                    <input
                      type="text"
                      name="volume"
                      value={enhancedForm.volume || ''}
                      onChange={handleChange}
                      placeholder="Quantité"
                      className="form-input"
                    />
                  </label>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>
                    <span className="label-text">📅 Collections / An</span>
                    <input
                      type="text"
                      name="collection"
                      value={enhancedForm.collection || ''}
                      onChange={handleChange}
                      placeholder="Nombre"
                      className="form-input"
                    />
                  </label>
                </div>
                
                <div className="form-group">
                  <label>
                    <span className="label-text">📊 Quantité / Modèle</span>
                    <input
                      type="text"
                      name="quantite"
                      value={enhancedForm.quantite || ''}
                      onChange={handleChange}
                      placeholder="Moyenne"
                      className="form-input"
                    />
                  </label>
                </div>
              </div>
            </section>

            {/* Informations production */}
            <section className="form-section">
              <div className="section-header">
                <h2>🏭 Informations Production</h2>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>
                    <span className="label-text">MOQ</span>
                    <input
                      type="text"
                      name="moq"
                      value={enhancedForm.moq || ''}
                      onChange={handleChange}
                      placeholder="Min. Order Quantity"
                      className="form-input"
                    />
                  </label>
                </div>
                
                <div className="form-group">
                  <label>
                    <span className="label-text">Sampling Lead Time</span>
                    <input
                      type="text"
                      name="sampling"
                      value={enhancedForm.sampling || ''}
                      onChange={handleChange}
                      placeholder="4-6 semaines"
                      className="form-input"
                    />
                  </label>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group full-width">
                  <label>
                    <span className="label-text">Production Lead Time</span>
                    <input
                      type="text"
                      name="production"
                      value={enhancedForm.production || ''}
                      onChange={handleChange}
                      placeholder="8-10 semaines"
                      className="form-input"
                    />
                  </label>
                </div>
              </div>

              <div className="form-group full-width">
                <span className="label-text">Accessoires développés chez :</span>
                <div className="radio-group">
                  <label className={`radio-option ${enhancedForm.accessoires === 'Nous' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="accessoires"
                      value="Nous"
                      checked={enhancedForm.accessoires === 'Nous'}
                      onChange={handleChange}
                    />
                    <span className="radio-label">Nous</span>
                  </label>
                  
                  <label className={`radio-option ${enhancedForm.accessoires === 'Leur propre FRS' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="accessoires"
                      value="Leur propre FRS"
                      checked={enhancedForm.accessoires === 'Leur propre FRS'}
                      onChange={handleChange}
                    />
                    <span className="radio-label">Leur propre FRS</span>
                  </label>
                </div>
              </div>
            </section>

            {/* Demandes et observations */}
            <section className="form-section">
              <div className="section-header">
                <h2>📝 Demandes & Observations</h2>
              </div>
              
              <div className="form-group full-width">
                <label>
                  <textarea
                    name="demande"
                    value={enhancedForm.demande || ''}
                    onChange={handleChange}
                    placeholder="Détaillez les demandes spécifiques, préférences, historique..."
                    className="form-textarea"
                    rows={4}
                  />
                </label>
              </div>
            </section>
          </form>
        </div>

        {/* Section Certificats (sidebar) */}
        <aside className="form-sidebar">
          <div className="certificats-widget">
            <div className="widget-header">
              <h3>🏆 Nos Certificats</h3>
              <p>Normes internationales</p>
            </div>
            
            <div className="certificats-carousel">
              <div className="carousel-track">
                <div 
                  className="carousel-slides"
                  style={{
                    transform: `translateX(-${currentCertIndex * 100}%)`
                  }}
                >
                  {CERTIFICATS.map((cert, index) => (
                    <div 
                      key={cert.id} 
                      className="cert-slide"
                      style={{ background: cert.gradient }}
                    >
                      <div className="cert-badge">
                        <span className="cert-icon">{cert.icon}</span>
                      </div>
                      <h4 className="cert-name">{cert.name}</h4>
                      <p className="cert-desc">{cert.description}</p>
                      <div className="cert-count">
                        {String(index + 1).padStart(2, '0')} / {CERTIFICATS.length}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="carousel-nav">
                <button 
                  className="nav-btn prev"
                  onClick={handlePrevCert}
                  type="button"
                  aria-label="Précédent"
                >
                  ‹
                </button>
                
                <div className="carousel-dots">
                  {CERTIFICATS.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      className={`dot ${index === currentCertIndex ? 'active' : ''}`}
                      onClick={() => handleDotClick(index)}
                      aria-label={`Certificat ${index + 1}`}
                    />
                  ))}
                </div>
                
                <button 
                  className="nav-btn next"
                  onClick={handleNextCert}
                  type="button"
                  aria-label="Suivant"
                >
                  ›
                </button>
              </div>
            </div>
            
            <div className="widget-info">
              <span className="info-icon">💡</span>
              <p>Toutes nos productions respectent les normes internationales</p>
            </div>
          </div>
        </aside>
      </div>

      {/* Barre d'actions (footer) */}
      <footer className="form-footer">
        <div className="footer-actions">
          {!editMode && (
            <button 
              type="button" 
              className="btn-secondary"
              onClick={resetForm}
              disabled={loading}
            >
              <span>↺</span>
              <span className="btn-text">Effacer</span>
            </button>
          )}
          
          <div className="spacer" />
          
          <button 
            type="submit"
            form="client-form"
            className="btn-primary"
            disabled={loading}
          >
            {loading ? (
              <span className="btn-loading">
                <span className="spinner" />
                Enregistrement...
              </span>
            ) : (
              <>
                <span>💾</span>
                <span className="btn-text">
                  {editMode ? "Mettre à jour" : "Enregistrer"}
                </span>
              </>
            )}
          </button>
        </div>
      </footer>
    </div>
  );
}