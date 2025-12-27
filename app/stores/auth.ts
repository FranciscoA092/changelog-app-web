import type { User, UserProvider } from "@/types/user";
import { USER_TOKEN_OF_SESSION_AUTH } from "~/utils/constants";
import type { FetchError } from "ofetch";
import type { Provider } from "~/types/provider";

export const useAuthStore = defineStore("auth", () => {
  const token = ref<string | null>(null);
  const user = ref<User>();
  const cookie = useCookie<string | null>(USER_TOKEN_OF_SESSION_AUTH, {
    sameSite: "lax",
    secure: true,
  });
  const api = useApi();

  const isAuthenticated = computed(
    () => !!token.value && !!user.value?.email && !!cookie.value?.length
  );

  function getProvider(
    provider: Exclude<Provider, "manual">
  ): UserProvider | null {
    return (
      user.value?.providers?.filter((i) => i.provider === provider)[0] ?? null
    );
  }

  function getUser() {
    return new Promise(
      (
        resolve: (value: User) => void,
        reject: (reason: FetchError) => void
      ) => {
        api<User>(endpoint(endpoints.auth.user))
          .then((data) => resolve(data))
          .catch((error) => reject(error));
      }
    );
  }

  function setAuthToken(value: string) {
    token.value = value;
    cookie.value = value;
  }

  function setAuthSession(data: { token: string; user: User }) {
    token.value = data.token;
    user.value = { ...data.user };
    cookie.value = data.token;
  }

  function logout() {
    user.value = undefined;
    token.value = null;
    cookie.value = null;
  }

  return {
    user,
    token,
    isAuthenticated,
    getUser,
    getProvider,
    setAuthToken,
    setAuthSession,
    logout,
  };
});
