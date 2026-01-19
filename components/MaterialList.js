
import React from "react";
import styles from "./Board.module.css";

export default function MaterialList({ materials = [], setMaterials }) {
  const handleAddMaterial = () => {
    setMaterials((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        materialName: "",
        quantity: "",
        cost: "",
      },
    ]);
  };

  const updateMaterial = (index, field, value) => {
    setMaterials((prev) =>
      prev.map((m, i) =>
        i === index ? { ...m, [field]: value } : m
      )
    );
  };

  const handleRemoveMaterial = (index) => {
    setMaterials((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div>
      <h5>Materials</h5>

      {materials.map((material, index) => (
        <div
          key={material.id}
          style={{
            marginBottom: "6px",
            display: "flex",
            gap: "10px",
            alignItems: "flex-end",
          }}
        >
          <div style={{ flex: "0 0 50%", display: "flex", flexDirection: "column" }}>
            <label>Material</label>
            <input
              value={material.materialName}
              onChange={(e) =>
                updateMaterial(index, "materialName", e.target.value)
              }
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <label>Quantity</label>
            <input
              type="number"
              min="0"
              value={material.quantity}
              onChange={(e) =>
                updateMaterial(index, "quantity", e.target.value)
              }
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <label>Cost</label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={material.cost}
              onChange={(e) =>
                updateMaterial(index, "cost", e.target.value)
              }
            />
          </div>

          {/* 
          <button onClick={() => handleRemoveMaterial(index)}>✕</button>
          */}
        </div>
      ))}

      <button
        onClick={handleAddMaterial}
        className={styles.addMaterialButton}
      >
        + Add Material
      </button>
    </div>
  );
}
