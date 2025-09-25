const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
  title: String,
  link: String,
  price: String,
  rating: Number,
  features: [String],
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" } 
});

module.exports = mongoose.model("Product", ProductSchema);