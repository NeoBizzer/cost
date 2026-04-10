// ============================================================
// components/dashboard/SocialLinkEditor.jsx
// ============================================================
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiTrash2, FiChevronDown } from "react-icons/fi";
import {
  FaDiscord, FaInstagram, FaTwitter, FaYoutube,
  FaTiktok, FaTwitch, FaGithub, FaSpotify,
  FaLinkedin, FaSnapchat, FaFacebook, FaReddit,
  FaPinterest, FaTelegram, FaGlobe,
} from "react-icons/fa";

const PLATFORMS = [
  { id: "discord", label: "Discord", icon: FaDiscord, color: "#5865F2", placeholder: "https://discord.gg/..." },
  { id: "instagram", label: "Instagram", icon: FaInstagram, color: "#E1306C", placeholder: "https://instagram.com/username" },
  { id: "twitter", label: "Twitter / X", icon: FaTwitter, color: "#1DA1F2", placeholder: "https://twitter.com/username" },
  { id: "youtube", label: "YouTube", icon: FaYoutube, color: "#FF0000", placeholder: "https://youtube.com/@channel" },
  { id: "tiktok", label: "TikTok", icon: FaTiktok, color: "#EE1D52", placeholder: "https://tiktok.com/@username" },
  { id: "twitch", label: "Twitch", icon: FaTwitch, color: "#9146FF", placeholder: "https://twitch.tv/username" },
  { id: "github", label: "GitHub", icon: FaGithub, color: "#ffffff", placeholder: "https://github.com/username" },
  { id: "spotify", label: "Spotify", icon: FaSpotify, color: "#1DB954", placeholder: "https://open.spotify.com/user/..." },
  { id: "linkedin", label: "LinkedIn", icon: FaLinkedin, color: "#0A66C2", placeholder: "https://linkedin.com/in/username" },
  { id: "snapchat", label: "Snapchat", icon: FaSnapchat, color: "#FFFC00", placeholder: "https://snapchat.com/add/username" },
  { id: "facebook", label: "Facebook", icon: FaFacebook, color: "#1877F2", placeholder: "https://facebook.com/username" },
  { id: "reddit", label: "Reddit", icon: FaReddit, color: "#FF4500", placeholder: "https://reddit.com/u/username" },
  { id: "pinterest", label: "Pinterest", icon: FaPinterest, color: "#E60023", placeholder: "https://pinterest.com/username" },
  { id: "telegram", label: "Telegram", icon: FaTelegram, color: "#2AABEE", placeholder: "https://t.me/username" },
  { id: "website", label: "Website", icon: FaGlobe, color: "#ffffff", placeholder: "https://yourwebsite.com" },
];

export default function SocialLinkEditor({ links, onChange }) {
  const [showAdd, setShowAdd] = useState(false);
  const [selected, setSelected] = useState(PLATFORMS[0].id);

  const addLink = () => {
    const platform = PLATFORMS.find((p) => p.id === selected);
    if (!platform) return;
    onChange([...links, { platform: selected, url: "", username: "" }]);
    setShowAdd(false);
  };

  const updateLink = (idx, field, value) => {
    const updated = links.map((l, i) => (i === idx ? { ...l, [field]: value } : l));
    onChange(updated);
  };

  const removeLink = (idx) => {
    onChange(links.filter((_, i) => i !== idx));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-white font-display font-semibold">Social Links</h2>
          <p className="text-white/40 text-sm">Add your social media profiles</p>
        </div>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="btn-ghost text-sm py-2 px-4 flex items-center gap-2"
        >
          <FiPlus size={14} /> Add
        </button>
      </div>

      {/* Platform picker */}
      <AnimatePresence>
        {showAdd && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden mb-4"
          >
            <div className="glass p-4 rounded-xl space-y-3">
              <div>
                <label className="text-xs text-white/40 block mb-2">Platform</label>
                <div className="relative">
                  <select
                    value={selected}
                    onChange={(e) => setSelected(e.target.value)}
                    className="input-dark appearance-none pr-8 text-sm"
                  >
                    {PLATFORMS.map((p) => (
                      <option key={p.id} value={p.id}>{p.label}</option>
                    ))}
                  </select>
                  <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" size={14} />
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={addLink} className="btn-primary text-sm py-2 px-4">Add platform</button>
                <button onClick={() => setShowAdd(false)} className="btn-ghost text-sm py-2 px-4">Cancel</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Link list */}
      <div className="space-y-3">
        <AnimatePresence>
          {links.map((link, idx) => {
            const meta = PLATFORMS.find((p) => p.id === link.platform);
            if (!meta) return null;
            const Icon = meta.icon;
            return (
              <motion.div
                key={`${link.platform}-${idx}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="glass p-4 rounded-xl"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: meta.color + "20", color: meta.color }}
                  >
                    <Icon size={14} />
                  </div>
                  <span className="text-sm font-medium text-white">{meta.label}</span>
                  <button
                    onClick={() => removeLink(idx)}
                    className="ml-auto text-white/30 hover:text-red-400 transition-colors"
                  >
                    <FiTrash2 size={14} />
                  </button>
                </div>
                <input
                  type="url"
                  className="input-dark text-sm py-2"
                  placeholder={meta.placeholder}
                  value={link.url}
                  onChange={(e) => updateLink(idx, "url", e.target.value)}
                />
                <input
                  type="text"
                  className="input-dark text-sm py-2 mt-2"
                  placeholder="Display username (optional)"
                  value={link.username || ""}
                  onChange={(e) => updateLink(idx, "username", e.target.value)}
                />
              </motion.div>
            );
          })}
        </AnimatePresence>

        {links.length === 0 && (
          <div className="glass rounded-xl p-8 text-center">
            <p className="text-white/30 text-sm">No social links yet. Add some above!</p>
          </div>
        )}
      </div>
    </div>
  );
}
