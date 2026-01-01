import { useAuthStore } from "~/stores/auth";

export default defineNuxtRouteMiddleware(() => {
  const authStore = useAuthStore();
  if (!authStore.initialized) {
    return;
  }
  if (!authStore.isAuthenticated) {
    return navigateTo({ name: "auth-Login" });
  }

  return;
});
