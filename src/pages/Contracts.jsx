import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Contracts() {
  const navigate = useNavigate();

  const [contracts, setContracts] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("contracts")) || [];
    setContracts(data);
  }, []);

  const handleDelete = (id) => {
    const updated = contracts.filter((c) => c.id !== id);
    setContracts(updated);

    localStorage.setItem("contracts", JSON.stringify(updated));
  };

  return (
    <div>
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1>Smlouvy</h1>

        <button
          onClick={() => navigate("/contracts/new")}
          style={{
            padding: "10px 15px",
            background: "#7c3aed",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          + Nová smlouva
        </button>
      </div>

      {/* TABLE */}
      <div className="card" style={{ marginTop: "20px" }}>
        <table width="100%" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr
              style={{
                textAlign: "left",
                borderBottom: "1px solid #ddd",
              }}
            >
              <th>Evidenční číslo</th>
              <th>Instituce</th>
              <th>Klient (ID)</th>
              <th>Správce (ID)</th>
              <th>Platnost od</th>
              <th>Ukončení</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {contracts.map((c) => (
              <tr
                key={c.id}
                style={{ borderBottom: "1px solid #eee" }}
              >
                <td>{c.evidenceNumber}</td>
                <td>{c.institution}</td>
                <td>{c.clientId}</td>
                <td>{c.managerId}</td>
                <td>{c.validFrom}</td>
                <td>{c.endDate}</td>

                <td>
                  <button
                    onClick={() => navigate(`/contracts/${c.id}`)}
                    style={{ marginRight: "10px" }}
                  >
                    Detail
                  </button>

                  <button
                    onClick={() => handleDelete(c.id)}
                    style={{ color: "red" }}
                  >
                    Smazat
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {contracts.length === 0 && <p>Žádné smlouvy</p>}
      </div>
    </div>
  );
}