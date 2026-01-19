"use client";


import React, { useState, useRef } from "react";

export default function FloatingButton({
  onAddList,
  onExport,
  onImport,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const fileInputRef = useRef(null);

  const toggleMenu = () => setIsOpen((prev) => !prev);

  return (
    <div>
      {/* Floating + Button */}
      <button
        onClick={toggleMenu}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          backgroundColor: "black",
          color: "white",
          border: "none",
          borderRadius: "50%",
          fontSize: "24px",
          cursor: "pointer",
          zIndex: 1000,
          height: "48px",
          width: "48px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        +
      </button>

      {/* Menu */}
      {isOpen && (
        <div
          style={{
            position: "fixed",
            bottom: "80px",
            right: "20px",
            backgroundColor: "white",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            borderRadius: "8px",
            padding: "10px",
            zIndex: 999,
            minWidth: "160px",
          }}
        >
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            <li>
              <button
                style={menuItemStyle}
                onClick={() => {
                  onAddList();
                  setIsOpen(false);
                }}
              >
                Add a Column
              </button>
            </li>
<hr />
            <li>
              <button
                style={menuItemStyle}
                onClick={() => {
                  onExport();
                  setIsOpen(false);
                }}
              >
                Export Data
              </button>
            </li>

            <li>
              <button
                style={menuItemStyle}
                onClick={() => fileInputRef.current.click()}
              >
                Import Data
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                onChange={(e) => {
                  onImport(e);
                  setIsOpen(false);
                }}
                style={{ display: "none" }}
              />
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}

const menuItemStyle = {
  backgroundColor: "#007bff",
  color: "white",
  border: "none",
  borderRadius: "4px",
  padding: "10px",
  width: "100%",
  textAlign: "left",
  cursor: "pointer",
  marginBottom: "6px",
};
