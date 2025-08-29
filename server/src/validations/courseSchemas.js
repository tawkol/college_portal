import { z } from "zod";

// Course creation schema
export const courseCreateSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").max(100),
  code: z.string().min(2, "Course code must be at least 2 characters").max(20),
  description: z.string().min(10, "Description must be at least 10 characters"),
  creditHours: z
    .number()
    .int()
    .positive("Credit hours must be a positive integer"),
  teacher: z.string().optional(), // ObjectId will be validated by MongoDB
});

// Course update schema
export const courseUpdateSchema = z
  .object({
    title: z.string().min(3).max(100).optional(),
    code: z.string().min(2).max(20).optional(),
    description: z.string().min(10).optional(),
    creditHours: z.number().int().positive().optional(),
    teacher: z.string().optional(), // ObjectId will be validated by MongoDB
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided for update",
  });

// Student enrollment schema
export const enrollmentSchema = z.object({
  studentId: z.string().min(1, "Student ID is required"), // ObjectId will be validated by MongoDB
});
