export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, "slug");

  const config = useRuntimeConfig();

  const fetcher = $fetch.create({
    baseURL: config.public.apiBaseUrl,
    headers: {
      Accept: "application/json",
    },
  });

  return fetcher(`/public/application/slug/${slug}`);
});
