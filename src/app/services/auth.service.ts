import api from "./api";

const TOKEN_KEY = "elitecraft-token";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: "admin" | "user";
}

export interface AuthResponse {
  user: AuthUser;
  token: string;
}

export const authService = {
  async login(email: string, password: string): Promise<AuthResponse> {
    const { data } = await api.post<AuthResponse>("/auth/login", {
      email,
      password,
    });
    localStorage.setItem(TOKEN_KEY, data.token);
    return data;
  },

  async register(payload: RegisterPayload): Promise<AuthResponse> {
    const { data } = await api.post<AuthResponse>("/auth/register", payload);
    localStorage.setItem(TOKEN_KEY, data.token);
    return data;
  },

  logout() {
    localStorage.removeItem(TOKEN_KEY);
  },

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  },

  isAuthenticated(): boolean {
    return Boolean(localStorage.getItem(TOKEN_KEY));
  },

  /* ---------- NEW: Forget Password ---------- */
  async forgetPassword(email: string) {
    const { data } = await api.post("/auth/forget-password", { email });
    return data;
  },

  /* ---------- NEW: Reset Password ---------- */
  async resetPassword(token: string, newPassword: string) {
    const { data } = await api.post("/auth/reset-password", {
      token,
      password: newPassword,
    });
    return data;
  },
};
