import { z } from "zod";

// Schema for creating a new announcement
export const announcementCreateSchema = z.object({
  title: z
    .string()
    .trim()
    .max(100, { message: "Announcement title cannot exceed 100 characters" })
    .nonempty({ message: "Announcement title is required" }),
  content: z.string().nonempty({ message: "Announcement content is required" }),
  course: z
    .string()
    .regex(/^[0-9a-fA-F]{24}$/, { message: "Invalid course ID format" })
    .nonempty({ message: "Course ID is required" }),
  priority: z.enum(["low", "medium", "high"]).default("medium"),
  published: z.boolean().default(true),
  expiresAt: z
    .date()
    .nullable()
    .refine((date) => date === null || date > new Date(), {
      message: "Expiry date must be in the future",
    }),
  attachments: z
    .array(
      z.object({
        fileName: z.string(),
        fileUrl: z.string(),
        fileType: z.string().optional(),
        fileSize: z.number().optional(),
      })
    )
    .optional(),
});

// Schema for updating an existing announcement
export const announcementUpdateSchema = z.object({
  title: z
    .string()
    .trim()
    .max(100, { message: "Announcement title cannot exceed 100 characters" })
    .optional(),
  content: z.string().optional(),
  priority: z.enum(["low", "medium", "high"]).optional(),
  published: z.boolean().optional(),
  expiresAt: z
    .date()
    .nullable()
    .refine((date) => date === null || date > new Date(), {
      message: "Expiry date must be in the future",
    })
    .optional(),
  attachments: z
    .array(
      z.object({
        fileName: z.string(),
        fileUrl: z.string(),
        fileType: z.string().optional(),
        fileSize: z.number().optional(),
      })
    )
    .optional(),
});
