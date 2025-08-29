import type { User } from "./auth";
import type { Course } from "./course";

export interface Submission {
  student: string | User;
  submissionDate: string;
  file: string;
  grade: number | null;
  feedback: string;
}

export interface Assignment {
  _id: string;
  title: string;
  description: string;
  course: string | Course;
  dueDate: string;
  totalMarks: number;
  submissions: Submission[];
  createdAt: string;
  updatedAt: string;
}

export interface AssignmentCreateData {
  title: string;
  description: string;
  courseId: string;
  dueDate: string;
  totalMarks: number;
}

export interface AssignmentUpdateData {
  title?: string;
  description?: string;
  dueDate?: string;
  totalMarks?: number;
}

export interface SubmissionData {
  file: string;
}

export interface GradingData {
  grade: number;
  feedback?: string;
}
