// src/pages/_app.tsx
import { useRouter } from "next/router";
import Header from "@/components/Header/Header";
import "@/styles/globals.css";
import "react-toastify/dist/ReactToastify.css";
import { SessionProvider } from "next-auth/react";
import { ToastContainer } from "react-toastify";

import type { AppProps } from "next/app";

export default function App({
  Component,
  pageProps: { session, ...pageProps },
}: AppProps) {
  const router = useRouter();

  // List of paths where Header should NOT appear (e.g., Login page "/")
  const noHeaderPaths = ["/"];

  const showHeader = !noHeaderPaths.includes(router.pathname);

  return (
    <SessionProvider session={session}>
      {showHeader && <Header />}
      <Component {...pageProps} />
      <ToastContainer
        position="bottom-right"
        autoClose={1500}
        hideProgressBar={true}
        closeOnClick={true}
        pauseOnHover={true}
        draggable={true}
        theme="light"
        style={{ fontSize: "14px" }}
      />
    </SessionProvider>
  );
}
