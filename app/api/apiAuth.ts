import type { AuthLogin, AuthSignup } from "@/types/auth";
import type { ResponseAuthLogin } from "@/types/api";

export default function apiAuth() {
  const api = useApi();

  function login(payload: AuthLogin) {
    return api<ResponseAuthLogin>(endpoint(endpoints.auth.login), {
      method: "POST",
      body: payload,
    });
  }

  function logout() {
    return api(endpoint(endpoints.auth.logout), {
      method: "POST",
    });
  }

  function signup(payload: AuthSignup) {
    return api<ResponseAuthLogin>(endpoint(endpoints.auth.signup), {
      method: "POST",
      body: payload,
    });
  }

  return { login, logout, signup };
}
