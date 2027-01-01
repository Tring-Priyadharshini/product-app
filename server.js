const express = require("express");
const productRoutes = require("./routes/productRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use("/products", productRoutes);
app.use(errorHandler);

const server = app.listen(port, () => {
    console.log(`Server running on port ${port}`);
    console.log("Listening:", server.listening);
});
