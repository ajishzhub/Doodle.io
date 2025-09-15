import { useRouter } from "next/router";
import { useEffect } from "react";
import { io } from "socket.io-client";

export default function WhiteboardPage() {
  const router = useRouter();
  const { id } = router.query;

  useEffect(() => {
    if (!id) return;

    const socket = io("http://localhost:3001"); // Your socket server URL

    socket.emit("joinBoard", id);

    socket.on("drawing", (data) => {
      console.log("Drawing data:", data);
      // handle incoming drawing data here
    });

    return () => {
      socket.disconnect();
    };
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-100">
      <h1 className="text-xl font-bold text-center">Board ID: {id}</h1>
      {/* Render whiteboard canvas here */}
    </div>
  );
}
