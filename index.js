// ============================================================
// pages/index.js — Landing page
// ============================================================
import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { NextSeo } from "next-seo";
import {
  FiArrowRight, FiZap, FiLayers, FiGlobe,
  FiLink, FiMusic, FiSliders,
} from "react-icons/fi";
import useAuthStore from "../store/authStore";
import { useRouter } from "next/router";

// ─── Animation variants ───────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

const FEATURES = [
  { icon: FiLink, title: "Custom Links", desc: "Stack all your links in one stunning place. Social, portfolio, merch — everything." },
  { icon: FiSliders, title: "Full Customization", desc: "Tweak colors, fonts, backgrounds, and layouts until it's unmistakably you." },
  { icon: FiMusic, title: "Music Embed", desc: "Let your vibe speak. Embed Spotify or SoundCloud tracks on your page." },
  { icon: FiGlobe, title: "Your Own URL", desc: "Share yourdomain.com/yourname — short, clean, memorable." },
  { icon: FiLayers, title: "Glassmorphism Themes", desc: "Choose from glass, gradient, or solid card styles with blur effects." },
  { icon: FiZap, title: "Instant Preview", desc: "See changes live as you edit. No saving and refreshing required." },
];

const SOCIALS = ["Discord", "Instagram", "YouTube", "TikTok", "Twitch", "GitHub", "Spotify", "LinkedIn"];

export default function Landing() {
  const { isAuthenticated } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) router.push("/dashboard");
  }, [isAuthenticated]);

  return (
    <>
      <NextSeo
        title="BioLink — Your aesthetic link-in-bio"
        description="Create a stunning, customizable profile page with all your links, social media, and music in one place."
        openGraph={{ title: "BioLink", description: "Your aesthetic link-in-bio page" }}
      />

      <div className="min-h-screen bg-void overflow-x-hidden">
        {/* ── Ambient background orbs ── */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-purple-900/20 blur-[120px]" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-purple-800/15 blur-[100px]" />
          <div className="absolute top-[40%] left-[50%] w-[300px] h-[300px] rounded-full bg-pink-900/10 blur-[80px]" />
        </div>

        {/* ── Nav ── */}
        <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="font-display text-xl font-bold gradient-text">biolink</span>
          </motion.div>

          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link href="/login" className="text-white/60 hover:text-white text-sm font-medium transition-colors px-4 py-2">
              Sign in
            </Link>
            <Link href="/register" className="btn-primary text-sm py-2 px-5 flex items-center gap-2">
              Get started <FiArrowRight size={14} />
            </Link>
          </motion.div>
        </nav>

        {/* ── Hero ── */}
        <section className="relative z-10 text-center px-6 pt-20 pb-32 max-w-4xl mx-auto">
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 rounded-full px-4 py-1.5 text-purple-300 text-xs font-medium mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
            Free to use — no credit card needed
          </motion.div>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="font-display text-5xl sm:text-7xl font-extrabold leading-tight mb-6"
          >
            Your entire
            <br />
            <span className="gradient-text text-glow">online presence</span>
            <br />
            in one link.
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-white/50 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Build a stunning bio page with your links, socials, and music.
            Fully customizable. Completely yours.
          </motion.p>

          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="/register" className="btn-primary flex items-center justify-center gap-2 text-base py-3.5 px-8 glow-purple-sm">
              Create your page <FiArrowRight size={16} />
            </Link>
            <Link href="/login" className="btn-ghost flex items-center justify-center gap-2 text-base py-3.5 px-8">
              View demo profile
            </Link>
          </motion.div>

          {/* Floating profile card preview */}
          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-20 mx-auto max-w-sm"
          >
            <div className="glass rounded-3xl p-6 text-left glow-purple-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-2xl">
                  🌙
                </div>
                <div>
                  <div className="font-display font-bold text-white">@aesthetic.user</div>
                  <div className="text-white/50 text-sm">vibes only ✨ content creator</div>
                </div>
              </div>
              <div className="space-y-2">
                {["🎵 My Spotify Playlist", "📸 Latest Photos", "💬 Discord Server"].map((link) => (
                  <div key={link} className="link-card bg-white/5 border-white/10 text-sm text-white/80">
                    {link}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        {/* ── Social platforms strip ── */}
        <section className="relative z-10 border-y border-white/5 py-6 overflow-hidden">
          <div className="flex gap-8 items-center animate-[slide_20s_linear_infinite] whitespace-nowrap">
            {[...SOCIALS, ...SOCIALS].map((s, i) => (
              <span key={i} className="text-white/20 text-sm font-medium uppercase tracking-widest flex-shrink-0">
                {s}
              </span>
            ))}
          </div>
        </section>

        {/* ── Features grid ── */}
        <section className="relative z-10 px-6 py-24 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl font-bold mb-4">
              Everything you need.
              <span className="gradient-text"> Nothing you don't.</span>
            </h2>
            <p className="text-white/40 text-lg">Powerful tools to make your profile stand out.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map((feature, i) => (
              <motion.div
                key={feature.title}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="glass p-6 hover:border-purple-500/30 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-4 group-hover:bg-purple-500/20 transition-colors">
                  <feature.icon size={18} className="text-purple-400" />
                </div>
                <h3 className="font-display font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="relative z-10 px-6 py-24 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto glass p-12 rounded-3xl glow-purple"
          >
            <h2 className="font-display text-4xl font-bold mb-4">
              Ready to build your page?
            </h2>
            <p className="text-white/50 mb-8">
              Join thousands of creators sharing their world with a single link.
            </p>
            <Link href="/register" className="btn-primary inline-flex items-center gap-2 text-base py-3.5 px-8">
              Start for free <FiArrowRight size={16} />
            </Link>
          </motion.div>
        </section>

        {/* ── Footer ── */}
        <footer className="relative z-10 text-center py-8 text-white/20 text-sm border-t border-white/5">
          <span className="font-display font-bold text-white/30">biolink</span>
          <span className="mx-2">—</span>
          Made with 💜
        </footer>
      </div>

      <style jsx global>{`
        @keyframes slide {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </>
  );
}
