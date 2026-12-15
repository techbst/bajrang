import { apiClient } from "./client";

export type LoginInput = {
  email: string;
  password: string;
};

export type AuthCustomer = { id: string; name: string; company: string; email: string };
type AuthResponse = { ok: boolean; data: { customer: AuthCustomer } };

export async function login(input: LoginInput) {
  const response = await apiClient.post<AuthResponse>("/api/auth/login", input);
  return response.data;
}

export type RegisterInput = { name: string; company: string; email: string; phone?: string; gst?: string; password: string };

export async function register(input: RegisterInput) {
  const response = await apiClient.post<AuthResponse>("/api/auth/register", input);
  return response.data;
}

export async function logout() {
  return apiClient.post<{ success: boolean }>("/auth/logout");
}
