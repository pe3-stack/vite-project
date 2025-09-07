import { useAuthStore } from "../hooks/Auth/useAuthStore";
import InitialPageForm from "./InitialPageForm";

function InitialPage() {
  const { setToken } = useAuthStore();
  return <InitialPageForm />;
}

export default InitialPage;
