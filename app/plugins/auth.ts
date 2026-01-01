export default defineNuxtPlugin(async () => {
  const auth = useAuthStore();

  if (auth.initialized) return;

  try {
    const user = await auth.getUser();
    auth.setAuthSession({
      user,
    });
  } catch (error) {
    auth.logout();
  } finally {
    auth.initialized = true;
  }
});
