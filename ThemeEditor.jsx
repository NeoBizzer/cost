// ============================================================
// components/dashboard/ThemeEditor.jsx
// ============================================================
import { useState } from "react";
import { motion } from "framer-motion";
import { HexColorPicker } from "react-colorful";
import { FiUpload, FiChevronDown } from "react-icons/fi";
import { uploadAPI } from "../../lib/api";
import toast from "react-hot-toast";

const THEME_PRESETS = [
  {
    name: "Void",
    theme: { backgroundType: "solid", backgroundColor: "#050508", accentColor: "#a855f7", cardStyle: "glass", textColor: "#ffffff", subTextColor: "#a0a0a0" },
  },
  {
    name: "Midnight",
    theme: { backgroundType: "gradient", gradientStart: "#0a0a1a", gradientEnd: "#1a0a2e", gradientAngle: 135, accentColor: "#818cf8", cardStyle: "glass", textColor: "#e0e7ff", subTextColor: "#94a3b8" },
  },
  {
    name: "Sakura",
    theme: { backgroundType: "gradient", gradientStart: "#1a0010", gradientEnd: "#2e0a1a", gradientAngle: 160, accentColor: "#f472b6", cardStyle: "glass", textColor: "#fce7f3", subTextColor: "#f9a8d4" },
  },
  {
    name: "Forest",
    theme: { backgroundType: "gradient", gradientStart: "#001a0a", gradientEnd: "#0a1a0a", gradientAngle: 135, accentColor: "#4ade80", cardStyle: "glass", textColor: "#ecfdf5", subTextColor: "#86efac" },
  },
  {
    name: "Ocean",
    theme: { backgroundType: "gradient", gradientStart: "#001a2e", gradientEnd: "#000d1a", gradientAngle: 180, accentColor: "#38bdf8", cardStyle: "glass", textColor: "#e0f2fe", subTextColor: "#7dd3fc" },
  },
  {
    name: "Ember",
    theme: { backgroundType: "gradient", gradientStart: "#1a0500", gradientEnd: "#2e0a00", gradientAngle: 135, accentColor: "#fb923c", cardStyle: "glass", textColor: "#fff7ed", subTextColor: "#fdba74" },
  },
  {
    name: "Mono",
    theme: { backgroundType: "solid", backgroundColor: "#0a0a0a", accentColor: "#ffffff", cardStyle: "outline", textColor: "#ffffff", subTextColor: "#808080", fontFamily: "mono" },
  },
  {
    name: "Blush",
    theme: { backgroundType: "gradient", gradientStart: "#fdf2f8", gradientEnd: "#fce7f3", gradientAngle: 135, accentColor: "#be185d", cardStyle: "solid", cardColor: "#ffffff", textColor: "#1f2937", subTextColor: "#6b7280", cardBorderColor: "#fce7f3" },
  },
];

const CARD_STYLES = ["glass", "solid", "outline", "minimal"];
const FONT_OPTIONS = [
  { id: "inter", label: "Inter" },
  { id: "syne", label: "Syne" },
  { id: "raleway", label: "Raleway" },
  { id: "poppins", label: "Poppins" },
  { id: "mono", label: "Space Mono" },
];
const LAYOUT_OPTIONS = ["centered", "left", "right"];
const RADIUS_OPTIONS = ["0px", "6px", "12px", "16px", "24px", "9999px"];

