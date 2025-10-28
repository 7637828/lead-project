


import React, { useState } from "react";
import LeadForm from "./components/leadForm";
import LeadList from "./components/leadList";
import "./App.css"

function App() {
  const [refresh, setRefresh] = useState(false);

  const handleAdded = () => setRefresh(!refresh);

  return (
    <div className="container my-4">
      <h2 className="text-center mb-4 fs-4">Lead Management System</h2>
      <LeadForm onAdded={handleAdded} />
      <LeadList refresh={refresh} />
    </div>
  );
}

export default App;
