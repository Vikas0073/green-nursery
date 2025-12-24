const express = require("express");
const Plant = require("../models/Plant");
const admin = require("../middleware/authMiddleware");
const multer = require("multer");
const path = require("path");

const router = express.Router();

// 🔹 Multer config (store in /uploads folder)
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// GET all plants (Public)
router.get("/", async (req, res) => {
  const plants = await Plant.find();
  res.json(plants);
});

// ADD plant (Admin only)
router.post("/", admin, upload.single("image"), async (req, res) => {
  const plant = new Plant({
    name: req.body.name,
    price: req.body.price,
    description: req.body.description,
    image: req.file.filename
  });

  await plant.save();
  res.json({ msg: "Plant added" });
});

// DELETE plant (Admin only)
router.delete("/:id", admin, async (req, res) => {
  await Plant.findByIdAndDelete(req.params.id);
  res.json({ msg: "Plant deleted" });
});

module.exports = router;
