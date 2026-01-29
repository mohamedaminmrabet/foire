import { useState } from "react";
import Header from "./components/Header";

import ClientsPage from "./pages/ClientsPage";

export default function App() {
  const [page, setPage] = useState("add");
  

  return (
    <>
      <Header currentPage={page} setPage={setPage} />

      <div >
        {page === "add" && <ClientsPage />}

        {page === "list" && (
          <div style={{ display: "flex", gap: "20px" }}>
           
            
          </div>
        )}
      </div>
    </>
  );
}
