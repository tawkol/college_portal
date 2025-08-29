import api from "./api";
import type {
  Quiz,
  CreateQuizDto,
  UpdateQuizDto,
  SubmitQuizAttemptDto,
  GradeQuizAttemptDto
} from "../types/quiz";

const BASE_URL = "/quizzes";

/**
 * Get all quizzes with optional filters
 */
export const getAllQuizzes = async (filters = {}) => {
  const response = await api.get(BASE_URL, { params: filters });
  return response.data as Quiz[];
};

/**
 * Get a single quiz by ID
 */
export const getQuizById = async (id: string) => {
  const response = await api.get(`${BASE_URL}/${id}`);
  return response.data as Quiz;
};

/**
 * Get quizzes for a specific course
 */
export const getQuizzesByCourse = async (courseId: string, filters = {}) => {
  const response = await api.get<Quiz[]>(`${BASE_URL}/course/${courseId}`, { params: filters });
  return response.data;
};

/**
 * Create a new quiz
 */
export const createQuiz = async (quizData: CreateQuizDto) => {
  const response = await api.post(BASE_URL, quizData);
  return response.data as Quiz;
};

/**
 * Update an existing quiz
 */
export const updateQuiz = async (id: string, updates: UpdateQuizDto) => {
  const response = await api.put(`${BASE_URL}/${id}`, updates);
  return response.data as Quiz;
};

/**
 * Delete a quiz
 */
export const deleteQuiz = async (id: string) => {
  const response = await api.delete(`${BASE_URL}/${id}`);
  return response.data;
};

/**
 * Submit a quiz attempt
 */
export const submitQuizAttempt = async (quizId: string, attemptData: SubmitQuizAttemptDto) => {
  const response = await api.post(`${BASE_URL}/${quizId}/attempt`, attemptData);
  return response.data;
};

/**
 * Grade a quiz attempt
 */
export const gradeQuizAttempt = async (quizId: string, attemptId: string, gradingData: GradeQuizAttemptDto) => {
  const response = await api.post(`${BASE_URL}/${quizId}/attempt/${attemptId}/grade`, gradingData);
  return response.data;
};
