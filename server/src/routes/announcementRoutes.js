import express from "express";
import { announcementController } from "../controllers/index.js";
import { authenticate } from "../middleware/index.js";
import { validateRequest, announcementCreateSchema, announcementUpdateSchema } from "../validations/index.js";

const router = express.Router();

// Apply authentication middleware to all announcement routes
router.use(authenticate);

// Get all announcements with optional filters
router.get("/", announcementController.getAllAnnouncements);

// Create a new announcement
router.post("/", validateRequest(announcementCreateSchema), announcementController.createAnnouncement);

// Get announcements for a specific course
router.get("/course/:courseId", announcementController.getAnnouncementsByCourse);

// Get, update, and delete a specific announcement
router.get("/:id", announcementController.getAnnouncementById);
router.put("/:id", validateRequest(announcementUpdateSchema), announcementController.updateAnnouncement);
router.delete("/:id", announcementController.deleteAnnouncement);

// Mark an announcement as read
router.post("/:id/read", announcementController.markAsRead);

export default router;
