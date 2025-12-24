const mongoose = require("mongoose");

const plantSchema = new mongoose.Schema({
  name: String,
  price: Number,
  image: String,
  description: String
});

module.exports = mongoose.model("Plant", plantSchema);
