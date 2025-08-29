import type { RegisterData } from "../types/auth";
import type { z } from "zod";
import { registerSchema } from "../utils/validationSchemas";

// Create a type that extends RegisterData with confirmPassword
export type RegisterFormData = RegisterData & {
  confirmPassword: string;
};

// Create a type from the zod schema for form validation
export type RegisterFormSchema = z.infer<typeof registerSchema>;

// Function to prepare form data for API submission
export const prepareRegisterData = (
  formData: RegisterFormSchema
): RegisterData => {
  // Create a copy of the data without confirmPassword
  const { confirmPassword, ...registerData } = formData;
  return registerData;
};
