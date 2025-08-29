import express from "express";
import assignmentRoutes from "./assignmentRoutes.js";
import authRoutes from "./authRoutes.js";
import courseRoutes from "./courseRoutes.js";
import userRoutes from "./userRoutes.js";
import quizRoutes from "./quizRoutes.js";
import announcementRoutes from "./announcementRoutes.js";

const router = express.Router();

// Mount routes
router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/courses", courseRoutes);
router.use("/assignments", assignmentRoutes);
router.use("/quizzes", quizRoutes);
router.use("/announcements", announcementRoutes);

export default router;
