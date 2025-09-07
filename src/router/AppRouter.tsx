import { BrowserRouter, Route, Routes } from "react-router-dom";
import { InitialPage } from "../pages";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
export const AppRouter = () => {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<InitialPage />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
};
