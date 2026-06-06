import { useState, useEffect } from "react";

export default function Clients() {
  const [clients, setClients] = useState([]);
  const [newClient, setNewClient] = useState("");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("clients")) || [];
    setClients(data);
  }, []);

  const handleAdd = () => {
    if (!newClient.trim()) return;

    const newItem = {
      id: Date.now(),
      name: newClient,
    };

    const updated = [...clients, newItem];
    setClients(updated);

    localStorage.setItem("clients", JSON.stringify(updated));

    setNewClient("");
  };

  const handleDelete = (id) => {
    const updated = clients.filter((c) => c.id !== id);
    setClients(updated);

    localStorage.setItem("clients", JSON.stringify(updated));
  };

  return (
    <div>
      <h1>Klienti</h1>

      {/* ADD */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Jméno klienta"
          value={newClient}
          onChange={(e) => setNewClient(e.target.value)}
        />

        <button onClick={handleAdd} style={{ marginLeft: "10px" }}>
          Přidat
        </button>
      </div>

      {/* LIST */}
      <div className="card">
        {clients.map((c) => (
          <div
            key={c.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "10px 0",
              borderBottom: "1px solid #eee",
            }}
          >
            <span>{c.name}</span>

            <button
              onClick={() => handleDelete(c.id)}
              style={{ color: "red" }}
            >
              Smazat
            </button>
          </div>
        ))}

        {clients.length === 0 && <p>Žádní klienti</p>}
      </div>
    </div>
  );
}