import React, { useState } from "react";

export default function CardModal({ isOpen, onClose, onAddCard, listId }) {
  const [cardTitle, setCardTitle] = useState("");
  const [cardDescription, setCardDescription] = useState("");


  const handleSubmit = (e) => {
    e.preventDefault();
    if (cardTitle.trim() !== "") {
      onAddCard(listId, cardTitle, cardDescription); 
      setCardTitle(""); 
      setCardDescription("");
      onClose(); 
    } else {
      alert("Card title cannot be empty");
    }
  };

  if (!isOpen) return null; 

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Add a New Card</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={cardTitle}
            onChange={(e) => setCardTitle(e.target.value)}
            placeholder="Enter task title"
            required
          />
          <input
            type="text"
            value={cardDescription}
            onChange={(e) => setCardDescription(e.target.value)}
            placeholder="Enter a Brief Description"
            required
          />
          <button type="submit">Add Card</button>
        </form>
        <button className="close-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
