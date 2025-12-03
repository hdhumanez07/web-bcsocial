import { apiClient } from "./client";
export interface Onboarding {
  id: string;
  name: string;
  document: string;
  email: string;
  initialAmount: number;
  status: "REQUESTED" | "IN_PROGRESS" | "COMPLETED" | "REJECTED";
  createdAt: string;
  updatedAt: string;
}
export interface CreateOnboardingData {
  name: string;
  document: string;
  email: string;
  initialAmount: number;
}
export interface UpdateOnboardingStatusData {
  status: "REQUESTED" | "IN_PROGRESS" | "COMPLETED" | "REJECTED";
}
export const onboardingApi = {
  getAll: async (token: string): Promise<Onboarding[]> => {
    return apiClient.get<Onboarding[]>("/onboarding", token);
  },
  getById: async (id: string, token: string): Promise<Onboarding> => {
    return apiClient.get<Onboarding>(`/onboarding/${id}`, token);
  },
  create: async (
    data: CreateOnboardingData,
    token: string
  ): Promise<Onboarding> => {
    return apiClient.post<Onboarding>("/onboarding", data, token);
  },
  updateStatus: async (
    id: string,
    data: UpdateOnboardingStatusData,
    token: string
  ): Promise<Onboarding> => {
    return apiClient.patch<Onboarding>(`/onboarding/${id}/status`, data, token);
  },
  delete: async (id: string, token: string): Promise<void> => {
    return apiClient.delete<void>(`/onboarding/${id}`, token);
  },
};
