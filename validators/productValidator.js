const isNonEmptyString = (value) => typeof value === "string" && value.trim() !== "";

const isPositiveNumber = (value) => Number.isFinite(value) && value > 0;

const getProductErrors = ({ name, price, category }) => {
    const errors = [];

    if (!isNonEmptyString(name)) errors.push("name is required and must be a non-empty string");
    if (!isPositiveNumber(price)) errors.push("price is required and must be a number greater than 0");
    if (!isNonEmptyString(category)) errors.push("category is required and must be a non-empty string");

    return errors;
};

const validateProduct = (req, res, next) => {
    // req.body is undefined when the request has no JSON body
    const errors = getProductErrors(req.body ?? {});

    if (errors.length > 0) {
        return res.status(400).json({ success: false, message: "Invalid product data", errors });
    }

    next();
};

module.exports = { validateProduct };
