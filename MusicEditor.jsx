// ============================================================
// components/dashboard/MusicEditor.jsx
// ============================================================
import { FiMusic, FiInfo } from "react-icons/fi";
import { FaSpotify, FaSoundcloud } from "react-icons/fa";

export default function MusicEditor({ music, onChange }) {
  const set = (field, value) => onChange({ ...music, [field]: value });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-white font-display font-semibold">Music Embed</h2>
        <p className="text-white/40 text-sm">Show a music player on your profile</p>
      </div>

      {/* Enable toggle */}
      <div className="glass p-5 rounded-xl">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-white text-sm font-medium">Enable music player</div>
            <div className="text-white/40 text-xs mt-0.5">Show an embedded music player on your profile</div>
          </div>
          <button
            onClick={() => set("enabled", !music.enabled)}
            className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${music.enabled ? "bg-purple-500" : "bg-white/10"}`}
          >
            <span
              className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${music.enabled ? "translate-x-5.5 left-0.5" : "left-0.5"}`}
              style={{ transform: music.enabled ? "translateX(20px)" : "translateX(0)" }}
            />
          </button>
        </div>
      </div>

      {music.enabled && (
        <>
          {/* URL input */}
          <div className="glass p-5 rounded-xl space-y-4">
            <div>
              <label className="block text-sm text-white/60 mb-2 font-medium flex items-center gap-2">
                <FiMusic size={14} /> Music URL
              </label>
              <input
                type="url"
                className="input-dark"
                placeholder="https://open.spotify.com/track/... or SoundCloud URL"
                value={music.url || ""}
                onChange={(e) => set("url", e.target.value)}
              />
            </div>

            {/* Autoplay */}
            <div className="flex items-center justify-between">
              <div>
                <div className="text-white text-sm font-medium">Autoplay</div>
                <div className="text-white/30 text-xs">May be blocked by browsers</div>
              </div>
              <button
                onClick={() => set("autoplay", !music.autoplay)}
                className={`relative w-11 h-6 rounded-full transition-colors ${music.autoplay ? "bg-purple-500" : "bg-white/10"}`}
              >
                <span
                  className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200"
                  style={{ transform: music.autoplay ? "translateX(20px)" : "translateX(0)", left: "2px" }}
                />
              </button>
            </div>
          </div>

          {/* Supported platforms */}
          <div className="glass p-4 rounded-xl">
            <div className="flex items-center gap-2 text-white/40 text-xs mb-3">
              <FiInfo size={12} /> Supported platforms
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-white/60">
                <FaSpotify className="text-green-400" size={14} />
                <span>Spotify</span>
                <span className="text-white/30 text-xs ml-auto">Track / Playlist / Album</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/60">
                <FaSoundcloud className="text-orange-400" size={14} />
                <span>SoundCloud</span>
                <span className="text-white/30 text-xs ml-auto">Track / Playlist</span>
              </div>
            </div>
          </div>

          {/* Preview */}
          {music.url && (
            <div className="glass p-4 rounded-xl">
              <div className="text-xs text-white/40 mb-3">Preview</div>
              {music.url.includes("spotify.com") && (() => {
                const match = music.url.match(/spotify\.com\/(track|playlist|album)\/([^?]+)/);
                if (!match) return <p className="text-white/30 text-xs">Invalid Spotify URL</p>;
                return (
                  <iframe
                    src={`https://open.spotify.com/embed/${match[1]}/${match[2]}?utm_source=generator&theme=0`}
                    width="100%"
                    height="80"
                    frameBorder="0"
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    loading="lazy"
                    className="rounded-xl"
                  />
                );
              })()}
              {music.url.includes("soundcloud.com") && (
                <iframe
                  width="100%"
                  height="80"
                  scrolling="no"
                  frameBorder="no"
                  src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(music.url)}&color=%23a855f7&auto_play=false&hide_related=true&show_comments=false`}
                  className="rounded-xl"
                />
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
