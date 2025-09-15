// src/pages/login.tsx
import Head from "next/head";
import { signIn } from "next-auth/react";

export default function Login() {
  const handleLogin = () => {
    signIn("google", { callbackUrl: "/dashboard" }); // 👈 Redirect here after login
  };
  return (
    <>
      <Head>
        <title>Login</title>
      </Head>
      <main className="flex flex-col items-center justify-center h-screen bg-gray-100">
        <h1 className="text-4xl font-bold mb-6 text-cyan-700">
          Login to Doodle.ioooo
        </h1>
        <button
          className="bg-cyan-700 text-white px-6 py-3 rounded hover:bg-cyan-800 transition"
          onClick={() => signIn("google")}
        >
          Sign in with Google
        </button>
      </main>
    </>
  );
}
