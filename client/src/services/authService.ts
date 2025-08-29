import api from "./api";
import type {
  LoginCredentials,
  RegisterData,
  AuthResponse,
  User,
} from "../types/auth";
import type { ApiResponse } from "../types/api";

export const login = async (credentials: LoginCredentials) => {
  const response = await api.post<AuthResponse>("/auth/login", credentials);
  return response.data;
};

export const register = async (userData: RegisterData) => {
  const response = await api.post<AuthResponse>("/auth/register", userData);
  return response.data;
};

export const getProfile = async () => {
  const response = await api.get<ApiResponse<User>>("/users/profile");
  return response.data;
};

export const updateProfile = async (userData: Partial<User>) => {
  const response = await api.put<ApiResponse<User>>("/users/profile", userData);
  return response.data;
};

export const getAllUsers = async (page = 1, limit = 10, role = "") => {
  const response = await api.get<ApiResponse<User[]>>(
    `/users?page=${page}&limit=${limit}&role=${role}`
  );
  return response.data;
};

export const getUserById = async (userId: string) => {
  const response = await api.get<ApiResponse<User>>(`/users/${userId}`);
  return response.data;
};

export const updateUser = async (userId: string, userData: Partial<User>) => {
  const response = await api.put<ApiResponse<User>>(
    `/users/${userId}`,
    userData
  );
  return response.data;
};

export const deleteUser = async (userId: string) => {
  const response = await api.delete<ApiResponse<{}>>(`/users/${userId}`);
  return response.data;
};
