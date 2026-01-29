import "./header.css";

export default function Header({ currentPage, setPage }) {
  return (
    <header className="header">
      <h2 className="logo">King Plus</h2>

      <nav>
        <button
          className={currentPage === "list" ? "active" : ""}
          onClick={() => setPage("list")}
        >
          Liste clients
        </button>

        <button
          className={currentPage === "add" ? "active" : ""}
          onClick={() => setPage("add")}
        >
          Ajouter client
        </button>
      </nav>
    </header>
  );
}
