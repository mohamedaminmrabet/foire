import { useState } from "react";
import Header from "./components/Header";
import ClientForm from "./components/ClientForm";
import ClientList from "./components/ClientList";
import ClientDetails from "./components/ClientDetails";

export default function App() {
  const [page, setPage] = useState("add");
  const [selectedClient, setSelectedClient] = useState(null);

  return (
    <>
      <Header currentPage={page} setPage={setPage} />

      <div style={{ padding: "20px" }}>
        {page === "add" && <ClientForm />}

        {page === "list" && (
          <div style={{ display: "flex", gap: "20px" }}>
            <ClientList onSelect={setSelectedClient} />
            <ClientDetails client={selectedClient} />
          </div>
        )}
      </div>
    </>
  );
}
