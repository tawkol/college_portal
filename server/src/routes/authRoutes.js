import express from "express";
import { authController } from "../controllers/index.js";

const router = express.Router();

// Public routes
router.post(
  "/register",
  authController.validateRegistration,
  authController.register
);

router.post("/login", authController.validateLogin, authController.login);

export default router;
