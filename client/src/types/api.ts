export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
  message?: string;
  count?: number;
  page?: number;
  totalPages?: number;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
}
