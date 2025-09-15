import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";
import UserProfile from "@/components/UserProfileIcon/UserProfileIcon";
const Header = () => {
  const { data: session } = useSession();

  return (
    <header className="bg-white shadow-md py-4 px-8 flex justify-between items-center">
      <Link href="/dashboard">
        <span className="text-2xl font-extrabold text-cyan-800 cursor-pointer">
          Doodle.io
        </span>
      </Link>

      <nav className="flex items-center space-x-4">
        <Link href="/dashboard" className="text-gray-600 hover:text-blue-600">
          Dashboard
        </Link>
        <Link href="/boards" className="text-gray-600 hover:text-blue-600">
          Boards
        </Link>
        <UserProfile />
      </nav>
    </header>
  );
};

export default Header;
