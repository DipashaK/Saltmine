const Product = require("../models/Product");

exports.getUserProducts = async (req, res) => {
  const userId = req.query.userId;
  if (!userId) return res.status(400).json({ error: "User ID required" });

  try {
    const products = await Product.find({ userId });
    res.json(products);
  } catch (err) {
    console.error("Failed to fetch products:", err);
    res.status(500).json({ error: "Failed to fetch products" });
  }
};
