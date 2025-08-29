// Import common types
import type { DateOrString, CourseReference, UserReference } from './common';

// Define type aliases to avoid union type lint errors
export type QuestionType = 'multiple-choice' | 'true-false' | 'short-answer';

export interface Quiz {
  _id: string;
  title: string;
  description: string;
  course: CourseReference;
  questions: Question[];
  dueDate: DateOrString;
  availableFrom: DateOrString;
  timeLimit: number;
  totalPoints: number;
  attempts: QuizAttempt[];
  allowMultipleAttempts: boolean;
  maxAttempts: number;
  published: boolean;
  createdAt: DateOrString;
  updatedAt: DateOrString;
}

export interface Question {
  _id: string;
  text: string;
  options: QuestionOption[];
  points: number;
  questionType: QuestionType;
}

export interface QuestionOption {
  _id: string;
  text: string;
  isCorrect: boolean;
}

export interface QuizAttempt {
  _id: string;
  student: UserReference;
  answers: QuizAnswer[];
  score: number;
  submittedAt: DateOrString;
  graded: boolean;
  feedback?: string;
}

export interface QuizAnswer {
  questionIndex: number;
  selectedOptions?: number[];
  textAnswer?: string;
}

interface CreateQuizQuestions {
  text: string;
  questionType: QuestionType;
  points: number;
  options: {
    text: string;
    isCorrect: boolean;
  }[];
}

// Type for creating a new quiz
export interface CreateQuizDto {
  title: string;
  description?: string;
  course: string;
  questions: CreateQuizQuestions[];
  dueDate: DateOrString;
  availableFrom?: DateOrString;
  timeLimit?: number;
  allowMultipleAttempts?: boolean;
  maxAttempts?: number;
  published?: boolean;
}

// Type for updating an existing quiz
export interface UpdateQuizDto {
  title?: string;
  description?: string;
  questions?: Omit<Question, '_id'>[];
  dueDate?: DateOrString;
  availableFrom?: DateOrString;
  timeLimit?: number;
  allowMultipleAttempts?: boolean;
  maxAttempts?: number;
  published?: boolean;
}

// Type for submitting a quiz attempt
export interface SubmitQuizAttemptDto {
  answers: QuizAnswer[];
}

// Type for grading a quiz attempt
export interface GradeQuizAttemptDto {
  score: number;
  feedback?: string;
}

// We import necessary types from common.ts now
