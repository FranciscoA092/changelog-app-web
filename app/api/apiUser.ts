import type {
  LaravelValidationErrors,
  PayloadUserChangePassword,
} from "@/types/api";

export default function apiUser() {
  const api = useApi();

  function changePassword(payload: PayloadUserChangePassword) {
    return api<LaravelValidationErrors>(
      endpoint(endpoints.user.change_password),
      {
        method: "POST",
        body: { ...payload },
      }
    );
  }

  return { changePassword };
}
