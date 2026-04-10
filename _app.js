// ============================================================
// pages/_app.js — Next.js App wrapper with providers
// ============================================================
import { useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { Toaster } from "react-hot-toast";
import useAuthStore from "../store/authStore";
import "../styles/globals.css";

export default function App({ Component, pageProps, router }) {
  const init = useAuthStore((state) => state.init);

  // Initialize auth state from localStorage on mount
  useEffect(() => {
    init();
  }, [init]);

  return (
    <>
      {/* Global toast notifications */}
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#12121c",
            color: "#ffffff",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "12px",
            fontSize: "14px",
          },
          success: {
            iconTheme: { primary: "#a855f7", secondary: "#12121c" },
          },
          error: {
            iconTheme: { primary: "#ef4444", secondary: "#12121c" },
          },
        }}
      />

      {/* Animated page transitions */}
      <AnimatePresence mode="wait">
        <Component {...pageProps} key={router.pathname} />
      </AnimatePresence>
    </>
  );
}
