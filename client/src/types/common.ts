import type { Course } from './course';
import type { User } from './auth';

// Common type aliases used across multiple type files
export type DateOrString = Date | string;
export type CourseReference = string | Course;
export type UserReference = string | User;
