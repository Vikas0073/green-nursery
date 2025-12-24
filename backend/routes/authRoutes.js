const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

// ================= REGISTER =================
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 🔹 Check if email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ msg: "Email already registered" });
    }

    // 🔹 Hash password
    const hashed = await bcrypt.hash(password, 10);

    // 🔹 Create user
    const user = new User({
      name,
      email,
      password: hashed
    });

    await user.save();

    res.json({ msg: "User Registered Successfully" });
  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({ msg: "Server error" });
  }
});

// ================= LOGIN =================
// ================= LOGIN (WITH NAME OR EMAIL) =================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // 🔹 Allow login by name OR email
    const user = await User.findOne({
      $or: [{ email: email }, { name: email }]
    });

    if (!user) {
      return res.status(400).json({ msg: "Invalid name/email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: "Invalid name/email or password" });
    }

    const token = jwt.sign(
      { id: user._id, isAdmin: user.isAdmin },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      msg: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin
      }
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ msg: "Server error" });
  }
});


module.exports = router;
