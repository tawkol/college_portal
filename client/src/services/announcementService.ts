import api from "./api";
import type {
  Announcement,
  CreateAnnouncementDto,
  UpdateAnnouncementDto
} from "../types/announcement";

const BASE_URL = "/announcements";

/**
 * Get all announcements with optional filters
 */
export const getAllAnnouncements = async (filters = {}) => {
  const response = await api.get(BASE_URL, { params: filters });
  return response.data as Announcement[];
};

/**
 * Get a single announcement by ID
 */
export const getAnnouncementById = async (id: string) => {
  const response = await api.get(`${BASE_URL}/${id}`);
  return response.data as Announcement;
};

/**
 * Get announcements for a specific course
 */
export const getAnnouncementsByCourse = async (courseId: string) => {
  const response = await api.get<Announcement[]>(`${BASE_URL}/course/${courseId}`);
  return response.data;
};

/**
 * Create a new announcement
 */
export const createAnnouncement = async (announcementData: CreateAnnouncementDto) => {
  const response = await api.post(BASE_URL, announcementData);
  return response.data as Announcement;
};

/**
 * Update an existing announcement
 */
export const updateAnnouncement = async (id: string, updates: UpdateAnnouncementDto) => {
  const response = await api.put(`${BASE_URL}/${id}`, updates);
  return response.data as Announcement;
};

/**
 * Delete an announcement
 */
export const deleteAnnouncement = async (id: string) => {
  const response = await api.delete(`${BASE_URL}/${id}`);
  return response.data;
};

/**
 * Mark an announcement as read
 */
export const markAnnouncementAsRead = async (id: string) => {
  const response = await api.post(`${BASE_URL}/${id}/read`);
  return response.data;
};
