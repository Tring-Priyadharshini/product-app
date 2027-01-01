const assert = require("node:assert/strict");
const { after, before, test } = require("node:test");
const express = require("express");
const productRoutes = require("../routes/productRoutes");
const errorHandler = require("../middleware/errorHandler");

let server;
let url;

before(async () => {
    const app = express();
    app.use(express.json());
    app.use("/products", productRoutes);
    app.use(errorHandler);
    await new Promise((resolve) => { server = app.listen(0, resolve); });
    url = `http://127.0.0.1:${server.address().port}/products`;
});

after(() => server.close());

const post = (body) =>
    fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body });

test("lists the products", async () => {
    const response = await fetch(url);
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(body.total, 3);
    assert.equal(body.data[0].displayName, "LAPTOP");
});

test("creates a product", async () => {
    const response = await post(JSON.stringify({ name: " Table ", price: 5000, category: "Furniture" }));
    const body = await response.json();
    assert.equal(response.status, 201);
    assert.equal(body.data.name, "Table");
    assert.equal(body.data.displayPrice, "Rs. 5000");
});

test("refuses a product with missing details", async () => {
    const response = await post(JSON.stringify({ price: -1 }));
    assert.equal(response.status, 400);
    assert.equal((await response.json()).errors.length, 3);
});

test("refuses a body that is not valid JSON", async () => {
    const response = await post("{ name:");
    assert.equal(response.status, 400);
});
