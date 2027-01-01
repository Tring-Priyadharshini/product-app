const products = [
    { id: 1, name: "Laptop", price: 50000, category: "Electronics" },
    { id: 2, name: "Mobile", price: 20000, category: "Electronics" },
    { id: 3, name: "Chair", price: 3000, category: "Furniture" }
];

let nextId = products.length + 1;

const getAllProducts = () => products;

const createProduct = ({ name, price, category }) => {
    const product = { id: nextId++, name: name.trim(), price, category: category.trim() };
    products.push(product);
    return product;
};

module.exports = { getAllProducts, createProduct };
