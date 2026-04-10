// ============================================================
// components/ProfileCard.jsx — The rendered public profile
// ============================================================
import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  FiExternalLink, FiCopy, FiMusic,
} from "react-icons/fi";
import {
  FaDiscord, FaInstagram, FaTwitter, FaYoutube,
  FaTiktok, FaTwitch, FaGithub, FaSpotify,
  FaLinkedin, FaSnapchat, FaFacebook, FaReddit,
  FaPinterest, FaTelegram, FaGlobe,
} from "react-icons/fa";
import toast from "react-hot-toast";

// ─── Icon map for social platforms ───────────────────────────
const SOCIAL_ICONS = {
  discord: { icon: FaDiscord, color: "#5865F2", label: "Discord" },
  instagram: { icon: FaInstagram, color: "#E1306C", label: "Instagram" },
  twitter: { icon: FaTwitter, color: "#1DA1F2", label: "Twitter" },
  youtube: { icon: FaYoutube, color: "#FF0000", label: "YouTube" },
  tiktok: { icon: FaTiktok, color: "#EE1D52", label: "TikTok" },
  twitch: { icon: FaTwitch, color: "#9146FF", label: "Twitch" },
  github: { icon: FaGithub, color: "#ffffff", label: "GitHub" },
  spotify: { icon: FaSpotify, color: "#1DB954", label: "Spotify" },
  linkedin: { icon: FaLinkedin, color: "#0A66C2", label: "LinkedIn" },
  snapchat: { icon: FaSnapchat, color: "#FFFC00", label: "Snapchat" },
  facebook: { icon: FaFacebook, color: "#1877F2", label: "Facebook" },
  reddit: { icon: FaReddit, color: "#FF4500", label: "Reddit" },
  pinterest: { icon: FaPinterest, color: "#E60023", label: "Pinterest" },
  telegram: { icon: FaTelegram, color: "#2AABEE", label: "Telegram" },
  website: { icon: FaGlobe, color: "#ffffff", label: "Website" },
};

// ─── Font map ─────────────────────────────────────────────────
const FONT_MAP = {
  inter: "'Inter', sans-serif",
  "space-grotesk": "'Space Grotesk', sans-serif",
  raleway: "'Raleway', sans-serif",
  poppins: "'Poppins', sans-serif",
  mono: "'Space Mono', monospace",
  syne: "'Syne', sans-serif",
};

// ─── Embed URL converter (Spotify / SoundCloud) ───────────────
function getEmbedUrl(url) {
  if (!url) return null;
  // Spotify track/playlist
  const spotifyMatch = url.match(/spotify\.com\/(track|playlist|album)\/([^?]+)/);
  if (spotifyMatch) {
    return `https://open.spotify.com/embed/${spotifyMatch[1]}/${spotifyMatch[2]}?utm_source=generator&theme=0`;
  }
  // SoundCloud
  if (url.includes("soundcloud.com")) {
    return `https://w.soundcloud.com/player/?url=${encodeURIComponent(url)}&color=%23a855f7&auto_play=false&hide_related=true&show_comments=false`;
  }
  return null;
}

