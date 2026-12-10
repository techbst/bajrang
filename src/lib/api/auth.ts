import { apiClient } from "./client";

export type LoginInput = {
  email: string;
  password: string;
};

export async function login(input: LoginInput) {
  return apiClient.post<{ customer: { id: string; name: string; company: string; email: string } }>("/api/auth/login", input);
}

export type RegisterInput = { name: string; company: string; email: string; phone?: string; gst?: string; password: string };

export async function register(input: RegisterInput) {
  return apiClient.post<{ customer: { id: string; name: string; company: string; email: string } }>("/api/auth/register", input);
}

export async function logout() {
  return apiClient.post<{ success: boolean }>("/auth/logout");
}
