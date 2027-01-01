const productService = require("../services/productService");

const formatProduct = (product) => ({
    ...product,
    displayName: product.name.toUpperCase(),
    displayPrice: `Rs. ${product.price}`
});

const getProducts = (req, res) => {
    const data = productService.getAllProducts().map(formatProduct);

    res.status(200).json({
        success: true,
        message: "Products fetched successfully",
        total: data.length,
        data
    });
};

const createProduct = (req, res) => {
    const product = productService.createProduct(req.body);

    res.status(201).json({
        success: true,
        message: "Product created successfully",
        data: formatProduct(product)
    });
};

module.exports = { getProducts, createProduct };
