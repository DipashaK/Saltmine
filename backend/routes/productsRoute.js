const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");

router.get("/user", productController.getUserProducts);

module.exports = router;