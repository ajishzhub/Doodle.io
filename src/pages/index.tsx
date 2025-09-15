"use client";

import { signIn, useSession } from "next-auth/react";
import { useEffect } from "react";

const handleLogin = () => {
  signIn("google", { callbackUrl: "/dashboard" });
};

export default function Home() {
  const { data: session } = useSession();
  console.log("Session data:", session);

  useEffect(() => {
    const storeUser = async () => {
      if (session?.user?.email) {
        console.log("Storing user:", session.user); // 👈 Check this
        await fetch("/api/user", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: session.user.name,
            email: session.user.email,
            image: session.user.image,
          }),
        });
      }
    };

    storeUser();
  }, [session]);

  return (
    <main className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h1 className="text-4xl font-bold mb-6 text-cyan-700">
        Welcome to Doodle.io
      </h1>
      <button
        className="bg-cyan-700 text-white px-6 py-3 rounded hover:bg-cyan-800 transition"
        onClick={handleLogin}
      >
        Sign in with Google
      </button>
    </main>
  );
}

export const metadata = {
  title: "Login",
};
