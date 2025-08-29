import { UserService } from "../services/index.js";

// Get user profile
export const getProfile = async (req, res, next) => {
  try {
    const user = await UserService.getById(req.user.id, "-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        error: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      data: userResponse,
    });
  } catch (error) {
    next(error);
  }
};

import {
  userUpdateSchema,
  adminUserUpdateSchema,
} from "../validations/userSchemas.js";
import { validateRequest } from "../validations/index.js";

// Middleware to validate user profile updates
export const validateUserUpdate = validateRequest(userUpdateSchema);

// Middleware to validate admin user updates
export const validateAdminUserUpdate = validateRequest(adminUserUpdateSchema);

// Update user profile
export const updateProfile = async (req, res, next) => {
  try {
    // req.body has already been validated by validateUserUpdate middleware
    const updates = req.body;

    // Don't allow role updates through this endpoint
    delete updates.role;

    // Don't allow password updates through this endpoint
    delete updates.password;

    const user = await UserService.update(req.user.id, updates);

    if (!user) {
      return res.status(404).json({
        success: false,
        error: "User not found",
      });
    }

    // Don't send password in response
    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(200).json({
      success: true,
      data: userResponse,
    });
  } catch (error) {
    next(error);
  }
};

// Admin: Get all users
export const getAllUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, role = "" } = req.query;

    const { users, totalUsers } = await UserService.getAll(
      { role: { $regex: role, $options: "i" } },
      "-password",
      {
        page: parseInt(page, 10),
        limit: parseInt(limit, 10),
      }
    );

    res.status(200).json({
      success: true,
      data: users,
      count: totalUsers,
      page: parseInt(page, 10),
      totalPages: Math.ceil(totalUsers / limit),
    });
  } catch (error) {
    next(error);
  }
};

// Admin: Get user by ID
export const getUserById = async (req, res, next) => {
  try {
    const user = await UserService.getById(req.params.id, "-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        error: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

// Admin: Update user
export const updateUser = async (req, res, next) => {
  try {
    const user = await UserService.update(req.params.id, req.body);

    if (!user) {
      return res.status(404).json({
        success: false,
        error: "User not found",
      });
    }

    // Don't send password in response
    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(200).json({
      success: true,
      data: userResponse,
    });
  } catch (error) {
    next(error);
  }
};

// Admin: Delete user
export const deleteUser = async (req, res, next) => {
  try {
    const user = await UserService.deleteUser(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        error: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      data: {},
      message: "User deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
