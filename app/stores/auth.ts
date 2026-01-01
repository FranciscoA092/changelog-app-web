import type { User, UserProvider } from "@/types/user";
import type { FetchError } from "ofetch";
import apiAuth from "~/api/apiAuth";
import type { Provider } from "~/types/provider";

export const useAuthStore = defineStore("auth", () => {
  const user = ref<User>();
  const initialized = ref<boolean>(false);

  const api = useApi();
  const authApi = apiAuth();

  const isAuthenticated = computed(() => !!user.value?.email);

  function getProvider(
    provider: Exclude<Provider, "manual">
  ): UserProvider | null {
    return (
      user.value?.providers?.filter((i) => i.provider === provider)[0] ?? null
    );
  }

  function getUser(token: string = "") {
    return new Promise(
      (
        resolve: (value: User) => void,
        reject: (reason: FetchError) => void
      ) => {
        const options: any = {};

        if (token) {
          options.headers = {
            Authorization: `Bearer ${token}`,
          };
        }

        api<User>(endpoint(endpoints.auth.user), options)
          .then((data) => resolve(data))
          .catch((error) => reject(error));
      }
    );
  }

  function setAuthSession(data: { user: User }) {
    user.value = { ...data.user };
  }

  async function logout() {
    user.value = undefined;
    await authApi.logout();
  }

  return {
    user,
    initialized,
    isAuthenticated,
    getUser,
    getProvider,
    setAuthSession,
    logout,
  };
});
