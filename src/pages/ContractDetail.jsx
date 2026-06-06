import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function ContractDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [contract, setContract] = useState(null);

  const clients = [
    { id: 1, name: "Jan Novák" },
    { id: 2, name: "Eva Malá" },
  ];

  const advisors = [
    { id: 1, name: "Petr Svoboda" },
    { id: 2, name: "Tomáš Dvořák" },
    { id: 3, name: "Lucie Černá" },
  ];

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("contracts")) || [];
    const found = data.find((c) => c.id === Number(id));
    setContract(found);
  }, [id]);

  if (!contract) {
    return <p>Smlouva nenalezena </p>;
  }

  const clientName =
    clients.find((c) => c.id === contract.clientId)?.name || "—";

  const managerName =
    advisors.find((a) => a.id === contract.managerId)?.name || "—";

  const advisorNames = contract.advisors
    .map((id) => advisors.find((a) => a.id === id)?.name)
    .filter(Boolean)
    .join(", ");

  return (
    <div>
      <h1>Detail smlouvy</h1>

      <div className="card">
        <p><strong>Evidenční číslo:</strong> {contract.evidenceNumber}</p>
        <p><strong>Instituce:</strong> {contract.institution}</p>

        <p><strong>Klient:</strong> {clientName}</p>
        <p><strong>Správce:</strong> {managerName}</p>
        <p><strong>Poradci:</strong> {advisorNames}</p>

        <p><strong>Platnost od:</strong> {contract.validFrom}</p>
        <p><strong>Ukončení:</strong> {contract.endDate || "—"}</p>
      </div>

      <button
        onClick={() => navigate("/contracts")}
        style={{ marginTop: "20px" }}
      >
        ← Zpět
      </button>
    </div>
  );
}