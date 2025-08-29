import { z } from "zod";
import type { QuestionType } from "../../../types/quiz";

// Create a question option schema
const questionOptionSchema = z.object({
  text: z.string().min(1, "Option text is required"),
  isCorrect: z.boolean(),
});

// Create a question schema that validates based on question type
const questionSchema = z.object({
  text: z.string().min(1, "Question text is required"),
  questionType: z
    .enum(["multiple-choice", "true-false", "short-answer"])
    .refine(
      (val) => ["multiple-choice", "true-false", "short-answer"].includes(val),
      { message: "Invalid question type" }
    ),
  points: z.number().min(1, "Points must be at least 1"),
  options: z.array(questionOptionSchema),
});

// Form validation schema for quizzes
export const quizSchema = z.object({
  title: z.string().min(1, "Title is required").max(100),
  description: z.string().max(500).optional(),
  dueDate: z.date().refine(
    (date) => {
      // Due date should be at least current time + 5 minutes to allow for form submission
      const minDate = new Date();
      minDate.setMinutes(minDate.getMinutes() + 5);
      return date >= minDate;
    },
    {
      message: "Due date must be at least 5 minutes in the future",
    }
  ),
  availableFrom: z.date().optional(),
  timeLimit: z.number().int().min(1).max(180).optional(),
  allowMultipleAttempts: z.boolean().optional(),
  maxAttempts: z.number().int().min(1).optional(),
  published: z.boolean().optional(),
  questions: z
    .array(questionSchema)
    .min(1, "At least one question is required")
    .refine(
      (questions) => {
        return questions.every((q) => {
          // Handle short answer questions
          if (q.questionType === "short-answer") {
            return true; // Short answers don't need options
          }

          // Handle true/false questions
          if (q.questionType === "true-false") {
            return (
              q.options.length === 2 &&
              q.options[0].text === "True" &&
              q.options[1].text === "False" &&
              q.options.some((o) => o.isCorrect)
            );
          }

          // Handle multiple choice questions
          if (q.questionType === "multiple-choice") {
            return (
              q.options.length >= 2 &&
              q.options.some((o) => o.isCorrect) &&
              q.options.every((o) => o.text.trim() !== "")
            );
          }

          return false;
        });
      },
      { message: "Each question must be properly configured" }
    ),
  totalPoints: z.number().min(0),
});

export type QuizFormValues = z.infer<typeof quizSchema>;

// Utility function to create default values for different question types
export const getDefaultOptionsForQuestionType = (type: QuestionType) => {
  switch (type) {
    case "multiple-choice":
      return [
        { text: "", isCorrect: false },
        { text: "", isCorrect: false },
      ];
    case "true-false":
      return [
        { text: "True", isCorrect: false },
        { text: "False", isCorrect: false },
      ];
    case "short-answer":
      return [];
    default:
      return [];
  }
};

// Default form values
export const defaultQuizFormValues: QuizFormValues = {
  title: "",
  description: "",
  dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // One week from now
  availableFrom: new Date(),
  timeLimit: 30,
  allowMultipleAttempts: false,
  maxAttempts: 1,
  published: false,
  questions: [
    {
      text: "",
      questionType: "multiple-choice",
      points: 1,
      options: getDefaultOptionsForQuestionType("multiple-choice"),
    },
  ],
  totalPoints: 0,
};
