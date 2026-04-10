// ============================================================
// routes/profile.js — Profile CRUD routes
// ============================================================
const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { protect } = require("../middleware/auth");

// ─── GET /api/profile/:username — Public profile view ─────────
router.get("/:username", async (req, res) => {
  try {
    const user = await User.findOne({
      username: req.params.username.toLowerCase(),
      isActive: true,
    });

    if (!user) {
      return res.status(404).json({ error: "Profile not found" });
    }

    // Increment view count (fire and forget)
    User.findByIdAndUpdate(user._id, { $inc: { views: 1 } }).exec();

    res.json({ profile: user.toPublicProfile() });
  } catch (error) {
    console.error("Get profile error:", error);
    res.status(500).json({ error: "Server error" });
  }
});

// ─── GET /api/profile — Get own profile (auth required) ───────
router.get("/", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json({ profile: user.toPublicProfile() });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// ─── PUT /api/profile — Update profile (auth required) ────────
router.put("/", protect, async (req, res) => {
  try {
    const {
      displayName,
      bio,
      socialLinks,
      customLinks,
      music,
      theme,
      seoTitle,
      seoDescription,
    } = req.body;

    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ error: "User not found" });

    // Update allowed fields
    if (displayName !== undefined) {
      if (displayName.length > 50) {
        return res.status(400).json({ error: "Display name too long (max 50 chars)" });
      }
      user.displayName = displayName;
    }

    if (bio !== undefined) {
      if (bio.length > 200) {
        return res.status(400).json({ error: "Bio too long (max 200 chars)" });
      }
      user.bio = bio;
    }

    if (socialLinks !== undefined) {
      if (!Array.isArray(socialLinks)) {
        return res.status(400).json({ error: "socialLinks must be an array" });
      }
      if (socialLinks.length > 20) {
        return res.status(400).json({ error: "Too many social links (max 20)" });
      }
      user.socialLinks = socialLinks;
    }

    if (customLinks !== undefined) {
      if (!Array.isArray(customLinks)) {
        return res.status(400).json({ error: "customLinks must be an array" });
      }
      if (customLinks.length > 20) {
        return res.status(400).json({ error: "Too many custom links (max 20)" });
      }
      user.customLinks = customLinks;
    }

    if (music !== undefined) {
      user.music = { ...user.music.toObject(), ...music };
    }

    if (theme !== undefined) {
      user.theme = { ...user.theme.toObject(), ...theme };
    }

    if (seoTitle !== undefined) user.seoTitle = seoTitle.slice(0, 70);
    if (seoDescription !== undefined) user.seoDescription = seoDescription.slice(0, 160);

    await user.save();

    res.json({
      message: "Profile updated successfully",
      profile: user.toPublicProfile(),
    });
  } catch (error) {
    console.error("Update profile error:", error);
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ error: messages.join(", ") });
    }
    res.status(500).json({ error: "Server error" });
  }
});

// ─── PUT /api/profile/username — Change username ──────────────
router.put("/settings/username", protect, async (req, res) => {
  try {
    const { username } = req.body;
    if (!username) return res.status(400).json({ error: "Username required" });

    const clean = username.toLowerCase().trim();

    // Validate format
    if (!/^[a-z0-9_.-]+$/.test(clean)) {
      return res.status(400).json({ error: "Invalid username format" });
    }
    if (clean.length < 3 || clean.length > 30) {
      return res.status(400).json({ error: "Username must be 3-30 characters" });
    }

    // Check availability
    const existing = await User.findOne({ username: clean });
    if (existing && existing._id.toString() !== req.user._id.toString()) {
      return res.status(409).json({ error: "Username already taken" });
    }

    await User.findByIdAndUpdate(req.user._id, { username: clean });

    res.json({ message: "Username updated", username: clean });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// ─── DELETE /api/profile — Delete account ────────────────────
router.delete("/", protect, async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.user._id, { isActive: false });
    res.json({ message: "Account deactivated successfully" });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
