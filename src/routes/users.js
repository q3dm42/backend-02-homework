const express = require('express');
const users = require('../controllers/users');
const loans = require('../controllers/loans');

const router = express.Router();

router.get('/', users.getUsers);
router.post('/', users.createUser);
router.get('/:user_id/books', loans.getBorrowedBooks);
router.post('/:user_id/books', loans.borrowBook);
router.delete('/:user_id/books/:book_id', loans.returnBook);
router.get('/:user_id', users.getUser);
router.patch('/:user_id', users.updateUser);
router.delete('/:user_id', users.deleteUser);

module.exports = router;
