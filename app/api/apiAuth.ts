import type { AuthLogin, AuthSignup } from "@/types/auth";
import type {
  PayloadResetPassword,
  ResponseAuthLogin,
  ResponseDefault,
} from "@/types/api";

export default function apiAuth() {
  const api = useApi(true);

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

  function requestForgotPassword(email: string) {
    return api<ResponseDefault>(
      endpoint(endpoints.auth.forgot_password.request),
      {
        method: "POST",
        body: { email },
      }
    );
  }

  function resetPassword(payload: PayloadResetPassword) {
    return api<ResponseDefault>(
      endpoint(endpoints.auth.forgot_password.reset),
      {
        method: "POST",
        body: payload,
      }
    );
  }

  return { login, logout, signup, requestForgotPassword, resetPassword };
}
