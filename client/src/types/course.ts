import type { User } from "./auth";
import type { Assignment } from "./assignment";

export interface Course {
  _id: string;
  title: string;
  code: string;
  description: string;
  creditHours: number;
  teacher: string | User;
  students: string[] | User[];
  assignments: string[] | Assignment[];
  createdAt: string;
  updatedAt: string;
}

export interface CourseCreateData {
  title: string;
  code: string;
  description: string;
  creditHours: number;
  teacher?: string;
}

export interface CourseUpdateData {
  title?: string;
  code?: string;
  description?: string;
  creditHours?: number;
  teacher?: string;
}
