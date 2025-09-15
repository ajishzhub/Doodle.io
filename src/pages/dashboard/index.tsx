import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import Image from "next/image";
import { toast } from "react-toastify";
import { formatDate } from "@/utils/date";
import CreateBoardModal from "@/components/CreateBoardModal/CreateBoardModal";
import { fetchBoards, createBoard } from "@/services/boardApi";
import { useRouter } from "next/router";

type Board = {
  id: string;
  name: string;
  description: string;
  createdBy: string;
  createdAt: string;
};

export default function Dashboard() {
  const router = useRouter();
  const { data: session } = useSession();
  const [boards, setBoards] = useState<Board[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const loadBoards = async () => {
      try {
        const data = await fetchBoards();
        setBoards(data);
      } catch (err) {
        toast.error("Failed to fetch boards");
      }
    };
    loadBoards();
  }, []);

  const handleCreateBoard = async (name: string, description: string) => {
    const userId = session?.user?.id;
    console.log("Creating board with userId:", session);
    try {
      const data = await createBoard(name, description, userId || "unknown");
      console.log("New board created:", data);
      setBoards((prev) => [...prev, data]);
      toast.success("Board created successfully!");
    } catch (err) {
      toast.error("Failed to create board");
    }
  };

  const handleViewBoard = (boardId: string) => {
    router.push(`/board/${boardId}`);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold text-black">
            Hey, {session?.user?.name || "Guest"}
          </h1>
          <Image
            src="/Images/dashboard/hello.png"
            alt="hello"
            width={24}
            height={24}
          />
        </div>
      </div>
      {/* Button aligned to right */}
      <div className="flex justify-end mb-6">
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-cyan-700 text-white px-4 py-2 rounded hover:bg-cyan-800 transition"
        >
          Create Board
        </button>
      </div>
      <CreateBoardModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreateBoard}
      />

      <div className="overflow-x-auto text-black">
        <table className="min-w-full bg-white shadow-md rounded-lg">
          <thead className="bg-gray-200 text-black">
            <tr>
              <th className="py-2 px-4 text-left">Name</th>
              <th className="py-2 px-4 text-left">description</th>
              <th className="py-2 px-4 text-left">Created At</th>
              <th className="py-2 px-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {boards.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-4 text-center text-gray-500">
                  No boards available
                </td>
              </tr>
            ) : (
              boards.map((board) => (
                <tr key={board.id} className="border-t">
                  <td className="py-2 px-4">{board.name}</td>
                  <td className="py-2 px-4">{board.description}</td>
                  <td className="py-2 px-4">{formatDate(board.createdAt)}</td>
                  <td className="py-2 px-4 space-x-2">
                    <button
                      onClick={() => handleViewBoard(board.id)}
                      className="bg-gray-500 text-white px-3 py-1 rounded hover:bg-green-600"
                    >
                      View
                    </button>
                    <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
