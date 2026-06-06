import { useEffect, useState } from "react";

export default function Advisors() {
  const [advisors, setAdvisors] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    const stored =
      JSON.parse(localStorage.getItem("advisors")) || [];
    setAdvisors(stored);
  }, []);

  const addAdvisor = () => {
    if (!name.trim()) return;

    const newAdvisor = {
      id: Date.now(),
      name,
    };

    const updated = [...advisors, newAdvisor];

    setAdvisors(updated);
    localStorage.setItem("advisors", JSON.stringify(updated));

    setName("");
  };

  const deleteAdvisor = (id) => {
    const updated = advisors.filter((a) => a.id !== id);
    setAdvisors(updated);
    localStorage.setItem("advisors", JSON.stringify(updated));
  };

  return (
    <div>
      <h1>Poradce</h1>

      {/* přidání */}
      <div className="card form-card">
        <label>Nový poradce</label>

        <input
          type="text"
          placeholder="Jméno poradce"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button onClick={addAdvisor}>
          Přidat poradce
        </button>
      </div>

      {/* seznam */}
      <div className="cards">
        {advisors.map((a) => (
          <div key={a.id} className="card advisor-card">
            <h3>{a.name}</h3>

            <button
              className="delete-btn"
              onClick={() => deleteAdvisor(a.id)}
            >
              Smazat
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}