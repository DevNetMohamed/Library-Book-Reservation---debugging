const express = require("express");
const router = express.Router();
const { reserveBooks, deleteBook, createBook } = require("../controllers/bookController");

router.post("/book/createBook", createBook);
router.post("/books/reserve", reserveBooks);
router.delete("/books/:id", deleteBook);

module.exports = router;
