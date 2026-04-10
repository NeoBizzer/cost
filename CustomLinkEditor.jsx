// ============================================================
// components/dashboard/CustomLinkEditor.jsx
// ============================================================
import { useState } from "react";
import { motion, AnimatePresence, Reorder } from "framer-motion";
import { FiPlus, FiTrash2, FiGripVertical, FiToggleLeft, FiToggleRight } from "react-icons/fi";

const EMOJI_OPTIONS = ["🔗", "🎮", "🎵", "📸", "💼", "🛒", "📺", "✉️", "🌐", "💬", "🎯", "⚡", "🔥", "💜", "✨", "🎨", "📖", "🏆"];

export default function CustomLinkEditor({ links, onChange }) {
  const [showAdd, setShowAdd] = useState(false);
  const [newLink, setNewLink] = useState({ title: "", url: "", icon: "🔗", enabled: true });

  const addLink = () => {
    if (!newLink.title || !newLink.url) return;
    onChange([...links, { ...newLink, enabled: true }]);
    setNewLink({ title: "", url: "", icon: "🔗", enabled: true });
    setShowAdd(false);
  };

  const updateLink = (idx, field, value) => {
    onChange(links.map((l, i) => (i === idx ? { ...l, [field]: value } : l)));
  };

  const removeLink = (idx) => {
    onChange(links.filter((_, i) => i !== idx));
  };

  const toggleLink = (idx) => {
    updateLink(idx, "enabled", !links[idx].enabled);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-white font-display font-semibold">Custom Links</h2>
          <p className="text-white/40 text-sm">Add any link with a custom title</p>
        </div>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="btn-ghost text-sm py-2 px-4 flex items-center gap-2"
        >
          <FiPlus size={14} /> Add Link
        </button>
      </div>

      {/* Add new link form */}
      <AnimatePresence>
        {showAdd && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden mb-4"
          >
            <div className="glass p-4 rounded-xl space-y-3">
              <h3 className="text-sm font-medium text-white/70">New link</h3>

              {/* Icon picker */}
              <div>
                <label className="text-xs text-white/40 block mb-2">Icon</label>
                <div className="flex flex-wrap gap-2">
                  {EMOJI_OPTIONS.map((emoji) => (
                    <button
                      key={emoji}
                      onClick={() => setNewLink({ ...newLink, icon: emoji })}
                      className={`w-8 h-8 rounded-lg text-sm transition-all ${
                        newLink.icon === emoji
                          ? "bg-purple-500/30 border border-purple-500/50 scale-110"
                          : "bg-white/5 hover:bg-white/10"
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              <input
                type="text"
                className="input-dark text-sm py-2"
                placeholder="Link title (e.g. My YouTube Channel)"
                value={newLink.title}
                onChange={(e) => setNewLink({ ...newLink, title: e.target.value })}
                maxLength={60}
              />
              <input
                type="url"
                className="input-dark text-sm py-2"
                placeholder="https://..."
                value={newLink.url}
                onChange={(e) => setNewLink({ ...newLink, url: e.target.value })}
              />
              <div className="flex gap-2">
                <button
                  onClick={addLink}
                  disabled={!newLink.title || !newLink.url}
                  className="btn-primary text-sm py-2 px-4"
                >
                  Add link
                </button>
                <button onClick={() => setShowAdd(false)} className="btn-ghost text-sm py-2 px-4">Cancel</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Link list */}
      <div className="space-y-2">
        <AnimatePresence>
          {links.map((link, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className={`glass p-3 rounded-xl ${!link.enabled ? "opacity-50" : ""}`}
            >
              <div className="flex items-center gap-3">
                {/* Drag handle (visual only) */}
                <FiGripVertical size={14} className="text-white/20 flex-shrink-0 cursor-grab" />

                {/* Icon */}
                <span className="text-lg flex-shrink-0">{link.icon || "🔗"}</span>

                {/* Fields */}
                <div className="flex-1 min-w-0 space-y-1.5">
                  <input
                    type="text"
                    className="input-dark text-sm py-1.5"
                    placeholder="Title"
                    value={link.title}
                    onChange={(e) => updateLink(idx, "title", e.target.value)}
                    maxLength={60}
                  />
                  <input
                    type="url"
                    className="input-dark text-sm py-1.5 text-white/60"
                    placeholder="URL"
                    value={link.url}
                    onChange={(e) => updateLink(idx, "url", e.target.value)}
                  />
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2 flex-shrink-0">
                  <button
                    onClick={() => toggleLink(idx)}
                    className={`transition-colors ${link.enabled ? "text-purple-400" : "text-white/20"}`}
                    title={link.enabled ? "Disable" : "Enable"}
                  >
                    {link.enabled ? <FiToggleRight size={18} /> : <FiToggleLeft size={18} />}
                  </button>
                  <button
                    onClick={() => removeLink(idx)}
                    className="text-white/20 hover:text-red-400 transition-colors"
                  >
                    <FiTrash2 size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {links.length === 0 && (
          <div className="glass rounded-xl p-8 text-center">
            <p className="text-white/30 text-sm">No custom links yet. Add your first one!</p>
          </div>
        )}
      </div>
    </div>
  );
}
