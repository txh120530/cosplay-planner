
import React from "react";
import MaterialList from "./MaterialList";
import TimeTracker from "./TimeTracker";

export default function CardComponent({ card, onUpdateMaterials }) {
  const materials = card.materials || [];

  const totalCost = materials.reduce((sum, m) => {
    const qty = Number(m.quantity) || 0;
    const cost = Number(m.cost) || 0;
    return sum + qty * cost;
  }, 0);

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "6px",
        padding: "8px",
        marginBottom: "8px",
        background: "#fff",
      }}
    >
{card.character && (
  <div
    style={{
      fontSize: "12px",
      color: "#555",
      marginBottom: "4px",
    }}
  >
    {card.character}
  </div>
)}

      <h4>{card.title || "Untitled Card"}</h4>
      {card.description && <p>{card.description}</p>}

      {/* MATERIALS 
      <MaterialList
        materials={materials}
        setMaterials={onUpdateMaterials}
      />

      <div style={{ marginTop: "8px" }}>
        <strong>Total Cost:</strong> ${totalCost.toFixed(2)}
      </div>
      */}

{/*      <TimeTracker
        spentTime={card.spentTime || 0}
        setSpentTime={() => {}}
      />*/}
    </div>
  );
}
