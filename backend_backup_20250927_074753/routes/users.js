// backend/routes/users.js
const express = require("express");
const admin = require("../firebaseAdmin");
const User = require("../models/User");

const router = express.Router();

// Save / register user profile in Mongo after Firebase signup
router.post("/api/users", async (req, res) => {
  try {
    const authHeader = req.headers.authorization || "";
    if (!authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "No token provided" });
    }
    const idToken = authHeader.split(" ")[1];
    const decoded = await admin.auth().verifyIdToken(idToken); // verify Firebase token

    const { uid, name, email } = req.body;

    if (decoded.uid !== uid && decoded.email !== email) {
      return res.status(403).json({ error: "Token and body mismatch" });
    }

    let user = await User.findOne({ uid: decoded.uid });
    if (!user) {
      user = new User({
        uid: decoded.uid,
        name: name || decoded.name || "",
        email: email || decoded.email,
      });
      await user.save();
    }

    return res.json({ message: "User saved", user });
  } catch (err) {
    console.error("Error in /api/users:", err);
    return res.status(401).json({ error: err.message });
  }
});

module.exports = router;
