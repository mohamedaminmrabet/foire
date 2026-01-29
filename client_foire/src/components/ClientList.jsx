import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import ClientModal from "./ClientModal";
import "./clientList.css";

export default function ClientList() {
  const [clients, setClients] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedClient, setSelectedClient] = useState(null);

  useEffect(() => {
    const fetchClients = async () => {
      const snap = await getDocs(collection(db, "clients"));
      setClients(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    };
    fetchClients();
  }, []);

  const filteredClients = clients.filter(c =>
    c.client?.toLowerCase().includes(search.toLowerCase()) ||
    c.marque?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="list-container">
      <h2>Liste des clients</h2>

      <input
        className="search"
        placeholder="Rechercher client ou marque..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* ===== TABLE (Desktop & Tablet) ===== */}
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Client</th>
              <th>Marque</th>
              <th>Pays</th>
              <th>MOQ</th>
            </tr>
          </thead>
          <tbody>
            {filteredClients.map(c => (
              <tr key={c.id} onClick={() => setSelectedClient(c)}>
                <td>{c.client}</td>
                <td>{c.marque}</td>
                <td>{c.pays}</td>
                <td>{c.moq}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ===== CARDS (Mobile) ===== */}
      <div className="cards">
        {filteredClients.map(c => (
          <div
            key={c.id}
            className="card"
            onClick={() => setSelectedClient(c)}
          >
            <h4>{c.client}</h4>
            <p><b>Marque:</b> {c.marque}</p>
            <p><b>Pays:</b> {c.pays}</p>
            <p><b>MOQ:</b> {c.moq}</p>
          </div>
        ))}
      </div>

      {selectedClient && (
        <ClientModal
          client={selectedClient}
          onClose={() => setSelectedClient(null)}
        />
      )}
    </div>
  );
}
