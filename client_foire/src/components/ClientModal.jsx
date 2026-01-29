import "./clientModal.css";

export default function ClientModal({ client, onClose }) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Détails client</h3>

        <div className="modal-grid">
          <p><b>Client:</b> {client.client}</p>
          <p><b>Marque:</b> {client.marque}</p>
          <p><b>Pays:</b> {client.pays}</p>
          <p><b>Spécialité:</b> {client.specialite}</p>
          <p><b>Target prix:</b> {client.targetPrix}</p>
          <p><b>Volume:</b> {client.volume}</p>
          <p><b>Collection/an:</b> {client.collection}</p>
          <p><b>Accessoires:</b> {client.accessoires}</p>
          <p><b>MOQ:</b> {client.moq}</p>
          <p><b>Sampling lead time:</b> {client.sampling}</p>
          <p><b>Production lead time:</b> {client.production}</p>
          <p><b>Quantité / modèle:</b> {client.quantite}</p>
        </div>

        <div className="modal-text">
          <b>Sélection & demande:</b>
          <p>{client.demande}</p>
        </div>

        <button onClick={onClose}>Fermer</button>
      </div>
    </div>
  );
}
