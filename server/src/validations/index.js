// Validation middleware
export * from "./userSchemas.js";
export * from "./courseSchemas.js";
export * from "./assignmentSchemas.js";
export * from "./quizSchemas.js";
export * from "./announcementSchemas.js";

// Helper function to validate with Zod schema
export const validateRequest = (schema) => {
  return (req, res, next) => {
    try {
      const result = schema.safeParse(req.body);

      if (!result.success) {
        // Format Zod errors for better readability
        const formattedErrors = result.error.format();

        return res.status(400).json({
          success: false,
          error: "Validation error",
          details: formattedErrors,
        });
      }

      // Replace req.body with the validated and transformed data
      req.body = result.data;
      next();
    } catch (error) {
      next(error);
    }
  };
};
