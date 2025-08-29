import express from "express";
import { courseController } from "../controllers/index.js";
import { authenticate, authorize } from "../middleware/index.js";

const router = express.Router();

// Get all courses (public)
router.get("/", courseController.getAllCourses);

// Get single course (public)
router.get("/:id", courseController.getCourseById);

// Protected routes
router.post(
  "/",
  authenticate,
  authorize("teacher", "admin"),
  courseController.validateCourseCreate,
  courseController.createCourse
);
router.put(
  "/:id",
  authenticate,
  courseController.validateCourseUpdate,
  courseController.updateCourse
);
router.delete("/:id", authenticate, courseController.deleteCourse);

// Enrollment routes
router.post(
  "/:id/enroll",
  authenticate,
  courseController.validateEnrollment,
  courseController.enrollStudent
);
router.post(
  "/:id/unenroll",
  authenticate,
  courseController.validateEnrollment,
  courseController.unenrollStudent
);

// Teacher/Student specific routes
router.get("/teacher", authenticate, courseController.getTeacherCourses);
router.get("/teacher/:id", authenticate, courseController.getTeacherCourses);
router.get("/student", authenticate, courseController.getStudentCourses);
router.get("/student/:id", authenticate, courseController.getStudentCourses);

export default router;
