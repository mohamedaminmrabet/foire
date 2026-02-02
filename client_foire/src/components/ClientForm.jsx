// components/ClientForm.jsx
import { useState, useEffect, useRef } from "react";
import clientService from "../services/clients.service";
import { useClientForm } from "../hooks/useClientForm";
import Afaq from "../assets/Afaq.jpg";
import amfori from "../assets/amfori.png";
import GOTS from "../assets/GOTS.png";
import GRS from "../assets/GRS.webp";
import ICS from "../assets/ICS.jpg";
import pvh from "../assets/pvh.png";
import sedex from "../assets/sedex.png";
import "./clientForm.css";

const CERTIFICATS = [
  {
    id: 1,
    image: Afaq,
    gradient: "linear-gradient(135deg, #2196F3 0%, #1976D2 100%)"
  },
  {
    id: 2,
    image: amfori,
    gradient: "linear-gradient(135deg, #4CAF50 0%, #388E3C 100%)"
  },
  {
    id: 3,
    image: GOTS,
    gradient: "linear-gradient(135deg, #9C27B0 0%, #7B1FA2 100%)"
  },
  {
    id: 4,
    image: GRS,
    gradient: "linear-gradient(135deg, #FF9800 0%, #F57C00 100%)"
  },
  {
    id: 5,
    image: ICS,
    gradient: "linear-gradient(135deg, #00BCD4 0%, #0097A7 100%)"
  },
  {
    id: 6,
    image: pvh,
    gradient: "linear-gradient(135deg, #607D8B 0%, #455A64 100%)"
  },
  {
    id: 7,
    image: sedex,
    gradient: "linear-gradient(135deg, #795548 0%, #5D4037 100%)"
  }
];

