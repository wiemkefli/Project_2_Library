const {Router}  = require('express');
const {createBookHandler, getManyBooksHandler,updateBookHandler,deleteBookHandler,bookLendingHandler} = require('../controllers/book.controller');
const { isAuthenticated,isStaff,hasPermission } = require('../middleware/access-control.middleware');

const router = Router();

/**
 * @openapi
 * /api/books:
 *   get:
 *     tags:
 *       - Books
 *     summary: Get all books
 *     responses:
 *       200:
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Bookdto'
 *       500:
 *         description: Internal Server Error
 *   post:
 *     tags:
 *       - Books
 *     summary: Create a new book
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateBookDto'
 *     responses:
 *       201:
 *         description: Created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Bookdto'
 * 
 * /api/books/{id}:
 *   patch:
 *     tags:
 *      - Books
 *     summary: Update a book by ID
 *     parameters:
 *       - in: path
 *         name: id 
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateBookDto'
 *     responses:
 *       202:
 *         description: successfully updated book
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Bookdto'
 * 
 *   delete:
 *     tags:
 *      - Books
 *     summary: delete a book by ID
 *     parameters:
 *       - in: path
 *         name: id 
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       202:
 *         description: successfully delete book
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Bookdto'
 * 
 */

router.use(isAuthenticated);
router.use(isStaff);

router.route("/")
    .post(hasPermission("canManageBooks"),createBookHandler)
    .get(hasPermission("canLendBooks"),getManyBooksHandler);  
router.route("/:id")
    .patch(hasPermission("canManageBooks"),updateBookHandler)
    .delete(hasPermission("canManageBooks"),deleteBookHandler); // Handlers to be implemented
router.route("/:id/lend")
    .patch(hasPermission("canLendBooks"),bookLendingHandler); // Handler to be implemented

module.exports = router;    