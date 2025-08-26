const express = require("express");
const User = require("../models/user.js");
const bcrypt = require("bcryptjs");
const authMiddleware = require("../middleware/auth.js");

const router = express.Router();

// Mettre à jour le profil utilisateur
router.put("/update", authMiddleware, async (req, res) => {
  const { name, email, password, avatar } = req.body;

  try {
    const updateData = { name, email };
    if (password) {
      updateData.password = await bcrypt.hash(password, 10);
    }
    if (avatar) {
      updateData.avatar = avatar; // ici en base64, plus tard -> stockage fichier
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      updateData,
      { new: true }
    );

    res.json({ message: "Profil mis à jour", user: updatedUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
