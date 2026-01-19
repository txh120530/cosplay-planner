"use client";

import React, { useState, useEffect } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import FloatingButton from "./FloatingButton";
import Modal from "./Modal";
import CardComponent from "./Card";
import styles from "./Board.module.css";
import { getBoard, saveBoard, exportBoard, importBoard } from "@/lib/boardStore";

export default function Board({ board }) {
  const boardId = board?._id;

  const [updatedBoard, setUpdatedBoard] = useState(null);
  const [activeCharacter, setActiveCharacter] = useState("ALL");

  const [isListModalOpen, setIsListModalOpen] = useState(false);
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);

  const [newListName, setNewListName] = useState("");
  const [currentListId, setCurrentListId] = useState(null);

  const [cardTitle, setCardTitle] = useState("");
  const [cardDescription, setCardDescription] = useState("");
  const [cardDueDate, setCardDueDate] = useState("");
  const [cardCharacter, setCardCharacter] = useState("");

// Load Board from locatstorage
  useEffect(() => {
    if (!boardId) return;

    const stored = getBoard(boardId);
    if (stored) {
      setUpdatedBoard(stored);
    } else {
      saveBoard(board);
      setUpdatedBoard(board);
    }
  }, [boardId, board]);

  if (!updatedBoard) return <div>Loading board...</div>;


  const characters = Array.from(
    new Set(
      updatedBoard.lists.flatMap((list) =>
        list.cards.map((c) => c.character).filter(Boolean)
      )
    )
  );


// Drag and drop
  const handleDragEnd = (result) => {
    const { source, destination, type } = result;
    if (!destination) return;

    setUpdatedBoard((prev) => {
      let lists = Array.from(prev.lists);

      // LIST REORDER
      if (type === "LIST") {
        const [moved] = lists.splice(source.index, 1);
        lists.splice(destination.index, 0, moved);
      }

      // CARD REORDER
      if (type === "CARD") {
        const sourceListIndex = lists.findIndex(
          (l) => l.id === source.droppableId
        );
        const destListIndex = lists.findIndex(
          (l) => l.id === destination.droppableId
        );

        const sourceCards = Array.from(
          lists[sourceListIndex].cards || []
        );
        const [movedCard] = sourceCards.splice(source.index, 1);

        const destCards =
          sourceListIndex === destListIndex
            ? sourceCards
            : Array.from(lists[destListIndex].cards || []);

        destCards.splice(destination.index, 0, movedCard);

        lists[sourceListIndex] = {
          ...lists[sourceListIndex],
          cards:
            sourceListIndex === destListIndex
              ? destCards
              : sourceCards,
        };

        if (sourceListIndex !== destListIndex) {
          lists[destListIndex] = {
            ...lists[destListIndex],
            cards: destCards,
          };
        }
      }

      const updated = { ...prev, lists };
      saveBoard(updated);
      return updated;
    });
  };

// Add List
  const handleAddList = () => {
    if (!newListName.trim()) return;

    setUpdatedBoard((prev) => {
      const updated = {
        ...prev,
        lists: [
          ...prev.lists,
          {
            id: `list_${Date.now()}`,
            name: newListName.trim(),
            cards: [],
          },
        ],
      };

      saveBoard(updated);
      return updated;
    });

    setNewListName("");
    setIsListModalOpen(false);
  };

  const handleDeleteList = (listId) => {
    setUpdatedBoard((prev) => {
      const updated = {
        ...prev,
        lists: prev.lists.filter((l) => l.id !== listId),
      };
      saveBoard(updated);
      return updated;
    });
  };

// Add Cards
  const handleAddCard = () => {
    if (!cardTitle.trim() || !currentListId) return;

    setUpdatedBoard((prev) => {
      const updated = {
        ...prev,
        lists: prev.lists.map((list) =>
          list.id === currentListId
            ? {
                ...list,
                cards: [
                  ...list.cards,
                  {
                    id: `card_${Date.now()}`,
                    title: cardTitle,
                    description: cardDescription,
                    dueDate: cardDueDate,
                    character: cardCharacter,
                    materials: [],
                    spentTime: 0,
                  },
                ],
              }
            : list
        ),
      };

      saveBoard(updated);
      return updated;
    });

    setCardTitle("");
    setCardDescription("");
    setCardCharacter("");
    setCardDueDate("");
    setIsCardModalOpen(false);
  };

