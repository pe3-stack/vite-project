// hooks/useAuth.ts
import { useMutation } from "@tanstack/react-query";
import { useAuthStore } from "./useAuthStore";
import { api } from "../../services/api";

interface AuthResponse {
  token: string;
}

interface RegisterData {
  email: string;
  password: string;
}

interface LoginData {
  email: string;
  password: string;
}

export function useAuth() {
  const { setToken } = useAuthStore();

  const register = useMutation({
    mutationFn: (data: RegisterData) =>
      api.post<AuthResponse>("/register", data),
    onSuccess: (res) => {
      setToken(res.data.token);
    },
  });

  const login = useMutation({
    mutationFn: (data: LoginData) => api.post<AuthResponse>("/login", data),
    onSuccess: (res) => {
      setToken(res.data.token);
    },
  });

  return { register, login };
}
