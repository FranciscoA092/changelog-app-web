export function useApi() {
  const config = useRuntimeConfig();
  const token = useCookie<string | null>(USER_TOKEN_OF_SESSION_AUTH);

  return $fetch.create({
    baseURL: config.public.apiBaseUrl,
    headers: {
      Accept: "application/json",
    },
    onRequest({ options }) {
      options.headers.append("Accept", "application");

      if (token.value) {
        options.headers.append("Authorization", `Bearer ${token.value}`);
      }
    },
  });
}
