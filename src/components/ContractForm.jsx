import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ContractForm() {
  const navigate = useNavigate();

  const clients = [
    { id: 1, name: "Jan Novák" },
    { id: 2, name: "Eva Malá" },
  ];

  const advisors = [
    { id: 1, name: "Petr Svoboda" },
    { id: 2, name: "Tomáš Dvořák" },
    { id: 3, name: "Lucie Černá" },
  ];

  const [form, setForm] = useState({
    evidenceNumber: "",
    institution: "",
    clientId: "",
    advisors: [],
    managerId: "",
    validFrom: "",
    endDate: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        name === "clientId" || name === "managerId"
          ? Number(value)
          : value,
    }));
  };

  const handleAdvisorsChange = (e) => {
    const selected = Array.from(e.target.selectedOptions, (opt) =>
      Number(opt.value)
    );

    setForm((prev) => ({
      ...prev,
      advisors: selected,
      // reset manager pokud není mezi nimi
      managerId: selected.includes(prev.managerId)
        ? prev.managerId
        : "",
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.advisors.length === 0) {
      alert("Musí být alespoň jeden poradce!");
      return;
    }

    if (!form.advisors.includes(form.managerId)) {
      alert("Správce musí být mezi poradci!");
      return;
    }

    const existing =
      JSON.parse(localStorage.getItem("contracts")) || [];

    const newContract = {
      id: Date.now(),
      ...form,
    };

    localStorage.setItem(
      "contracts",
      JSON.stringify([...existing, newContract])
    );

    setForm({
      evidenceNumber: "",
      institution: "",
      clientId: "",
      advisors: [],
      managerId: "",
      validFrom: "",
      endDate: "",
    });

    navigate("/contracts");
  };

  return (
    <div>
      <h1>Nová smlouva</h1>

      <form onSubmit={handleSubmit} className="card">
        {/* Evidence */}
        <input
          type="text"
          name="evidenceNumber"
          placeholder="Evidenční číslo"
          value={form.evidenceNumber}
          onChange={handleChange}
          required
        />

        {/* Institution */}
        <input
          type="text"
          name="institution"
          placeholder="Instituce"
          value={form.institution}
          onChange={handleChange}
          required
        />

        {/* Client */}
        <select
          name="clientId"
          value={form.clientId}
          onChange={handleChange}
          required
        >
          <option value="">Vyber klienta</option>
          {clients.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        {/* Advisors */}
        <select multiple onChange={handleAdvisorsChange}>
          {advisors.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>

        {/* Manager */}
        <select
          name="managerId"
          value={form.managerId}
          onChange={handleChange}
          required
        >
          <option value="">Vyber správce</option>
          {advisors
            .filter((a) => form.advisors.includes(a.id))
            .map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
        </select>

        {/* Dates */}
        <input
          type="date"
          name="validFrom"
          value={form.validFrom}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="endDate"
          value={form.endDate}
          onChange={handleChange}
        />

        {/* Submit */}
        <button type="submit">Vytvořit smlouvu</button>
      </form>
    </div>
  );
}