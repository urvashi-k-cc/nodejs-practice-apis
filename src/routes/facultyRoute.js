import express from "express";
import {
  createFacultyController,
  listingAllFacultyController,
  getfacultyByIdController,
  deleteFacultyByIdController,
  updateFacultyController,
} from "../controller/FacultyController.js";
import { verifyToken } from "../middlewares/verifyToken.js";
import { canAccess } from "../middlewares/verifyRole.js";

const router = express.Router();
/**
 * @swagger
 * components:
 *   schemas:
 *     Faculty:
 *       type: object
 *       required:
 *         - name
 *         - subject
 *         - experience
 *       properties:
 *         id:
 *           type: string
 *           description: Unique identifier for the faculty member.
 *           example: 123
 *         name:
 *           type: string
 *           description: The name of the faculty member.
 *           example: John Doe
 *         subject:
 *           type: string
 *           description: The subject or department of the faculty.
 *           example: C.sc
 *         experience:
 *           type: string
 *           description: The years of experience of the faculty.
 *           example: 5 years
 *     Error:
 *       type: object
 *       properties:
 *         message:
 *           type: string
 *           description: Error message describing what went wrong.
 *           example: Invalid input
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 */

/**
 * @swagger
 * /api/faculty/addfaculty:
 *   post:
 *     summary: Create a new faculty member
 *     description: Creates a new faculty member with the provided details. Requires authentication via JWT token.
 *     tags: [Faculty]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Faculty'
 *     responses:
 *       201:
 *         description: Faculty created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Faculty created successfully
 *                 faculty:
 *                   $ref: '#/components/schemas/Faculty'
 *       400:
 *         description: Invalid input provided
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Unauthorized - Invalid or missing token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post("/addfaculty",verifyToken,canAccess(["admin"]), createFacultyController);
/**
 * @swagger
 * /api/faculty/getallfaculties:
 *   get:
 *     summary: Get all faculty members
 *     description: Retrieves a list of all faculty members. Requires authentication via JWT token.
 *     tags: [Faculty]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all faculty members
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Faculty'
 *       401:
 *         description: Unauthorized - Invalid or missing token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get("/getallfaculties",verifyToken,canAccess(["admin"]), listingAllFacultyController);
/**
 * @swagger
 * /api/faculty/{id}:
 *   get:
 *     summary: Get a faculty member by ID
 *     description: Retrieves details of a specific faculty member by ID. Requires authentication via JWT token.
 *     tags: [Faculty]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the faculty member to retrieve
 *         example: 123
 *     responses:
 *       200:
 *         description: Faculty details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Faculty'
 *       400:
 *         description: Invalid faculty ID provided
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Unauthorized - Invalid or missing token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Faculty not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get("/:id",verifyToken,canAccess(["admin"]), getfacultyByIdController);
/**
 * @swagger
 * /api/faculty/delete/{id}:
 *   delete:
 *     summary: Delete a faculty member by ID
 *     description: Deletes a specific faculty member by ID and returns the deleted faculty data. Requires authentication via JWT token.
 *     tags: [Faculty]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the faculty member to delete
 *         example: 123
 *     responses:
 *       200:
 *         description: Faculty deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Faculty deleted successfully
 *                 faculty:
 *                   $ref: '#/components/schemas/Faculty'
 *       400:
 *         description: Invalid faculty ID provided
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Unauthorized - Invalid or missing token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Faculty not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.delete("/delete/:id",verifyToken,canAccess(["admin"]), deleteFacultyByIdController);
/**
 * @swagger
 * /api/faculty/update/{id}:
 *   put:
 *     summary: Update a faculty member by ID
 *     description: Updates a specific faculty member by ID with the provided details. Requires authentication via JWT token.
 *     tags: [Faculty]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the faculty member to update
 *         example: 123
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Faculty'
 *     responses:
 *       200:
 *         description: Faculty updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Faculty updated successfully
 *                 faculty:
 *                   $ref: '#/components/schemas/Faculty'
 *       400:
 *         description: Invalid input or faculty ID provided
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Unauthorized - Invalid or missing token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Faculty not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.put("/update/:id",verifyToken,canAccess(["admin"]), updateFacultyController);

export default router;
  