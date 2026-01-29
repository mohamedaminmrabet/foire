export default function ClientDetails({ client }) {
  if (!client) return <p>Sélectionner un client</p>;

  return (
    <div>
      <h3>Détails client</h3>
      <p><b>Client:</b> {client.client}</p>
      <p><b>Marque:</b> {client.marque}</p>
      <p><b>Pays:</b> {client.pays}</p>
      <p><b>MOQ:</b> {client.moq}</p>
      <p><b>Demande:</b> {client.demande}</p>
    </div>
  );
}
