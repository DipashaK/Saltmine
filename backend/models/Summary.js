const mongoose = require("mongoose");

const SummarySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  products: [
    {
      title: String,
      price: String,
      rating: String,
      features: [String],
      pros: [String],
      cons: [String],
      link: String,
    },
  ],
  rawInput: String,
  aiRecommendation: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Summary", SummarySchema);