"use client";

import { useEffect, useState } from "react";
import Board from "../components/Board";
import { getBoard, saveBoard } from "@/lib/boardStore";

export default function HomePage() {
  const [board, setBoard] = useState(null);


  useEffect(() => {
    let stored = getBoard();

    if (!stored) {
      stored = {
        _id: "default-board",
        title: "Cosplay Planner",
        lists: [],
      };

      saveBoard(stored);
    }

    setBoard(stored);
  }, []);

  if (!board) return <div>Loading board...</div>;

  return (
    <div className="main-container">
      <Board board={board} />
    </div>
  );
}
