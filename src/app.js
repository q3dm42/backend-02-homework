const express = require('express');
const cors = require('cors');

const usersRouter = require('./routes/users');
const booksRouter = require('./routes/books');
const requestLogger = require('./middleware/requestLogger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.disable('x-powered-by');

const localhostPattern = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;

app.use(cors({
    origin(origin, callback) {
        if (!origin || localhostPattern.test(origin)) {
            callback(null, true);
            return;
        }

        callback(new Error('CORS origin is not allowed'));
    },
}));
app.use(express.json());
app.use(requestLogger);

app.use('/users', usersRouter);
app.use('/books', booksRouter);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
