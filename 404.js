// ============================================================
// pages/404.js — Custom 404 page
// ============================================================
import Link from "next/link";
import { motion } from "framer-motion";
import { NextSeo } from "next-seo";

export default function NotFound() {
  return (
    <>
      <NextSeo title="404 — Page not found" noindex />
      <div className="min-h-screen bg-void flex items-center justify-center px-4">
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-purple-900/15 blur-[120px]" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center relative z-10"
        >
          <div className="font-display text-8xl font-black gradient-text mb-4">404</div>
          <h1 className="text-2xl font-semibold text-white mb-2">Page not found</h1>
          <p className="text-white/40 mb-8">This page doesn&apos;t exist or was removed.</p>
          <Link href="/" className="btn-primary inline-flex items-center gap-2">
            Back to home
          </Link>
        </motion.div>
      </div>
    </>
  );
}
