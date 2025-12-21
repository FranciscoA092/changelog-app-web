export function useApi() {
  const config = useRuntimeConfig();
  const token = useCookie<string | null>(USER_TOKEN_OF_SESSION_AUTH);

  return $fetch.create({
    baseURL: config.public.apiBaseUrl,
    credentials: "include",
    onRequest({ options }) {
      if (token.value) {
        options.headers = {
          ...options.headers,
          Authorization: `Bearer ${token.value}`,
        };
      }
    },
  });
}
