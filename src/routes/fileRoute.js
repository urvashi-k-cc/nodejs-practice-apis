import express from 'express';
import upload from '../middlewares/multer.js';
import { uploadFile, getFiles, getFileById, deleteFileById } from '../controller/FileController.js';
import { verifyToken } from '../middlewares/verifyToken.js';

const router = express.Router();
/**
 * @swagger
 * /api/file/upload:
 *   post:
 *     summary: Upload a file
 *     description: Uploads a single file using multipart/form-data. Requires authentication via JWT token.
 *     tags: [Files]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - file
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: The file to upload (e.g., PDF, image, etc.)
 *     responses:
 *       201:
 *         description: File uploaded successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: File uploaded successfully
 *                 file:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       example: 507f1f77bcf86cd799439011
 *                     filename:
 *                       type: string
 *                       example: document.pdf
 *                     path:
 *                       type: string
 *                       example: uploads/document.pdf
 *                     mimetype:
 *                       type: string
 *                       example: application/pdf
 *                     size:
 *                       type: integer
 *                       example: 102400
 *       400:
 *         description: No file uploaded or invalid file type
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: No file uploaded or invalid file type
 *       401:
 *         description: Unauthorized - Invalid or missing token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Invalid token
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Internal server error
 */
router.post('/upload', verifyToken, upload.single('file'), uploadFile);

/**
 * @swagger
 * /api/file/allfiles:
 *   get:
 *     summary: Get all uploaded files
 *     description: Retrieves a list of all uploaded files for the authenticated user. Requires authentication via JWT token.
 *     tags: [Files]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all files
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                     example: 507f1f77bcf86cd799439011
 *                   filename:
 *                     type: string
 *                     example: document.pdf
 *                   path:
 *                     type: string
 *                     example: uploads/document.pdf
 *                   mimetype:
 *                     type: string
 *                     example: application/pdf
 *                   size:
 *                     type: integer
 *                     example: 102400
 *       401:
 *         description: Unauthorized - Invalid or missing token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Invalid token
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Internal server error
 */
router.get('/allfiles', verifyToken, getFiles);

/**
 * @swagger
 * /api/file/{id}:
 *   get:
 *     summary: Get a file by ID
 *     description: Retrieves details of a specific file by its ID. Requires authentication via JWT token.
 *     tags: [Files]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the file to retrieve (e.g., 507f1f77bcf86cd799439011)
 *     responses:
 *       200:
 *         description: File details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                   example: 507f1f77bcf86cd799439011
 *                 filename:
 *                   type: string
 *                   example: document.pdf
 *                 path:
 *                   type: string
 *                   example: uploads/document.pdf
 *                 mimetype:
 *                   type: string
 *                   example: application/pdf
 *                 size:
 *                   type: integer
 *                   example: 102400
 *       404:
 *         description: File not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: File not found
 *       401:
 *         description: Unauthorized - Invalid or missing token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Invalid token
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Internal server error
 */
router.get('/:id', verifyToken, getFileById);

/**
 * @swagger
 * /api/file/delete/{id}:
 *   delete:
 *     summary: Delete a file by ID
 *     description: Deletes a specific file by its ID. Requires authentication via JWT token.
 *     tags: [Files]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the file to delete (e.g., 507f1f77bcf86cd799439011)
 *     responses:
 *       200:
 *         description: File deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: File deleted successfully
 *       404:
 *         description: File not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: File not found
 *       401:
 *         description: Unauthorized - Invalid or missing token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Invalid token
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Internal server error
 */
router.delete('/delete/:id', verifyToken, deleteFileById);

export default router;