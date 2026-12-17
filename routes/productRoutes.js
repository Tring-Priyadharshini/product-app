const express = require("express");
const { getProducts, createProduct } = require("../controllers/productController");
const { validateProduct } = require("../validators/productValidator");

const router = express.Router();

router.get("/", getProducts);
router.post("/", validateProduct, createProduct);

module.exports = router;
