function errorHandler(err, req, res, next) {
    if (res.headersSent) {
        return next(err);
    }

    console.error(err);

    const status = err.status || 500;

    res.status(status).json({
        error: status === 500
            ? "Internal server error"
            : err.message
    });
}

export default errorHandler;