import React, { useEffect, useState } from "react";
import { fetchAllGadgets } from "../service/gadgetApis";
import type { GadgetsTotal } from "../types/gadget";

const GadgetList: React.FC = () => {
  const [gadgets, setGadgets] = useState<GadgetsTotal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true; // guard

    const loadGadgets = async () => {
      try {
        const res = await fetchAllGadgets();
        if (isMounted) {
          setGadgets(res.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadGadgets();

    return () => {
      isMounted = false; // cleanup
    };
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div style={cardStyle}>
      <h3>All Gadgets</h3>

      <table border={1} width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Total Price</th>
          </tr>
        </thead>
        <tbody>
          {gadgets.map((g) => (
            <tr key={g.id}>
              <td>{g.id}</td>
              <td>{g.totalAmount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const cardStyle = {
  padding: "15px",
  border: "1px solid #ccc",
  marginBottom: "20px",
};

export default GadgetList;
