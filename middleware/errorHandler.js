// Express identifies error handlers by their four parameters, so `next` must stay.
const errorHandler = (err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ success: false, message: "Request body is not valid JSON" });
    }

    const status = err.status || 500;
    if (status >= 500) console.error(err);

    res.status(status).json({
        success: false,
        message: status >= 500 ? "Internal server error" : err.message
    });
};

module.exports = errorHandler;
