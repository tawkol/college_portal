import express from "express";
import { assignmentController } from "../controllers/index.js";
import { authenticate, authorize } from "../middleware/index.js";

const router = express.Router();

// Get all assignments
router.get("/", authenticate, assignmentController.getAllAssignments);

// Get assignments by course
router.get(
  "/course/:courseId",
  authenticate,
  assignmentController.getAssignmentsByCourse
);

// Get single assignment
router.get("/:id", authenticate, assignmentController.getAssignmentById);

// Teacher/Admin routes
router.post(
  "/",
  authenticate,
  authorize("teacher", "admin"),
  assignmentController.validateAssignmentCreate,
  assignmentController.createAssignment
);
router.put(
  "/:id",
  authenticate,
  assignmentController.validateAssignmentUpdate,
  assignmentController.updateAssignment
);
router.delete("/:id", authenticate, assignmentController.deleteAssignment);

// Submission routes
router.post(
  "/:id/submit",
  authenticate,
  authorize("student"),
  assignmentController.validateSubmission,
  assignmentController.submitAssignment
);
router.post(
  "/:id/grade",
  authenticate,
  authorize("teacher", "admin"),
  assignmentController.validateGrading,
  assignmentController.gradeSubmission
);

// Get student submissions
router.get(
  "/submissions",
  authenticate,
  assignmentController.getStudentSubmissions
);
router.get(
  "/submissions/:studentId",
  authenticate,
  assignmentController.getStudentSubmissions
);

export default router;
