function errorHandler(error, request, response, next) {
    if (response.headersSent) {
        next(error);
        return;
    }

    if (error.name === 'ValidationError') {
        response.status(400).json({ error: error.message });
        return;
    }

    if (error.code === 11000) {
        response.status(409).json({ error: 'Username already exists' });
        return;
    }

    if (error.message === 'CORS origin is not allowed') {
        response.status(403).json({ error: error.message });
        return;
    }

    console.error(error);
    response.status(500).json({ error: 'Internal server error' });
}

module.exports = errorHandler;
