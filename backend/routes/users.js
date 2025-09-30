// backend/routes/users.js
const express = require("express");
const admin = require("../firebaseAdmin");
const User = require("../models/User");

const router = express.Router();

/**
 * Save/register user profile in MongoDB after Firebase signup
 */
router.post("/api/users", async (req, res) => {
  try {
    // Get and validate Firebase ID token
    const authHeader = req.headers.authorization || "";
    if (!authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "No token provided" });
    }

    const idToken = authHeader.split(" ")[1];
    const decoded = await admin.auth().verifyIdToken(idToken);

    // Body data
    const { uid, name, email } = req.body;

    // Ensure token matches either uid OR email
    if (decoded.uid !== uid && decoded.email !== email) {
      return res.status(403).json({ error: "Token and body mismatch" });
    }

    // Find or create user in MongoDB
    let user = await User.findOne({ uid: decoded.uid });
    if (!user) {
      user = new User({
        uid: decoded.uid,
        name: name || decoded.name || "",
        email: email || decoded.email,
      });
      await user.save();
    } else {
      // Update user if data changed
      if (name && user.name !== name) user.name = name;
      if (email && user.email !== email) user.email = email;
      await user.save();
    }

    return res.json({
      message: "User saved successfully",
      user: {
        uid: user.uid,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
      },
    });
  } catch (err) {
    console.error("❌ Error in /api/users:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
