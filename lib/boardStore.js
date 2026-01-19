// /lib/boardStore.js

const STORAGE_KEY = "cosplay-planner:board";

export function getBoard() {
  if (typeof window === "undefined") return null;

  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : null;
}

export function saveBoard(board) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(board));
}

export function resetBoard() {
  localStorage.removeItem(STORAGE_KEY);
}

export function exportBoard() {
  return getBoard();
}

export function importBoard(board) {
  saveBoard(board);
}
