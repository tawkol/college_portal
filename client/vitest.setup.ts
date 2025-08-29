// This file tells TypeScript to include Vitest types globally
import { configDefaults } from "vitest/config";
export default {
  test: {
    ...configDefaults,
    globals: true,
  },
};
