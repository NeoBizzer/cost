// ============================================================
// models/User.js — Mongoose schema for users + profiles
// ============================================================
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

// ─── Social Link Schema ───────────────────────────────────────
const SocialLinkSchema = new mongoose.Schema({
  platform: {
    type: String,
    enum: [
      "discord", "instagram", "twitter", "youtube", "tiktok",
      "twitch", "github", "spotify", "linkedin", "snapchat",
      "facebook", "reddit", "pinterest", "telegram", "website",
    ],
    required: true,
  },
  url: { type: String, required: true, trim: true },
  username: { type: String, trim: true },
});

// ─── Custom Link Schema ───────────────────────────────────────
const CustomLinkSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 60 },
  url: { type: String, required: true, trim: true },
  icon: { type: String, default: "🔗" },
  enabled: { type: Boolean, default: true },
});

// ─── Theme Schema ─────────────────────────────────────────────
const ThemeSchema = new mongoose.Schema({
  // Background type: solid | gradient | image
  backgroundType: {
    type: String,
    enum: ["solid", "gradient", "image"],
    default: "solid",
  },
  backgroundColor: { type: String, default: "#0a0a0a" },
  gradientStart: { type: String, default: "#0a0a0a" },
  gradientEnd: { type: String, default: "#1a1a2e" },
  gradientAngle: { type: Number, default: 135 },
  backgroundImage: { type: String }, // Cloudinary URL

  // Text & accent colors
  accentColor: { type: String, default: "#a855f7" },
  textColor: { type: String, default: "#ffffff" },
  subTextColor: { type: String, default: "#a0a0a0" },

  // Card/container style
  cardStyle: {
    type: String,
    enum: ["glass", "solid", "outline", "minimal"],
    default: "glass",
  },
  cardColor: { type: String, default: "rgba(255,255,255,0.05)" },
  cardBorderColor: { type: String, default: "rgba(255,255,255,0.1)" },
  borderRadius: { type: String, default: "12px" },

  // Font choice
  fontFamily: {
    type: String,
    enum: ["inter", "space-grotesk", "raleway", "poppins", "mono", "syne"],
    default: "inter",
  },

  // Layout
  layout: {
    type: String,
    enum: ["centered", "left", "right"],
    default: "centered",
  },
});

// ─── Main User Schema ─────────────────────────────────────────
const UserSchema = new mongoose.Schema(
  {
    // ── Account Info ──────────────────────────────────────────
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Invalid email format"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
      select: false, // Never return password by default
    },

    // ── Profile Info ──────────────────────────────────────────
    username: {
      type: String,
      required: [true, "Username is required"],
      unique: true,
      lowercase: true,
      trim: true,
      minlength: [3, "Username must be at least 3 characters"],
      maxlength: [30, "Username cannot exceed 30 characters"],
      match: [/^[a-z0-9_.-]+$/, "Username can only contain letters, numbers, underscores, dots, and hyphens"],
    },
    displayName: {
      type: String,
      trim: true,
      maxlength: [50, "Display name cannot exceed 50 characters"],
      default: "",
    },
    bio: {
      type: String,
      trim: true,
      maxlength: [200, "Bio cannot exceed 200 characters"],
      default: "",
    },
    avatar: { type: String, default: "" }, // Cloudinary URL
    banner: { type: String, default: "" }, // Cloudinary URL

    // ── Social & Custom Links ─────────────────────────────────
    socialLinks: [SocialLinkSchema],
    customLinks: [CustomLinkSchema],

    // ── Music Embed ───────────────────────────────────────────
    music: {
      enabled: { type: Boolean, default: false },
      url: { type: String, default: "" }, // Spotify/SoundCloud URL
      autoplay: { type: Boolean, default: false },
    },

    // ── Theme ─────────────────────────────────────────────────
    theme: { type: ThemeSchema, default: () => ({}) },

    // ── Stats ─────────────────────────────────────────────────
    views: { type: Number, default: 0 },
    isVerified: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },

    // ── SEO ───────────────────────────────────────────────────
    seoTitle: { type: String, default: "" },
    seoDescription: { type: String, default: "" },
  },
  {
    timestamps: true,
  }
);

// ─── Index for fast username lookups ─────────────────────────
UserSchema.index({ username: 1 });
UserSchema.index({ email: 1 });

// ─── Hash password before save ────────────────────────────────
UserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// ─── Compare password method ──────────────────────────────────
UserSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// ─── Public profile (strip sensitive fields) ─────────────────
UserSchema.methods.toPublicProfile = function () {
  const obj = this.toObject();
  delete obj.password;
  delete obj.email;
  delete obj.__v;
  return obj;
};

module.exports = mongoose.model("User", UserSchema);
