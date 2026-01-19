"use client"; 

import { useEffect, useState } from "react";
import { useRouter } from 'next/navigation'
import List from "../../components/List"; 
import Modal from "../../components/Modal"; 

export default function BoardDetail() {
  const [board, setBoard] = useState(null);
  const [error, setError] = useState(null);
  const [isCreateBoardModalOpen, setIsCreateBoardModalOpen] = useState(false); 
  const [newBoardName, setNewBoardName] = useState(""); 
  const { query } = useRouter(); 

  const defaultBoard = {
    _id: "default-board-id",
    title: "Default Board",
    lists: [
      {
        id: "default-list-id",
        name: "Default List",
        cards: [],
      },
    ],
  };

  // Fetch board details from the backend
  useEffect(() => {
    const fetchBoard = async () => {
      if (!query.id) return; 

      try {
        const response = await fetch(`/api/boards/${query.id}`);
        
        if (!response.ok) {
          setBoard(defaultBoard); 
          return;
        }

        const data = await response.json();

        if (!data) {
          setBoard(defaultBoard); 
          return;
        }

        setBoard(data); 
      } catch (err) {
        setError("Failed to fetch board");
        setBoard(defaultBoard); 
      }
    };

    fetchBoard();
  }, [query.id]);

  // If there's an error, show it
  if (error) return <div>Error: {error}</div>;

  // While the board data is being fetched, show a loading state
  if (!board) return <div>Loading...</div>;

  // Handle creating a new board
  const handleCreateBoard = async () => {
    const newBoard = { title: newBoardName, lists: [] };

    try {
      const response = await fetch("/api/boards", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newBoard),
      });

      if (!response.ok) {
        throw new Error("Failed to create board");
      }

      const data = await response.json();
      setBoard(data); 
      setIsCreateBoardModalOpen(false);
      setNewBoardName(""); 
    } catch (err) {
      setError("Failed to create board");
    }
  };

  return (
    <div>
      <h1>{board.title}</h1>
      <div>
        {board.lists.length === 0 ? (
          <p>No lists available. Add a list to get started!</p>
        ) : (
          board.lists.map((list) => (
            <List key={list.id} list={list} />
          ))
        )}
      </div>

      {isCreateBoardModalOpen && (
        <Modal onClose={() => setIsCreateBoardModalOpen(false)}>
          <h2>Create a New Board</h2>
          <input
            type="text"
            value={newBoardName}
            onChange={(e) => setNewBoardName(e.target.value)}
            placeholder="Board Name"
          />
          <button onClick={handleCreateBoard}>Create Board</button>
        </Modal>
      )}
    </div>
  );
}
