import { z } from "zod";

// User registration schema
export const userRegistrationSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters").max(50),
  email: z.email("Please provide a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  fullname: z.string().min(1, "Full name is required"),
  role: z.enum(["student", "teacher", "admin"]).optional().default("student"),
});

// Login schema
export const loginSchema = z.object({
  email: z.email("Please provide a valid email address"),
  password: z.string().min(1, "Password is required"),
});

// User profile update schema
export const userUpdateSchema = z
  .object({
    username: z.string().min(3).max(50).optional(),
    fullname: z.string().min(1).optional(),
    email: z.email().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided for update",
  });

// Admin user update schema (allows role update)
export const adminUserUpdateSchema = z
  .object({
    username: z.string().min(3).max(50).optional(),
    fullname: z.string().min(1).optional(),
    email: z.email().optional(),
    role: z.enum(["student", "teacher", "admin"]).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided for update",
  });
