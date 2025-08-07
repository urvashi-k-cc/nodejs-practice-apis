import express from 'express';
import { sendTestMail } from '../controller/Mailtrap.js';

const router = express.Router();
/**
 * @swagger
 * /api/mail/send-mail:
 *   post:
 *     summary: Send a test email
 *     tags:
 *       - Mail
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Urvashi
 *               email:
 *                 type: string
 *                 format: email
 *                 example: test@yopmail.com
 *             required:
 *               - email
 *     responses:
 *       200:
 *         description: Email sent successfully
 *       400:
 *         description: Bad request
 *       500:
 *         description: Internal server error
 */

router.post('/send-mail', sendTestMail);

export default router;