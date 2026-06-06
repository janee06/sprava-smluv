import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Contracts from "./pages/Contracts";
import ContractForm from "./components/ContractForm";
import ContractDetail from "./pages/ContractDetail";
import Clients from "./pages/Clients";
import Advisors from "./pages/Advisors";

import "./styles.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Sidebar />

        <div className="content">
          <Routes>
            {/* Dashboard */}
            <Route path="/" element={<Dashboard />} />

            {/* Contracts */}
            <Route path="/contracts" element={<Contracts />} />
            <Route path="/contracts/new" element={<ContractForm />} />
            <Route path="/contracts/:id" element={<ContractDetail />} />

            {/* Clients */}
            <Route path="/clients" element={<Clients />} />

            {/* Advisors */}
            <Route path="/advisors" element={<Advisors />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;