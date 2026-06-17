const express = require('express');
const router = express.Router();
const Book = require('../models/Book');

/**
 * @route   GET /api/books
 * @desc    Get all books. Supports search via query params (author, genre)
 *          and pagination via query params (page, limit).
 *          Example: /api/books?author=xyz&genre=abc&page=2&limit=5
 * @access  Public
 */
router.get('/', async (req, res, next) => {
  try {
    const { author, genre, page = 1, limit = 10 } = req.query;

    // Build dynamic filter object for search functionality
    const filter = {};
    if (author) filter.author = { $regex: author, $options: 'i' }; // case-insensitive partial match
    if (genre) filter.genre = { $regex: genre, $options: 'i' };

    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.max(parseInt(limit, 10) || 10, 1);
    const skip = (pageNum - 1) * limitNum;

    const [books, totalBooks] = await Promise.all([
      Book.find(filter).skip(skip).limit(limitNum).sort({ createdAt: -1 }),
      Book.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      count: books.length,
      totalBooks,
      totalPages: Math.ceil(totalBooks / limitNum),
      currentPage: pageNum,
      data: books,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   GET /api/books/:id
 * @desc    Get a single book by its ID
 * @access  Public
 */
router.get('/:id', async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        error: `Book not found with id ${req.params.id}`,
      });
    }

    res.status(200).json({ success: true, data: book });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   POST /api/books
 * @desc    Add a new book
 * @access  Public
 */
router.post('/', async (req, res, next) => {
  try {
    const { title, author, genre, price, publishedDate, inStock } = req.body;

    // Manual validation of required fields (in addition to schema-level validation)
    if (!title || !author || price === undefined || price === null) {
      return res.status(400).json({
        success: false,
        error: 'Title, author, and price are required fields',
      });
    }

    const book = await Book.create({
      title,
      author,
      genre,
      price,
      publishedDate,
      inStock,
    });

    res.status(201).json({ success: true, data: book });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   PUT /api/books/:id
 * @desc    Update an existing book by ID
 * @access  Public
 */
router.put('/:id', async (req, res, next) => {
  try {
    const { title, author, price } = req.body;

    // Validate required fields are not explicitly being cleared out
    if (
      (title !== undefined && !title) ||
      (author !== undefined && !author) ||
      (price !== undefined && price === null)
    ) {
      return res.status(400).json({
        success: false,
        error: 'Title, author, and price cannot be empty',
      });
    }

    const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true, // return the updated document
      runValidators: true, // re-run schema validation on update
    });

    if (!book) {
      return res.status(404).json({
        success: false,
        error: `Book not found with id ${req.params.id}`,
      });
    }

    res.status(200).json({ success: true, data: book });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   DELETE /api/books/:id
 * @desc    Delete a book by ID
 * @access  Public
 */
router.delete('/:id', async (req, res, next) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        error: `Book not found with id ${req.params.id}`,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Book deleted successfully',
      data: book,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
