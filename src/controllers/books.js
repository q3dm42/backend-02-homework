const mongoose = require('mongoose');
const Book = require('../models/book');
const User = require('../models/user');

function isValidId(id) {
    return mongoose.isObjectIdOrHexString(id);
}

async function getBooks(request, response) {
    const books = await Book.find();
    response.json(books);
}

async function getBook(request, response) {
    if (!isValidId(request.params.book_id)) {
        response.status(404).json({ error: 'Book not found' });
        return;
    }

    const book = await Book.findById(request.params.book_id);

    if (!book) {
        response.status(404).json({ error: 'Book not found' });
        return;
    }

    response.json(book);
}

async function createBook(request, response) {
    const book = await Book.create(request.body);
    response.status(201).json(book);
}

async function updateBook(request, response) {
    if (!isValidId(request.params.book_id)) {
        response.status(404).json({ error: 'Book not found' });
        return;
    }

    const book = await Book.findByIdAndUpdate(request.params.book_id, request.body, {
        returnDocument: 'after',
        runValidators: true,
    });

    if (!book) {
        response.status(404).json({ error: 'Book not found' });
        return;
    }

    response.json(book);
}

async function deleteBook(request, response) {
    if (!isValidId(request.params.book_id)) {
        response.status(404).json({ error: 'Book not found' });
        return;
    }

    const book = await Book.findByIdAndDelete(request.params.book_id);

    if (!book) {
        response.status(404).json({ error: 'Book not found' });
        return;
    }

    await User.updateMany({}, { $pull: { borrowedBooks: book._id } });
    response.json(book);
}

module.exports = {
    getBooks,
    getBook,
    createBook,
    updateBook,
    deleteBook,
};
