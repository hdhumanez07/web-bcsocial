import { apiClient } from "./client";
export interface RegisterData {
  username: string;
  email: string;
  password: string;
}
export interface LoginData {
  username: string;
  password: string;
}
export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  token_type: string;
  user: {
    id: string;
    email: string;
    username: string;
  };
}
export const authApi = {
  register: async (data: RegisterData): Promise<AuthResponse> => {
    return apiClient.post<AuthResponse>("/auth/register", data);
  },
  login: async (data: LoginData): Promise<AuthResponse> => {
    return apiClient.post<AuthResponse>("/auth/login", data);
  },
  refresh: async (refreshToken: string): Promise<AuthResponse> => {
    return apiClient.post<AuthResponse>("/auth/refresh", { refreshToken });
  },
  logout: async (token: string): Promise<void> => {
    return apiClient.post<void>("/auth/logout", {}, token);
  },
};
