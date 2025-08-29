import api from "./api";
import type {
  Course,
  CourseCreateData,
  CourseUpdateData,
} from "../types/course";
import type { ApiResponse } from "../types/api";

export const getAllCourses = async (page = 1, limit = 10) => {
  const response = await api.get<
    ApiResponse<{ courses: Course[]; count: number }>
  >(`/courses?page=${page}&limit=${limit}`);
  return response.data;
};

export const getCourseById = async (courseId: string) => {
  const response = await api.get<ApiResponse<Course>>(`/courses/${courseId}`);
  return response.data;
};

export const createCourse = async (courseData: CourseCreateData) => {
  const response = await api.post<ApiResponse<Course>>("/courses", courseData);
  return response.data;
};

export const updateCourse = async (
  courseId: string,
  courseData: CourseUpdateData
) => {
  const response = await api.put<ApiResponse<Course>>(
    `/courses/${courseId}`,
    courseData
  );
  return response.data;
};

export const deleteCourse = async (courseId: string) => {
  const response = await api.delete<ApiResponse<{}>>(`/courses/${courseId}`);
  return response.data;
};

export const enrollStudent = async (courseId: string, studentId: string) => {
  const response = await api.post<ApiResponse<Course>>(
    `/courses/${courseId}/enroll`,
    { studentId }
  );
  return response.data;
};

export const unenrollStudent = async (courseId: string, studentId: string) => {
  const response = await api.post<ApiResponse<Course>>(
    `/courses/${courseId}/unenroll`,
    { studentId }
  );
  return response.data;
};

export const getTeacherCourses = async (teacherId?: string) => {
  const url = teacherId ? `/courses/teacher/${teacherId}` : "/courses/teacher";
  const response = await api.get<ApiResponse<Course[]>>(url);
  return response.data;
};

export const getStudentCourses = async (studentId?: string) => {
  const url = studentId ? `/courses/student/${studentId}` : "/courses/student";
  const response = await api.get<ApiResponse<Course[]>>(url);
  return response.data;
};
