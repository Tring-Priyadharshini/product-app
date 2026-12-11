const express = require("express");
const app = express();
const port = process.env.PORT || 3000;
app.use(express.json());

let products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 },
    { id: 3, name: "Chair", price: 3000 }
];

app.get("/products", (req, res) => {
    let result = [];

    for (let i = 0; i < products.length; i++) {
        let product = products[i];

        let item = {
            id: product.id,
            name: product.name,
            price: product.price,
            displayName: product.name.toUpperCase(),
            displayPrice: "Rs. " + product.price
        };

        result.push(item);
    }

    res.status(200).json({
        success: true,
        message: "Products fetched successfully",
        total: result.length,
        data: result
    });
});

const server = app.listen(port, () => {
    console.log(`Server running on port ${port}`);
    console.log("Listening:", server.listening);
});
