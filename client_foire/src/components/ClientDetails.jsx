export default function ClientDetails({ client }) {
  if (!client) return <p>Sélectionner un client</p>;

  return (
    <div>
      <h3>Détails client</h3>
      <p><b>Client:</b> {client.client}</p>
      <p><b>Marque:</b> {client.marque}</p>
      <p><b>Pays:</b> {client.pays}</p>
      <p><b>MOQ:</b> {client.moq}</p>
      <div className="demande-lines">
        {client.demande?.split('\n').map((line, index) => (
          <p key={index}>• {line}</p>
        ))}
      </div>

    </div>
  );
}