export default function ProfileCard({ profile, isPreview = false }) {
  const [copied, setCopied] = useState(false);

  const theme = profile.theme || {};

  // ─── Build inline styles from theme ──────────────────────
  const getBackground = () => {
    if (theme.backgroundType === "gradient") {
      return `linear-gradient(${theme.gradientAngle || 135}deg, ${theme.gradientStart || "#0a0a0a"}, ${theme.gradientEnd || "#1a1a2e"})`;
    }
    if (theme.backgroundType === "image" && theme.backgroundImage) {
      return `url(${theme.backgroundImage})`;
    }
    return theme.backgroundColor || "#0a0a0a";
  };

  const containerStyle = {
    fontFamily: FONT_MAP[theme.fontFamily] || FONT_MAP.inter,
    color: theme.textColor || "#ffffff",
    background: getBackground(),
    backgroundSize: theme.backgroundType === "image" ? "cover" : undefined,
    backgroundPosition: theme.backgroundType === "image" ? "center" : undefined,
    backgroundAttachment: theme.backgroundType === "image" ? "fixed" : undefined,
    minHeight: "100vh",
  };

  const cardStyle = () => {
    const base = {
      borderRadius: theme.borderRadius || "12px",
      border: `1px solid ${theme.cardBorderColor || "rgba(255,255,255,0.1)"}`,
    };
    if (theme.cardStyle === "glass") {
      return { ...base, background: theme.cardColor || "rgba(255,255,255,0.05)", backdropFilter: "blur(12px)" };
    }
    if (theme.cardStyle === "solid") {
      return { ...base, background: theme.cardColor || "#1a1a2e" };
    }
    if (theme.cardStyle === "outline") {
      return { ...base, background: "transparent", border: `2px solid ${theme.accentColor || "#a855f7"}40` };
    }
    return { ...base, background: "transparent", border: "none" };
  };

  const accentColor = theme.accentColor || "#a855f7";
  const subTextColor = theme.subTextColor || "#a0a0a0";

  const copyLink = () => {
    const url = `${process.env.NEXT_PUBLIC_SITE_URL || window.location.origin}/${profile.username}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    toast.success("Link copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  const embedUrl = getEmbedUrl(profile.music?.url);

  const alignClass = {
    centered: "items-center text-center",
    left: "items-start text-left",
    right: "items-end text-right",
  }[theme.layout || "centered"];

  return (
    <div style={containerStyle} className="relative">
      {/* Banner */}
      {profile.banner && (
        <div className="relative w-full h-40 sm:h-52 overflow-hidden">
          <Image src={profile.banner} alt="Banner" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/40" />
        </div>
      )}

      {/* Content */}
      <div className={`max-w-xl mx-auto px-4 pb-12 ${profile.banner ? "pt-0" : "pt-12"}`}>
        <div className={`flex flex-col ${alignClass} gap-4`}>

          {/* Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className={`relative ${profile.banner ? "-mt-10" : "mt-4"}`}
          >
            <div
              className="w-24 h-24 rounded-full overflow-hidden border-4 flex-shrink-0"
              style={{ borderColor: accentColor + "60", boxShadow: `0 0 20px ${accentColor}30` }}
            >
              {profile.avatar ? (
                <Image src={profile.avatar} alt={profile.displayName || profile.username} fill className="object-cover" />
              ) : (
                <div
                  className="w-full h-full flex items-center justify-center text-3xl font-bold"
                  style={{ background: `linear-gradient(135deg, ${accentColor}40, ${accentColor}20)`, color: accentColor }}
                >
                  {(profile.displayName || profile.username)?.[0]?.toUpperCase()}
                </div>
              )}
            </div>
            {profile.isVerified && (
              <div
                className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-xs"
                style={{ background: accentColor }}
              >
                ✓
              </div>
            )}
          </motion.div>

          {/* Name & Bio */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className={`flex flex-col ${alignClass} gap-1`}
          >
            <h1 className="text-xl font-bold" style={{ color: theme.textColor || "#ffffff" }}>
              {profile.displayName || profile.username}
              {profile.isVerified && <span className="ml-1.5 text-sm" style={{ color: accentColor }}>✓</span>}
            </h1>
            <p className="text-sm font-medium opacity-50" style={{ color: theme.textColor }}>@{profile.username}</p>
            {profile.bio && (
              <p className="text-sm leading-relaxed mt-1 max-w-sm" style={{ color: subTextColor }}>
                {profile.bio}
              </p>
            )}
          </motion.div>

          {/* Social Links */}
          {profile.socialLinks?.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="flex flex-wrap gap-2 justify-center"
            >
              {profile.socialLinks.map((link, i) => {
                const meta = SOCIAL_ICONS[link.platform];
                if (!meta) return null;
                const Icon = meta.icon;
                return (
                  <motion.a
                    key={i}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-9 h-9 rounded-lg flex items-center justify-center transition-all"
                    style={{
                      ...cardStyle(),
                      color: meta.color,
                    }}
                    title={`${meta.label}${link.username ? ` — ${link.username}` : ""}`}
                  >
                    <Icon size={16} />
                  </motion.a>
                );
              })}
            </motion.div>
          )}

          {/* Music embed */}
          {profile.music?.enabled && embedUrl && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="w-full"
            >
              <iframe
                src={embedUrl}
                width="100%"
                height="80"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="rounded-xl"
                style={{ borderRadius: theme.borderRadius || "12px" }}
              />
            </motion.div>
          )}

          {/* Custom Links */}
          {profile.customLinks?.filter((l) => l.enabled !== false).length > 0 && (
            <div className="w-full space-y-2.5 mt-2">
              {profile.customLinks
                .filter((l) => l.enabled !== false)
                .map((link, i) => (
                  <motion.a
                    key={i}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.2 + i * 0.07 }}
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center gap-3 w-full px-5 py-3.5 text-sm font-medium transition-all"
                    style={{
                      ...cardStyle(),
                      color: theme.textColor || "#ffffff",
                    }}
                  >
                    <span>{link.icon || "🔗"}</span>
                    <span className="flex-1 text-center">{link.title}</span>
                    <FiExternalLink size={13} style={{ color: subTextColor }} />
                  </motion.a>
                ))}
            </div>
          )}

          {/* Profile URL + stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="flex items-center gap-3 mt-4"
          >
            <button
              onClick={copyLink}
              className="flex items-center gap-2 text-xs px-4 py-2 rounded-lg transition-all hover:scale-105 active:scale-95"
              style={{ ...cardStyle(), color: subTextColor }}
            >
              {copied ? "✓ Copied!" : <><FiCopy size={12} /> Copy link</>}
            </button>
            <span className="text-xs" style={{ color: subTextColor }}>
              {profile.views?.toLocaleString() || 0} views
            </span>
          </motion.div>

          {/* Powered by footer */}
          {!isPreview && (
            <a
              href="/"
              className="text-xs mt-4 opacity-30 hover:opacity-60 transition-opacity"
              style={{ color: theme.textColor }}
            >
              powered by biolink
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
