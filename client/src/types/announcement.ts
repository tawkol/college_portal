// Define type aliases to avoid union type lint errors
export type AnnouncementPriority = 'low' | 'medium' | 'high';

// Use shared types from a common file to avoid duplication
import type { DateOrString, CourseReference, UserReference } from './common';
export type NullableDateOrString = DateOrString | null;

export interface Announcement {
  _id: string;
  title: string;
  content: string;
  course: CourseReference;
  author: UserReference;
  priority: AnnouncementPriority;
  attachments: Attachment[];
  readBy: ReadRecord[];
  published: boolean;
  expiresAt: NullableDateOrString;
  createdAt: DateOrString;
  updatedAt: DateOrString;
  isExpired?: boolean; // Virtual property
}

export interface Attachment {
  _id: string;
  fileName: string;
  fileUrl: string;
  fileType: string;
  fileSize: number;
}

export interface ReadRecord {
  _id: string;
  user: UserReference;
  readAt: DateOrString;
}

// Type for creating a new announcement
export interface CreateAnnouncementDto {
  title: string;
  content: string;
  course: string;
  priority?: AnnouncementPriority;
  attachments?: Omit<Attachment, '_id'>[];
  published?: boolean;
  expiresAt?: NullableDateOrString;
}

// Type for updating an existing announcement
export interface UpdateAnnouncementDto {
  title?: string;
  content?: string;
  priority?: AnnouncementPriority;
  attachments?: Omit<Attachment, '_id'>[];
  published?: boolean;
  expiresAt?: NullableDateOrString;
}

// Use common types to avoid duplication
