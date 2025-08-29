import express from "express";
import { quizController } from "../controllers/index.js";
import { authenticate } from "../middleware/index.js";
import { validateRequest, quizCreateSchema, quizUpdateSchema, quizAttemptSchema } from "../validations/index.js";

const router = express.Router();

// Apply authentication middleware to all quiz routes
router.use(authenticate);

// Get all quizzes with optional filters
router.get("/", quizController.getAllQuizzes);

// Create a new quiz
router.post("/", validateRequest(quizCreateSchema), quizController.createQuiz);

// Get quizzes for a specific course
router.get("/course/:courseId", quizController.getQuizzesByCourse);

// Get, update, and delete a specific quiz
router.get("/:id", quizController.getQuizById);
router.put("/:id", validateRequest(quizUpdateSchema), quizController.updateQuiz);
router.delete("/:id", quizController.deleteQuiz);

// Submit a quiz attempt
router.post("/:id/attempt", validateRequest(quizAttemptSchema), quizController.submitQuizAttempt);

// Grade a quiz attempt
router.post("/:quizId/attempt/:attemptId/grade", quizController.gradeQuizAttempt);

export default router;
