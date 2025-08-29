import { z } from "zod";

// Assignment creation schema
export const assignmentCreateSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").max(100),
  description: z.string().min(10, "Description must be at least 10 characters"),
  courseId: z.string().min(1, "Course ID is required"), // ObjectId will be validated by MongoDB
  dueDate: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "Due date must be a valid date",
  }),
  totalMarks: z.number().positive("Total marks must be positive"),
});

// Assignment update schema
export const assignmentUpdateSchema = z
  .object({
    title: z.string().min(3).max(100).optional(),
    description: z.string().min(10).optional(),
    dueDate: z
      .string()
      .refine((val) => !isNaN(Date.parse(val)), {
        message: "Due date must be a valid date",
      })
      .optional(),
    totalMarks: z.number().positive().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided for update",
  });

// Submission schema
export const submissionSchema = z.object({
  file: z.string().min(1, "File is required"),
});

// Grading schema
export const gradingSchema = z.object({
  grade: z
    .number()
    .min(0, "Grade cannot be negative")
    .max(z.number(), "Grade cannot exceed total marks"),
  feedback: z.string().optional(),
});
