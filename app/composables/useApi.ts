export function useApi() {
  const config = useRuntimeConfig();
  const nuxtApp = useNuxtApp();

  return $fetch.create({
    baseURL: config.public.apiBaseUrl,
    credentials: "include",
    headers: {
      Accept: "application/json",
      ...(import.meta.server ? nuxtApp.ssrContext?.event.node.req.headers : {}),
    },
  });
}