// Color picker popover
function ColorField({ label, value, onChange }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <label className="block text-xs text-white/40 mb-1.5">{label}</label>
      <div
        className="flex items-center gap-2 input-dark py-2 cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <div className="w-5 h-5 rounded-md border border-white/20 flex-shrink-0" style={{ background: value }} />
        <span className="text-sm font-mono text-white/70">{value}</span>
      </div>
      {open && (
        <div className="absolute z-50 top-full mt-2 left-0 p-3 bg-panel border border-border rounded-xl shadow-2xl">
          <HexColorPicker color={value} onChange={onChange} />
          <input
            type="text"
            className="input-dark text-sm py-1.5 mt-2 font-mono"
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
          <button
            className="absolute top-2 right-2 text-white/40 hover:text-white text-xs"
            onClick={() => setOpen(false)}
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}

// Select field
function SelectField({ label, value, onChange, options }) {
  return (
    <div>
      <label className="block text-xs text-white/40 mb-1.5">{label}</label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="input-dark text-sm py-2 appearance-none pr-8 capitalize"
        >
          {options.map((o) => (
            <option key={typeof o === "string" ? o : o.id} value={typeof o === "string" ? o : o.id}>
              {typeof o === "string" ? o : o.label}
            </option>
          ))}
        </select>
        <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" size={14} />
      </div>
    </div>
  );
}

export default function ThemeEditor({ theme, onChange }) {
  const [bgUploading, setBgUploading] = useState(false);

  const set = (field, value) => onChange({ ...theme, [field]: value });

  const applyPreset = (preset) => {
    onChange({ ...theme, ...preset.theme });
    toast.success(`Theme "${preset.name}" applied`);
  };

  const handleBgUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBgUploading(true);
    try {
      const { data } = await uploadAPI.background(file);
      onChange({ ...theme, backgroundImage: data.url, backgroundType: "image" });
      toast.success("Background uploaded!");
    } catch {
      toast.error("Upload failed");
    } finally {
      setBgUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Presets */}
      <div>
        <h3 className="text-sm font-medium text-white/70 mb-3">Quick Themes</h3>
        <div className="grid grid-cols-4 gap-2">
          {THEME_PRESETS.map((preset) => (
            <button
              key={preset.name}
              onClick={() => applyPreset(preset)}
              className="group relative h-16 rounded-xl overflow-hidden border border-white/10 hover:border-purple-500/40 transition-all hover:scale-105"
              style={{
                background: preset.theme.backgroundType === "gradient"
                  ? `linear-gradient(${preset.theme.gradientAngle || 135}deg, ${preset.theme.gradientStart}, ${preset.theme.gradientEnd})`
                  : preset.theme.backgroundColor,
              }}
              title={preset.name}
            >
              <div
                className="absolute bottom-1 right-1 w-3 h-3 rounded-full"
                style={{ background: preset.theme.accentColor }}
              />
              <div className="absolute inset-0 flex items-end p-1.5 opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                <span className="text-white text-xs font-medium">{preset.name}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Background */}
      <div className="glass p-4 rounded-xl space-y-4">
        <h3 className="text-sm font-medium text-white/70">Background</h3>

        <SelectField
          label="Type"
          value={theme.backgroundType || "solid"}
          onChange={(v) => set("backgroundType", v)}
          options={["solid", "gradient", "image"]}
        />

        {theme.backgroundType === "solid" && (
          <ColorField label="Color" value={theme.backgroundColor || "#050508"} onChange={(v) => set("backgroundColor", v)} />
        )}

        {theme.backgroundType === "gradient" && (
          <>
            <ColorField label="Gradient Start" value={theme.gradientStart || "#0a0a0a"} onChange={(v) => set("gradientStart", v)} />
            <ColorField label="Gradient End" value={theme.gradientEnd || "#1a1a2e"} onChange={(v) => set("gradientEnd", v)} />
            <div>
              <label className="block text-xs text-white/40 mb-1.5">Angle: {theme.gradientAngle || 135}°</label>
              <input
                type="range"
                min="0"
                max="360"
                value={theme.gradientAngle || 135}
                onChange={(e) => set("gradientAngle", parseInt(e.target.value))}
                className="w-full accent-purple-500"
              />
            </div>
          </>
        )}

        {theme.backgroundType === "image" && (
          <div>
            <label className="block text-xs text-white/40 mb-1.5">Background Image</label>
            {theme.backgroundImage && (
              <div
                className="h-20 rounded-lg mb-2 bg-cover bg-center border border-white/10"
                style={{ backgroundImage: `url(${theme.backgroundImage})` }}
              />
            )}
            <label className="btn-ghost text-sm py-2 px-4 flex items-center gap-2 w-full justify-center cursor-pointer">
              {bgUploading
                ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                : <><FiUpload size={14} /> Upload background</>}
              <input type="file" accept="image/*" className="hidden" onChange={handleBgUpload} />
            </label>
          </div>
        )}
      </div>

      {/* Colors */}
      <div className="glass p-4 rounded-xl space-y-4">
        <h3 className="text-sm font-medium text-white/70">Colors</h3>
        <ColorField label="Accent Color" value={theme.accentColor || "#a855f7"} onChange={(v) => set("accentColor", v)} />
        <ColorField label="Text Color" value={theme.textColor || "#ffffff"} onChange={(v) => set("textColor", v)} />
        <ColorField label="Subtext Color" value={theme.subTextColor || "#a0a0a0"} onChange={(v) => set("subTextColor", v)} />
      </div>

      {/* Cards */}
      <div className="glass p-4 rounded-xl space-y-4">
        <h3 className="text-sm font-medium text-white/70">Cards & Layout</h3>
        <div>
          <label className="block text-xs text-white/40 mb-2">Card Style</label>
          <div className="grid grid-cols-4 gap-2">
            {CARD_STYLES.map((style) => (
              <button
                key={style}
                onClick={() => set("cardStyle", style)}
                className={`py-2 text-xs rounded-lg border transition-all capitalize
                  ${theme.cardStyle === style
                    ? "bg-purple-500/20 border-purple-500/40 text-purple-300"
                    : "bg-white/5 border-white/10 text-white/50 hover:border-white/20"
                  }`}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        {(theme.cardStyle === "solid" || theme.cardStyle === "glass") && (
          <ColorField label="Card Color" value={theme.cardColor || "rgba(255,255,255,0.05)"} onChange={(v) => set("cardColor", v)} />
        )}
        <ColorField label="Card Border Color" value={theme.cardBorderColor || "rgba(255,255,255,0.1)"} onChange={(v) => set("cardBorderColor", v)} />

        <div>
          <label className="block text-xs text-white/40 mb-2">Border Radius</label>
          <div className="grid grid-cols-3 gap-2">
            {RADIUS_OPTIONS.map((r) => (
              <button
                key={r}
                onClick={() => set("borderRadius", r)}
                className={`py-2 text-xs rounded-lg border transition-all
                  ${theme.borderRadius === r
                    ? "bg-purple-500/20 border-purple-500/40 text-purple-300"
                    : "bg-white/5 border-white/10 text-white/50 hover:border-white/20"
                  }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Typography & Layout */}
      <div className="glass p-4 rounded-xl space-y-4">
        <h3 className="text-sm font-medium text-white/70">Typography & Layout</h3>
        <SelectField label="Font" value={theme.fontFamily || "inter"} onChange={(v) => set("fontFamily", v)} options={FONT_OPTIONS} />
        <div>
          <label className="block text-xs text-white/40 mb-2">Alignment</label>
          <div className="grid grid-cols-3 gap-2">
            {LAYOUT_OPTIONS.map((l) => (
              <button
                key={l}
                onClick={() => set("layout", l)}
                className={`py-2 text-xs rounded-lg border transition-all capitalize
                  ${theme.layout === l
                    ? "bg-purple-500/20 border-purple-500/40 text-purple-300"
                    : "bg-white/5 border-white/10 text-white/50 hover:border-white/20"
                  }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
