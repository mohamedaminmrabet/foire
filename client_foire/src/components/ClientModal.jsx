import "./clientModal.css";

export default function ClientModal({ client, onClose }) {

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay">
      <div className="modal print-area">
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
          {client.demande?.split('\n').map((line, index) => (
            <p key={index}>• {line}</p>
          ))}
        </div>


        <div className="modal-actions no-print">
          <button onClick={handlePrint}>Imprimer</button>
          <button onClick={onClose}>Fermer</button>
        </div>
      </div>
    </div>
  );
}
