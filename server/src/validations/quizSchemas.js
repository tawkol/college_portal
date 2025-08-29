import { z } from "zod";

// Schema for creating a new quiz
export const quizCreateSchema = z.object({
    title: z.string()
        .trim()
        .max(100, { message: "Quiz title cannot exceed 100 characters" })
        .nonempty({ message: "Quiz title is required" }),
    description: z.string().max(500).optional().or(z.literal("")),
    course: z.string()
        .regex(/^[0-9a-fA-F]{24}$/, { message: "Invalid course ID format" }),
    dueDate: z.coerce.date()
        .refine((date) => date > new Date(), { message: "Due date must be in the future" }),
    availableFrom: z.coerce.date().default(() => new Date()),
    timeLimit: z.number()
        .int()
        .min(1, { message: "Time limit must be at least 1 minute" })
        .max(180, { message: "Time limit cannot exceed 180 minutes" })
        .default(30),
    allowMultipleAttempts: z.boolean().default(false),
    maxAttempts: z.number()
        .int()
        .min(1, { message: "Maximum attempts must be at least 1" })
        .default(1),
    published: z.boolean().default(false),
    questions: z.array(
        z.object({
            text: z.string().nonempty({ message: "Question text is required" }),
            options: z.array(
                z.object({
                    text: z.string().nonempty({ message: "Option text is required" }),
                    isCorrect: z.boolean().default(false),
                })
            )
                .min(2, { message: "At least 2 options are required" }),
            points: z.number().min(0).default(1),
            questionType: z.enum(["multiple-choice", "true-false", "short-answer"]).default("multiple-choice"),
        })
    )
        .min(1, { message: "At least one question is required" }),
});

// Schema for updating an existing quiz
export const quizUpdateSchema = z.object({
    title: z.string().trim().max(100, { message: "Quiz title cannot exceed 100 characters" }).optional(),
    description: z.string().max(500).optional().or(z.literal("")),
    dueDate: z.coerce.date()
        .refine((date) => date > new Date(), { message: "Due date must be in the future" })
        .optional(),
    availableFrom: z.coerce.date().optional(),
    timeLimit: z.number()
        .int()
        .min(1, { message: "Time limit must be at least 1 minute" })
        .max(180, { message: "Time limit cannot exceed 180 minutes" })
        .optional(),
    allowMultipleAttempts: z.boolean().optional(),
    maxAttempts: z.number()
        .int()
        .min(1, { message: "Maximum attempts must be at least 1" })
        .optional(),
    published: z.boolean().optional(),
    questions: z.array(
        z.object({
            text: z.string().optional(),
            options: z.array(
                z.object({
                    text: z.string().optional(),
                    isCorrect: z.boolean().optional(),
                })
            )
                .min(2, { message: "At least 2 options are required" })
                .optional(),
            points: z.number().min(0).optional(),
            questionType: z.enum(["multiple-choice", "true-false", "short-answer"]).optional(),
        })
    )
        .min(1, { message: "At least one question is required" })
        .optional(),
});

// Schema for submitting a quiz attempt
export const quizAttemptSchema = z.object({
    answers: z.array(
        z.object({
            questionIndex: z.number()
                .int()
                .min(0, { message: "Invalid question index" }),
            selectedOptions: z.array(z.number().int().min(0, { message: "Invalid option index" })).optional(),
            textAnswer: z.string().optional(),
        })
    )
});
