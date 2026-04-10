// ============================================================
// routes/upload.js — Image upload routes via Cloudinary
// ============================================================
const express = require("express");
const router = express.Router();
const { uploadAvatar, uploadBanner, uploadBackground, cloudinary } = require("../config/cloudinary");
const { protect } = require("../middleware/auth");
const User = require("../models/User");

// ─── POST /api/upload/avatar ──────────────────────────────────
router.post("/avatar", protect, (req, res) => {
  uploadAvatar.single("image")(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ error: err.message || "Upload failed" });
    }
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    try {
      // Delete old avatar from Cloudinary if it exists
      const user = await User.findById(req.user._id);
      if (user.avatar) {
        const publicId = extractPublicId(user.avatar);
        if (publicId) {
          await cloudinary.uploader.destroy(publicId).catch(console.error);
        }
      }

      // Save new URL
      await User.findByIdAndUpdate(req.user._id, { avatar: req.file.path });

      res.json({
        message: "Avatar uploaded successfully",
        url: req.file.path,
      });
    } catch (error) {
      console.error("Avatar upload error:", error);
      res.status(500).json({ error: "Server error" });
    }
  });
});

// ─── POST /api/upload/banner ──────────────────────────────────
router.post("/banner", protect, (req, res) => {
  uploadBanner.single("image")(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ error: err.message || "Upload failed" });
    }
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    try {
      const user = await User.findById(req.user._id);
      if (user.banner) {
        const publicId = extractPublicId(user.banner);
        if (publicId) {
          await cloudinary.uploader.destroy(publicId).catch(console.error);
        }
      }

      await User.findByIdAndUpdate(req.user._id, { banner: req.file.path });

      res.json({
        message: "Banner uploaded successfully",
        url: req.file.path,
      });
    } catch (error) {
      res.status(500).json({ error: "Server error" });
    }
  });
});

// ─── POST /api/upload/background ─────────────────────────────
router.post("/background", protect, (req, res) => {
  uploadBackground.single("image")(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ error: err.message || "Upload failed" });
    }
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    try {
      await User.findByIdAndUpdate(req.user._id, {
        "theme.backgroundImage": req.file.path,
        "theme.backgroundType": "image",
      });

      res.json({
        message: "Background uploaded successfully",
        url: req.file.path,
      });
    } catch (error) {
      res.status(500).json({ error: "Server error" });
    }
  });
});

// ─── Helper: Extract Cloudinary public_id from URL ───────────
function extractPublicId(url) {
  try {
    const parts = url.split("/");
    const filename = parts[parts.length - 1];
    const folder = parts[parts.length - 2];
    return `${folder}/${filename.split(".")[0]}`;
  } catch {
    return null;
  }
}

module.exports = router;
