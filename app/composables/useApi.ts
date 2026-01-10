export function useApi(guest: boolean = false) {
  const config = useRuntimeConfig();
  const nuxtApp = useNuxtApp();

  return $fetch.create({
    baseURL: config.public.apiBaseUrl,
    credentials: "include",
    headers: {
      Accept: "application/json",
      ...(import.meta.server ? nuxtApp.ssrContext?.event.node.req.headers : {}),
    },
    onResponseError({ response }) {
      if (!guest && response.status === 401) {
        navigateTo({ name: "auth-Login" });
      }
    },
  });
}