// Import/export
  const handleExport = () => {
    const data = exportBoard();
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cosplay-planner-data.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        importBoard(parsed);
        const stored = parsed[boardId];
        if (stored) setUpdatedBoard(stored);
        alert("Data imported successfully!");
      } catch {
        alert("Invalid JSON file");
      }
    };
    reader.readAsText(file);
  };

 // Render
  return (
    <>
      <div className={styles.characterFilter}>


<label htmlFor="characterDropdown" className='font-bold'>Filter Characters: </label>
      <select 
        id="characterDropdown" 
        value={activeCharacter} 
        onChange={(e) => setActiveCharacter(e.target.value)}
      >
      <option key={"ALL"} value ={"ALL"}>ALL</option>
        {characters.map((char) => (
          <option key={char} value={char}>
            {char}
          </option>
        ))}
      </select>
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="board" direction="horizontal" type="LIST">
          {(provided) => (
            <div
              className={styles.board}
              ref={provided.innerRef}
              {...provided.droppableProps}
            >
              {updatedBoard.lists.map((list, index) => (
                <Draggable
                  draggableId={list.id}
                  index={index}
                  key={list.id}
                >
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      className={styles.list}
                    >
                      <div
                        className={styles.listHeader}
                        {...provided.dragHandleProps}
                      >
                        <span>{list.name}</span>
                        <button className="circle" onClick={() => handleDeleteList(list.id)}>
                          ✕
                        </button>
                      </div>

                      <Droppable droppableId={list.id} type="CARD">
                        {(provided) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.droppableProps}
                            className={styles.cardList}
                          >
                            {(list.cards || [])
                              .filter((card) =>
                                activeCharacter === "ALL"
                                  ? true
                                  : card.character === activeCharacter
                              )
                              .map((card, index) => (
                                <Draggable
                                  draggableId={card.id}
                                  index={index}
                                  key={card.id}
                                >
                                  {(provided) => (
                                    <div
                                      ref={provided.innerRef}
                                      {...provided.draggableProps}
                                      {...provided.dragHandleProps}
                                    >
                                      <CardComponent card={card} />
                                    </div>
                                  )}
                                </Draggable>
                              ))}

                            {provided.placeholder}
                          </div>
                        )}
                      </Droppable>

                      <button
                        onClick={() => {
                          setCurrentListId(list.id);
                          setIsCardModalOpen(true);
                        }}
                      >
                        Add Card
                      </button>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      <FloatingButton
        onAddList={() => setIsListModalOpen(true)}
        onExport={handleExport}
        onImport={handleImport}
      />

      <Modal
        isOpen={isListModalOpen}
        onClose={() => setIsListModalOpen(false)}
        title="Add Column"
      >
        <input
          value={newListName}
          onChange={(e) => setNewListName(e.target.value)}
          placeholder="Column name"
        />
        <button onClick={handleAddList}>Add</button>
      </Modal>

      <Modal
        isOpen={isCardModalOpen}
        onClose={() => setIsCardModalOpen(false)}
        title="Add Card"
      >
        <input
          placeholder="Title"
          value={cardTitle}
          onChange={(e) => setCardTitle(e.target.value)}
        />
        <textarea
          placeholder="Description"
          value={cardDescription}
          onChange={(e) => setCardDescription(e.target.value)}
        />
        <input
          placeholder="Character"
          value={cardCharacter}
          onChange={(e) => setCardCharacter(e.target.value)}
        />
        <input
          type="date"
          value={cardDueDate}
          onChange={(e) => setCardDueDate(e.target.value)}
        />
        <button onClick={handleAddCard}>Add Card</button>
      </Modal>
    </>
  );
}
