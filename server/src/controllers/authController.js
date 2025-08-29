import jwt from "jsonwebtoken";
import { AuthService } from "../services/index.js";
import {
  userRegistrationSchema,
  loginSchema,
} from "../validations/userSchemas.js";
import { validateRequest } from "../validations/index.js";

// Helper to generate JWT token
const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      role: user.role,
      email: user.email,
    },
    process.env.JWT_SECRET,
    { expiresIn: "24h" }
  );
};

// Middleware to validate registration data
export const validateRegistration = validateRequest(userRegistrationSchema);

// Middleware to validate login data
export const validateLogin = validateRequest(loginSchema);

// Register a new user
export const register = async (req, res, next) => {
  try {
    // req.body has already been validated by validateRegistration middleware
    const userData = req.body;
    const user = await AuthService.register(userData);

    // Create token
    const token = generateToken(user);

    // Don't send password in response
    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(201).json({
      success: true,
      data: {
        user: userResponse,
        token,
      },
    });
  } catch (error) {
    // Check for specific error types
    if (error.message === "User already exists") {
      return res.status(409).json({
        success: false,
        error: "User with this email already exists",
      });
    }
    next(error);
  }
};

// Login user
export const login = async (req, res, next) => {
  try {
    // req.body has already been validated by validateLogin middleware
    const { email, password } = req.body;

    const user = await AuthService.login(email, password);
    const token = generateToken(user);

    // Don't send password in response
    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(200).json({
      success: true,
      data: {
        user: userResponse,
        token,
      },
    });
  } catch (error) {
    if (
      error.message === "User not found" ||
      error.message === "Invalid credentials"
    ) {
      return res.status(401).json({
        success: false,
        error: "Invalid email or password",
      });
    }
    next(error);
  }
};
