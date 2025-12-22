import type { ResponseGetRepositoriesProvider } from "~/types/api";
import type { Provider } from "~/types/provider";

export default function apiProvider() {
  const api = useApi();

  function getListRepositories(provider: Provider) {
    return api<ResponseGetRepositoriesProvider>(
      endpoint(endpoints.providers.repositories, { provider })
    );
  }

  return { getListRepositories };
}
