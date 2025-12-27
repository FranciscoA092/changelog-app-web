import type { Provider } from "~/types/provider";

export function useGitProvider(provider: Exclude<Provider, "manual">) {
  const authStore = useAuthStore();

  const urlToConnect = computed(
    () => `http://localhost/api/provider/${provider}/connect`
  );

  const isConnected = computed(() =>
    authStore.getProvider(provider) !== null ? true : false
  );

  return {
    urlToConnect,
    isConnected,
  };
}
