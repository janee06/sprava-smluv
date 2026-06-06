import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const navigate = useNavigate();

  const [contracts, setContracts] = useState([]);
  const [clients, setClients] = useState([]);
  const [advisors, setAdvisors] = useState([]);

  useEffect(() => {
    setContracts(JSON.parse(localStorage.getItem("contracts")) || []);
    setClients(JSON.parse(localStorage.getItem("clients")) || []);
    setAdvisors(JSON.parse(localStorage.getItem("advisors")) || []);
  }, []);

  const chartData = Object.values(
    contracts.reduce((acc, contract) => {
      const key = contract.institution;

      if (!acc[key]) {
        acc[key] = { name: key, value: 0 };
      }

      acc[key].value++;
      return acc;
    }, {})
  );

  const activeContracts = contracts.filter(
    (c) => !c.endDate || new Date(c.endDate) > new Date()
  );

  return (
    <div>
      <h1>Přehled</h1>

      {/* CARDS */}
      <div className="cards">
        <div className="card">
          <p>Celkový počet smluv</p>
          <div className="big-number">{contracts.length}</div>
        </div>

        <div className="card">
          <p>Aktivní smlouvy</p>
          <div className="big-number" style={{ color: "#7c3aed" }}>
            {activeContracts.length}
          </div>
        </div>

        <div className="card">
          <p>Celkový počet klientů</p>
          <div className="big-number">{clients.length}</div>
        </div>

        <div className="card">
          <p>Celkový počet poradců</p>
          <div className="big-number">{advisors.length}</div>
        </div>
      </div>

      {/* CHART */}
      <div className="card" style={{ marginTop: "30px" }}>
        <h3>Smlouvy podle instituce</h3>

        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={chartData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#7c3aed" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* QUICK ACTIONS */}
      <div className="card quick-actions" style={{ marginTop: "30px" }}>
        <h3>Rychlé akce</h3>

        <button onClick={() => navigate("/contracts/new")}>
          Vytvořit novou smlouvu
        </button>

        <button onClick={() => navigate("/clients/new")}>
          Přidat nového klienta
        </button>

        <button onClick={() => navigate("/advisors")}>
          Přidat nového poradce
        </button>
      </div>
    </div>
  );
}