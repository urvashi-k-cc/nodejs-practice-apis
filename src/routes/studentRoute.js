import express from 'express';
import {
  createStudent,
  getAllstudents,
  getstudentbyId,
  deletestudentbyId,
  updatestudentbyId
} from '../controller/StudentController.js';
import { verifyToken } from '../middlewares/verifyToken.js';
import { canAccess } from '../middlewares/verifyRole.js';

const router = express.Router();

/**
 * @swagger
 * /api/student/addstudent:
 *   post:
 *     summary: Add a new student
 *     tags: [Student]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - studentname
 *               - studentemail
 *               - course
 *               - phone
 *               - address
 *             properties:
 *               studentname:
 *                 type: string
 *                 example: Vidhi
 *               studentemail:
 *                 type: string
 *                 example: vidhi.k@gmail.com
 *               course:
 *                 type: string
 *                 example: Bio
 *               phone:
 *                 type: string
 *                 example: 9876543210
 *               address:
 *                 type: string
 *                 example: 123 Main Street, Kutch, Gujarat
 *     responses:
 *       201:
 *         description: Student added successfully
 *       401:
 *         description: Unauthorized - Invalid or missing token
 *       400:
 *         description: Bad request - Invalid input data
 */
router.post('/addstudent', verifyToken,canAccess(["admin","faculty"]), createStudent);

/**
 * @swagger
 * /api/student/getstudents:
 *   get:
 *     summary: Get all students
 *     tags: [Student]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of students
 *       401:
 *         description: Unauthorized - Invalid or missing token
 */
router.get('/getstudents', verifyToken,canAccess(["admin","faculty"]), getAllstudents);

/**
 * @swagger
 * /api/student/getstudent/{id}:
 *   get:
 *     summary: Get a student by ID
 *     tags: [Student]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the student to retrieve
 *     responses:
 *       200:
 *         description: Student details
 *       404:
 *         description: Student not found
 *       401:
 *         description: Unauthorized - Invalid or missing token
 */
router.get('/getstudent/:id', verifyToken,canAccess(["admin","faculty"]), getstudentbyId);

/**
 * @swagger
 * /api/student/deletestudent/{id}:
 *   delete:
 *     summary: Delete a student by ID
 *     tags: [Student]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the student to delete
 *     responses:
 *       200:
 *         description: Student deleted successfully
 *       404:
 *         description: Student not found
 *       401:
 *         description: Unauthorized - Invalid or missing token
 */
router.delete('/deletestudent/:id', verifyToken,canAccess(["admin","faculty"]), deletestudentbyId);

/**
 * @swagger
 * /api/student/updatestudent/{id}:
 *   put:
 *     summary: Update a student by ID
 *     tags: [Student]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the student to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               studentname:
 *                 type: string
 *                 example: Vidhi
 *               studentemail:
 *                 type: string
 *                 example: vidhi.k@gmail.com
 *               course:
 *                 type: string
 *                 example: Bio
 *               phone:
 *                 type: string
 *                 example: 9876543210
 *               address:
 *                 type: string
 *                 example: 123 Main Street, Kutch, Gujarat
 *     responses:
 *       200:
 *         description: Student updated successfully
 *       404:
 *         description: Student not found
 *       401:
 *         description: Unauthorized - Invalid or missing token
 *       400:
 *         description: Bad request - Invalid input data
 */
router.put('/updatestudent/:id', verifyToken, updatestudentbyId);

export default router;