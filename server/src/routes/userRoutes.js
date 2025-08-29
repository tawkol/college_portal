import express from "express";
import { userController } from "../controllers/index.js";
import { authenticate, authorize } from "../middleware/index.js";

const router = express.Router();

// Protected routes
router.get("/profile", authenticate, userController.getProfile);
router.put(
  "/profile",
  authenticate,
  userController.validateUserUpdate,
  userController.updateProfile
);

// Admin routes
router.get("/", authenticate, authorize("admin"), userController.getAllUsers);
router.get(
  "/:id",
  authenticate,
  authorize("admin"),
  userController.getUserById
);
router.put(
  "/:id",
  authenticate,
  authorize("admin"),
  userController.validateAdminUserUpdate,
  userController.updateUser
);
router.delete(
  "/:id",
  authenticate,
  authorize("admin"),
  userController.deleteUser
);

export default router;
