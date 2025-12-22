import { useAuthStore } from "~/stores/auth";

export default defineNuxtRouteMiddleware(async () => {
  const authStore = useAuthStore();
  const token = useCookie<string | null>(USER_TOKEN_OF_SESSION_AUTH);

  if (authStore.isAuthenticated) {
    return;
  }

  if (!authStore.isAuthenticated && token.value) {
    authStore.token = token.value;
    try {
      const user = await authStore.getUser();

      authStore.setAuthSession({
        token: token.value,
        user,
      });
    } catch (error) {
      console.log("__error.auth", error);
      authStore.logout();
      return navigateTo({ name: "auth-Login" });
    }
  }

  return navigateTo({ name: "auth-Login" });
});
