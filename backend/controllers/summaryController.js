require("dotenv").config();
const fs = require("fs");
const path = require("path");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const Summary = require("../models/Summary");
const Product = require("../models/Product");

const client = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const products = JSON.parse(
  fs.readFileSync(path.join(__dirname, "../mockData/products.json"), "utf-8")
);

function extractASIN(url) {
  const match = url.match(/\/dp\/([A-Z0-9]{10})/);
  return match ? match[1] : null;
}

function getProductByASIN(asin) {
  return products.find((p) => p.asin === asin);
}

exports.generateSummary = async (req, res) => {
  const { userId, products: selectedProducts, inputType, rawInput } = req.body;

  if (!userId) return res.status(400).json({ error: "User ID is required" });

  try {
    let productsToSummarize = [];

    if (inputType === "products") {
      if (!selectedProducts || selectedProducts.length === 0)
        return res.status(400).json({ error: "No products selected" });
      productsToSummarize = selectedProducts;
    } else if (inputType === "link") {
      const asin = extractASIN(rawInput);
      if (!asin)
        return res.status(400).json({ error: "Invalid Amazon link provided" });

      const product = getProductByASIN(asin);
      if (!product)
        return res.status(404).json({ error: "Product not found in mock data" });

      productsToSummarize = [product];
    } else if (inputType === "manual") {
      productsToSummarize = [
        {
          title: "Custom Product",
          features: [rawInput],
          price: "N/A",
          rating: "N/A",
        },
      ];
    } else {
      return res.status(400).json({ error: "Invalid input type" });
    }

    const prompt = `
You are an AI assistant that generates a concise product comparison.
Compare the following products in a table format:
- Include columns: Product Name, Price, Rating, Features, Pros, Cons, Recommendation.
- Keep it short: only 3 points for Features, 3 points for Pros, 3 points for Cons, and a short Recommendation.
Products JSON:
${JSON.stringify(productsToSummarize, null, 2)}
Return only a valid JSON array of products with keys: title, price, rating, features, pros, cons, recommendation.
`;

    const model = client.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);

    let aiText =
      result?.response?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    aiText = aiText.replace(/```(json)?/g, "").trim();

    let parsedProducts;
    try {
      parsedProducts = JSON.parse(aiText);
    } catch (err) {
      parsedProducts = [
        {
          title: "AI Output",
          price: "",
          rating: "",
          features: [],
          pros: [],
          cons: [],
          recommendation: aiText,
        },
      ];
    }

    const newSummary = new Summary({
      userId,
      products: parsedProducts,
      rawInput: inputType !== "products" ? rawInput : undefined,
      createdAt: new Date(),
    });
    await newSummary.save();

    for (let prod of parsedProducts) {
      const exists = await Product.findOne({ userId, title: prod.title });
      if (!exists) {
        const newProd = new Product({
          userId,
          title: prod.title,
          price: prod.price,
          rating: prod.rating,
          features: prod.features,
          pros: prod.pros,
          cons: prod.cons,
          link: inputType === "link" ? rawInput : undefined,
        });
        await newProd.save();
      }
    }

    res.json(newSummary);
  } catch (err) {
    console.error("Error generating summary:", err);
    res.status(500).json({ error: "Failed to generate AI summary" });
  }
};

exports.getUserHistory = async (req, res) => {
  try {
    const { userId } = req.params;
    const userSummaries = await Summary.find({ userId }).sort({ createdAt: -1 });
    res.json(userSummaries);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch user summaries" });
  }
};