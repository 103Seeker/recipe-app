// backend/firebaseAdmin.js
const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json"); // keep this file private + .gitignore it

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

module.exports = admin;
