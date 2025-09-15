// src/services/boardApi.ts

export async function createBoard(
  name: string,
  description: string,
  createdBy: string
) {
  const res = await fetch("/api/boards", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, description }),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || "Failed to create board");
  }

  return res.json();
}

export async function deleteBoard(boardId: string) {
  const res = await fetch(`/api/boards/${boardId}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || "Failed to delete board");
  }

  return res.json();
}

export async function fetchBoards() {
  const res = await fetch("/api/boards", {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || "Failed to fetch boards");
  }

  return res.json();
}
export async function fetchBoardById(boardId: string) {
  const res = await fetch(`/api/boards/${boardId}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || "Failed to fetch board");
  }

  return res.json();
}
