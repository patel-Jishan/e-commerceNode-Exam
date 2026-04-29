const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  name: String,
  price: Number,
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  category: { type: mongoose.Schema.Types.ObjectId, ref: "Category" }
});

module.exports = mongoose.model("Product", schema);