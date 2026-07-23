const mongoose = require('mongoose');
const User = require('../models/user');
const Book = require('../models/book');

function isValidId(id) {
    return mongoose.isObjectIdOrHexString(id);
}

async function getBorrowedBooks(request, response) {
    if (!isValidId(request.params.user_id)) {
        response.status(404).json({ error: 'User not found' });
        return;
    }

    const user = await User.findById(request.params.user_id).populate('borrowedBooks');

    if (!user) {
        response.status(404).json({ error: 'User not found' });
        return;
    }

    response.json(user.borrowedBooks);
}

async function borrowBook(request, response) {
    const { user_id: userId } = request.params;
    const bookId = request.body.book_id;

    if (!isValidId(userId)) {
        response.status(404).json({ error: 'User not found' });
        return;
    }

    if (!isValidId(bookId)) {
        response.status(404).json({ error: 'Book not found' });
        return;
    }

    const [user, book] = await Promise.all([
        User.findById(userId),
        Book.findById(bookId),
    ]);

    if (!user) {
        response.status(404).json({ error: 'User not found' });
        return;
    }

    if (!book) {
        response.status(404).json({ error: 'Book not found' });
        return;
    }

    const alreadyBorrowed = user.borrowedBooks.some((id) => id.equals(book._id));
    if (!alreadyBorrowed) {
        user.borrowedBooks.push(book._id);
        await user.save();
    }

    await user.populate('borrowedBooks');
    response.status(201).json(user);
}

async function returnBook(request, response) {
    const { user_id: userId, book_id: bookId } = request.params;

    if (!isValidId(userId)) {
        response.status(404).json({ error: 'User not found' });
        return;
    }

    if (!isValidId(bookId)) {
        response.status(404).json({ error: 'Book not found' });
        return;
    }

    const user = await User.findById(userId);
    if (!user) {
        response.status(404).json({ error: 'User not found' });
        return;
    }

    const bookIndex = user.borrowedBooks.findIndex((id) => id.equals(bookId));
    if (bookIndex === -1) {
        response.status(404).json({ error: 'Borrowed book not found' });
        return;
    }

    user.borrowedBooks.splice(bookIndex, 1);
    await user.save();
    await user.populate('borrowedBooks');
    response.json(user);
}

module.exports = { getBorrowedBooks, borrowBook, returnBook };
