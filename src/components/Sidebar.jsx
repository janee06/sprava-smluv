import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="sidebar">
      <h2>Správce smluv</h2>

      <Link to="/">
        <div className={`menu-item ${isActive("/") ? "active" : ""}`}>
          Přehled
        </div>
      </Link>

      <Link to="/contracts">
        <div className={`menu-item ${isActive("/contracts") ? "active" : ""}`}>
          Smlouvy
        </div>
      </Link>

      <Link to="/clients">
        <div className={`menu-item ${isActive("/clients") ? "active" : ""}`}>
          Klienti
        </div>
      </Link>

      <Link to="/advisors">
        <div className={`menu-item ${isActive("/advisors") ? "active" : ""}`}>
          Poradci
        </div>
      </Link>
    </div>
  );
}