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

  const canCreateProjects = computed(
    () =>
      user.value &&
      user.value.subscription.usage.projects <
        user.value.subscription.limits.projects
  );

  const canCreateChangelogs = computed(
    () =>
      user.value &&
      user.value.subscription.usage.changelogs <
        user.value.subscription.limits.changelogs
  );

  function getProvider(
    provider: Exclude<Provider, "manual">
  ): UserProvider | null {
    return (
      user.value?.providers?.filter((i) => i.provider === provider)[0] ?? null
    );
  }

  function updateUser(data: User) {
    user.value = {
      ...user.value,
      ...data,
    };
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

  function incrementUsageLimitProject() {
    if (user.value) {
      user.value.subscription.usage.projects += 1;
    }
  }

  function decrementUsageLimitProject() {
    if (user.value && user.value.subscription.usage.projects > 0) {
      user.value.subscription.usage.projects -= 1;
    }
  }

  function incrementUsageLimitChangelogs() {
    if (user.value) {
      user.value.subscription.usage.changelogs += 1;
    }
  }

  function decrementUsageLimitChangelogs() {
    if (user.value && user.value.subscription.usage.changelogs > 0) {
      user.value.subscription.usage.changelogs -= 1;
    }
  }

  async function logout() {
    user.value = undefined;
    await authApi.logout();
  }

  return {
    user,
    initialized,
    isAuthenticated,
    canCreateProjects,
    canCreateChangelogs,
    updateUser,
    getUser,
    getProvider,
    setAuthSession,
    logout,
    incrementUsageLimitChangelogs,
    decrementUsageLimitChangelogs,
    incrementUsageLimitProject,
    decrementUsageLimitProject,
  };
});
