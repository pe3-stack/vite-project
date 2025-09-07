// hooks/useAuthStore.ts
import { useQueryClient } from "@tanstack/react-query";

const AUTH_QUERY_KEY = ["auth"];

export function useAuthStore() {
  const queryClient = useQueryClient();

  const setToken = (token: string) => {
    queryClient.setQueryData(AUTH_QUERY_KEY, { token });
  };

  const getToken = (): string | null => {
    const data = queryClient.getQueryData<{ token: string }>(AUTH_QUERY_KEY);
    return data?.token ?? null;
  };

  const clearToken = () => {
    queryClient.removeQueries({ queryKey: AUTH_QUERY_KEY });
  };

  return { setToken, getToken, clearToken };
}
