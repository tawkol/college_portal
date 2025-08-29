import { z } from "zod";

// Form validation schema for assignments
export const assignmentSchema = z.object({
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
  totalMarks: z
    .number()
    .int()
    .min(1, "Total marks must be at least 1")
    .max(100, "Total marks cannot exceed 100"),
  published: z.boolean().optional(),
});

export type AssignmentFormValues = z.infer<typeof assignmentSchema>;

// Default form values
export const defaultAssignmentFormValues: AssignmentFormValues = {
  title: "",
  description: "",
  dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // One week from now
  availableFrom: new Date(),
  totalMarks: 10,
  published: false,
};
