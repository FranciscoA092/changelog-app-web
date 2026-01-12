import type { Provider } from "~/types/provider";

export function useGitProvider(provider: Exclude<Provider, "manual">) {
  const authStore = useAuthStore();

  const urlToConnect = computed(() =>
    process.env.NODE_ENV === "production"
      ? `https://api.changelog.app.br/api/provider/${provider}/connect`
      : `http://localhost/api/provider/${provider}/connect`
  );

  const isConnected = computed(() =>
    authStore.getProvider(provider) !== null ? true : false
  );

  const nickname = computed(() => authStore.getProvider(provider)?.nickname);

  return {
    urlToConnect,
    isConnected,
    nickname,
  };
}
