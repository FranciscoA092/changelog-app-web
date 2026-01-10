import type {
  LaravelValidationErrors,
  PayloadUserChangePassword,
  PayloadUserUpdate,
  ResponseDefault,
  ResponseUpdateUser,
} from "@/types/api";

export default function apiUser() {
  const api = useApi();

  function update(payload: PayloadUserUpdate) {
    const data = new FormData();

    Object.entries(payload).forEach(([key, value]) => {
      if (key === "avatar") {
        if (value instanceof File) {
          data.append("avatar", value);
        }
        return;
      }
      data.append(key, String(value));
    });

    return api<ResponseUpdateUser>(endpoint(endpoints.user.update), {
      method: "PUT",
      body: data,
    });
  }

  function changePassword(payload: PayloadUserChangePassword) {
    return api<LaravelValidationErrors>(
      endpoint(endpoints.user.change_password),
      {
        method: "POST",
        body: { ...payload },
      }
    );
  }

  function deleteAccount(password: string) {
    return api<ResponseDefault>(endpoint(endpoints.user.delete_account), {
      method: "POST",
      body: { password },
    });
  }

  return { update, changePassword, deleteAccount };
}
