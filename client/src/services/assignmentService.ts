import api from "./api";
import type {
  Assignment,
  AssignmentCreateData,
  AssignmentUpdateData,
  SubmissionData,
  GradingData,
} from "../types/assignment";
import type { ApiResponse } from "../types/api";

export const getAllAssignments = async (page = 1, limit = 10) => {
  const response = await api.get<ApiResponse<Assignment[]>>(
    `/assignments?page=${page}&limit=${limit}`
  );
  return response.data;
};

export const getAssignmentById = async (assignmentId: string) => {
  const response = await api.get<ApiResponse<Assignment>>(
    `/assignments/${assignmentId}`
  );
  return response.data;
};

export const getAssignmentsByCourse = async (courseId: string) => {
  const response = await api.get<ApiResponse<Assignment[]>>(
    `/assignments/course/${courseId}`
  );
  return response.data;
};

export const createAssignment = async (
  assignmentData: AssignmentCreateData
) => {
  const response = await api.post<ApiResponse<Assignment>>(
    "/assignments",
    assignmentData
  );
  return response.data;
};

export const updateAssignment = async (
  assignmentId: string,
  assignmentData: AssignmentUpdateData
) => {
  const response = await api.put<ApiResponse<Assignment>>(
    `/assignments/${assignmentId}`,
    assignmentData
  );
  return response.data;
};

export const deleteAssignment = async (assignmentId: string) => {
  const response = await api.delete<ApiResponse<{}>>(
    `/assignments/${assignmentId}`
  );
  return response.data;
};

export const submitAssignment = async (
  assignmentId: string,
  submissionData: SubmissionData
) => {
  const response = await api.post<ApiResponse<Assignment>>(
    `/assignments/${assignmentId}/submit`,
    submissionData
  );
  return response.data;
};

export const gradeSubmission = async (
  assignmentId: string,
  studentId: string,
  gradingData: GradingData
) => {
  const response = await api.post<ApiResponse<Assignment>>(
    `/assignments/${assignmentId}/grade`,
    { ...gradingData, studentId }
  );
  return response.data;
};

export const getStudentSubmissions = async (studentId?: string) => {
  const url = studentId
    ? `/assignments/submissions/${studentId}`
    : "/assignments/submissions";
  const response = await api.get<ApiResponse<Assignment[]>>(url);
  return response.data;
};
