import { signIn, signOut, useSession } from "next-auth/react";
import { useState } from "react";
import { FiChevronDown } from "react-icons/fi"; // or any other down arrow icon

export default function UserMenu() {
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);

  if (!session) {
    return (
      <button
        onClick={() => signIn("google")}
        className="bg-gray-500 text-white px-4 py-1 rounded hover:bg-gray-600"
      >
        Sign In
      </button>
    );
  }

  const user = session.user;
  const userName = user?.name || "A";

  return (
    <div className="relative inline-block text-left">
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 cursor-pointer"
      >
        <img
          src={user?.image || userName.charAt(0).toUpperCase()}
          alt="User Avatar"
          className="w-8 h-8 rounded-full"
        />
        <FiChevronDown className="w-4 h-4 text-gray-600" />
      </div>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white border rounded shadow-lg z-10">
          <div className="px-4 py-2 text-sm text-gray-700">{user?.name}</div>
          <hr />
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-gray-100"
          >
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
}