const IMPORTANCE_LEVELS = [
  { level: "low", label: "Faible", color: "#e74c3c", icon: "🔴", bgColor: "#FFEBEE" },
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
  <option value="">🌍 Sélectionner un pays</option>

  <option value="Afghanistan">🇦🇫 Afghanistan</option>
  <option value="Afrique du Sud">🇿🇦 Afrique du Sud</option>
  <option value="Albanie">🇦🇱 Albanie</option>
  <option value="Algérie">🇩🇿 Algérie</option>
  <option value="Allemagne">🇩🇪 Allemagne</option>
  <option value="Andorre">🇦🇩 Andorre</option>
  <option value="Angola">🇦🇴 Angola</option>
  <option value="Antigua-et-Barbuda">🇦🇬 Antigua-et-Barbuda</option>
  <option value="Arabie Saoudite">🇸🇦 Arabie Saoudite</option>
  <option value="Argentine">🇦🇷 Argentine</option>
  <option value="Arménie">🇦🇲 Arménie</option>
  <option value="Australie">🇦🇺 Australie</option>
  <option value="Autriche">🇦🇹 Autriche</option>
  <option value="Azerbaïdjan">🇦🇿 Azerbaïdjan</option>

  <option value="Bahamas">🇧🇸 Bahamas</option>
  <option value="Bahreïn">🇧🇭 Bahreïn</option>
  <option value="Bangladesh">🇧🇩 Bangladesh</option>
  <option value="Barbade">🇧🇧 Barbade</option>
  <option value="Belgique">🇧🇪 Belgique</option>
  <option value="Belize">🇧🇿 Belize</option>
  <option value="Bénin">🇧🇯 Bénin</option>
  <option value="Bhoutan">🇧🇹 Bhoutan</option>
  <option value="Biélorussie">🇧🇾 Biélorussie</option>
  <option value="Bolivie">🇧🇴 Bolivie</option>
  <option value="Bosnie-Herzégovine">🇧🇦 Bosnie-Herzégovine</option>
  <option value="Botswana">🇧🇼 Botswana</option>
  <option value="Brésil">🇧🇷 Brésil</option>
  <option value="Brunei">🇧🇳 Brunei</option>
  <option value="Bulgarie">🇧🇬 Bulgarie</option>
  <option value="Burkina Faso">🇧🇫 Burkina Faso</option>
  <option value="Burundi">🇧🇮 Burundi</option>

  <option value="Cambodge">🇰🇭 Cambodge</option>
  <option value="Cameroun">🇨🇲 Cameroun</option>
  <option value="Canada">🇨🇦 Canada</option>
  <option value="Cap-Vert">🇨🇻 Cap-Vert</option>
  <option value="Chili">🇨🇱 Chili</option>
  <option value="Chine">🇨🇳 Chine</option>
  <option value="Chypre">🇨🇾 Chypre</option>
  <option value="Colombie">🇨🇴 Colombie</option>
  <option value="Comores">🇰🇲 Comores</option>
  <option value="Congo">🇨🇬 Congo</option>
  <option value="Costa Rica">🇨🇷 Costa Rica</option>
  <option value="Croatie">🇭🇷 Croatie</option>
  <option value="Cuba">🇨🇺 Cuba</option>

  <option value="Danemark">🇩🇰 Danemark</option>
  <option value="Djibouti">🇩🇯 Djibouti</option>
  <option value="Dominique">🇩🇲 Dominique</option>

  <option value="Égypte">🇪🇬 Égypte</option>
  <option value="Émirats Arabes Unis">🇦🇪 Émirats Arabes Unis</option>
  <option value="Équateur">🇪🇨 Équateur</option>
  <option value="Érythrée">🇪🇷 Érythrée</option>
  <option value="Espagne">🇪🇸 Espagne</option>
  <option value="Estonie">🇪🇪 Estonie</option>
  <option value="Eswatini">🇸🇿 Eswatini</option>
  <option value="États-Unis">🇺🇸 États-Unis</option>
  <option value="Éthiopie">🇪🇹 Éthiopie</option>

  <option value="Fidji">🇫🇯 Fidji</option>
  <option value="Finlande">🇫🇮 Finlande</option>
  <option value="France">🇫🇷 France</option>

  <option value="Gabon">🇬🇦 Gabon</option>
  <option value="Gambie">🇬🇲 Gambie</option>
  <option value="Géorgie">🇬🇪 Géorgie</option>
  <option value="Ghana">🇬🇭 Ghana</option>
  <option value="Grèce">🇬🇷 Grèce</option>
  <option value="Guatemala">🇬🇹 Guatemala</option>
  <option value="Guinée">🇬🇳 Guinée</option>
  <option value="Guyana">🇬🇾 Guyana</option>

  <option value="Haïti">🇭🇹 Haïti</option>
  <option value="Honduras">🇭🇳 Honduras</option>
  <option value="Hongrie">🇭🇺 Hongrie</option>

  <option value="Inde">🇮🇳 Inde</option>
  <option value="Indonésie">🇮🇩 Indonésie</option>
  <option value="Irak">🇮🇶 Irak</option>
  <option value="Iran">🇮🇷 Iran</option>
  <option value="Irlande">🇮🇪 Irlande</option>
  <option value="Islande">🇮🇸 Islande</option>
  <option value="Israël">🇮🇱 Israël</option>
  <option value="Italie">🇮🇹 Italie</option>

  <option value="Jamaïque">🇯🇲 Jamaïque</option>
  <option value="Japon">🇯🇵 Japon</option>
  <option value="Jordanie">🇯🇴 Jordanie</option>

  <option value="Kazakhstan">🇰🇿 Kazakhstan</option>
  <option value="Kenya">🇰🇪 Kenya</option>
  <option value="Koweït">🇰🇼 Koweït</option>

  <option value="Laos">🇱🇦 Laos</option>
  <option value="Lettonie">🇱🇻 Lettonie</option>
  <option value="Liban">🇱🇧 Liban</option>
  <option value="Libye">🇱🇾 Libye</option>
  <option value="Lituanie">🇱🇹 Lituanie</option>
  <option value="Luxembourg">🇱🇺 Luxembourg</option>

  <option value="Madagascar">🇲🇬 Madagascar</option>
  <option value="Malaisie">🇲🇾 Malaisie</option>
  <option value="Maldives">🇲🇻 Maldives</option>
  <option value="Mali">🇲🇱 Mali</option>
  <option value="Maroc">🇲🇦 Maroc</option>
  <option value="Mauritanie">🇲🇷 Mauritanie</option>
  <option value="Mexique">🇲🇽 Mexique</option>

  <option value="Niger">🇳🇪 Niger</option>
  <option value="Nigeria">🇳🇬 Nigeria</option>
  <option value="Norvège">🇳🇴 Norvège</option>
  <option value="Nouvelle-Zélande">🇳🇿 Nouvelle-Zélande</option>

  <option value="Oman">🇴🇲 Oman</option>

  <option value="Pakistan">🇵🇰 Pakistan</option>
  <option value="Palestine">🇵🇸 Palestine</option>
  <option value="Panama">🇵🇦 Panama</option>
  <option value="Paraguay">🇵🇾 Paraguay</option>
  <option value="Pays-Bas">🇳🇱 Pays-Bas</option>
  <option value="Pérou">🇵🇪 Pérou</option>
  <option value="Philippines">🇵🇭 Philippines</option>
  <option value="Pologne">🇵🇱 Pologne</option>
  <option value="Portugal">🇵🇹 Portugal</option>

  <option value="Qatar">🇶🇦 Qatar</option>

  <option value="Roumanie">🇷🇴 Roumanie</option>
  <option value="Royaume-Uni">🇬🇧 Royaume-Uni</option>
  <option value="Russie">🇷🇺 Russie</option>

  <option value="Sénégal">🇸🇳 Sénégal</option>
  <option value="Serbie">🇷🇸 Serbie</option>
  <option value="Singapour">🇸🇬 Singapour</option>
  <option value="Slovaquie">🇸🇰 Slovaquie</option>
  <option value="Slovénie">🇸🇮 Slovénie</option>
  <option value="Suisse">🇨🇭 Suisse</option>

  <option value="Tchad">🇹🇩 Tchad</option>
  <option value="Thaïlande">🇹🇭 Thaïlande</option>
  <option value="Tunisie">🇹🇳 Tunisie</option>
  <option value="Turquie">🇹🇷 Turquie</option>

  <option value="Ukraine">🇺🇦 Ukraine</option>
  <option value="Uruguay">🇺🇾 Uruguay</option>

  <option value="Vatican">🇻🇦 Vatican</option>
  <option value="Venezuela">🇻🇪 Venezuela</option>
  <option value="Vietnam">🇻🇳 Vietnam</option>

  <option value="Yémen">🇾🇪 Yémen</option>
  <option value="Zambie">🇿🇲 Zambie</option>
  <option value="Zimbabwe">🇿🇼 Zimbabwe</option>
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
                      type="text"
                      name="targetPrix"
                      value={enhancedForm.targetPrix || ''}
                      onChange={handleChange}
                      placeholder="en $/€"
                      className="form-input"
            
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
                  <img
                    src={cert.image}
                    alt="certificat"
                    className="cert-image"
                  />
                </div>


              </div>
            ))}

                </div>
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