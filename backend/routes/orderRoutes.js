const express = require("express");
const Order = require("../models/Order");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", auth, async (req, res) => {
  const order = new Order(req.body);
  await order.save();
  res.json({ msg: "Order Placed" });
});

module.exports = router;
