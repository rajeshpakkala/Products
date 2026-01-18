import React, { useState } from "react";
import { saveGadget } from "../service/gadgetApis";
import type { Gadget } from "../types/gadget";

const GadgetForm: React.FC = () => {
  const [form, setForm] = useState<Gadget>({
    gadgetName: "",
    price: 0,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await saveGadget([form]);
      alert("Gadget saved successfully");
      setForm({ gadgetName: "", price: 0 });
    } catch (err) {
      alert("Failed to save gadget");
    }
  };

  return (
    <div style={cardStyle}>
      <h3>Add Gadget</h3>

      <input
        name="gadgetName"
        placeholder="Gadget Name"
        value={form.gadgetName}
        onChange={handleChange}
      />

      <input
        name="price"
        type="number"
        placeholder="Price"
        value={form.price}
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>Save</button>
    </div>
  );
};

const cardStyle = {
  padding: "15px",
  border: "1px solid #ccc",
  marginBottom: "20px",
};

export default GadgetForm;
