const express = require('express');
const books = require('../controllers/books');

const router = express.Router();

router.get('/', books.getBooks);
router.post('/', books.createBook);
router.get('/:book_id', books.getBook);
router.patch('/:book_id', books.updateBook);
router.delete('/:book_id', books.deleteBook);

module.exports = router;
