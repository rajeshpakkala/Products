import React, { useState } from "react";
import { findByName } from "../service/gadgetApis";
import type { Gadget } from "../types/gadget";

const GadgetSearch: React.FC = () => {
  const [name, setName] = useState("");
  const [gadget, setGadget] = useState<Gadget | null>(null);

  const handleSearch = async () => {
    try {
      const res = await findByName(name);
      setGadget(res.data);
    } catch {
      alert("Gadget not found");
      setGadget(null);
    }
  };

  return (
    <div style={cardStyle}>
      <h3>Search Gadget</h3>

      <input
        placeholder="Gadget name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={handleSearch}>Search</button>

      {gadget && (
        <div>
          <p><b>Name:</b> {gadget.name}</p>
          <p><b>Price:</b> {gadget.price}</p>
        </div>
      )}
    </div>
  );
};

const cardStyle = {
  padding: "15px",
  border: "1px solid #ccc",
  marginBottom: "20px",
};

export default GadgetSearch;
