import type { PayloadStoreChangelogEntrie } from "~/types/api";
import type { Changelog } from "~/types/changelog";

export default function apiChangelog() {
  const api = useApi();

  function getChangelogs(projectId: string) {
    return api<Array<Changelog>>(
      endpoint(endpoints.changelog.get, { projectId })
    );
  }

  function getChangelog(projectId: string, id: string) {
    return api<Changelog>(
      endpoint(endpoints.changelog.show, {
        projectId,
        id,
      })
    );
  }

  function getPublicChangelogs(projectId: string) {
    return api<Array<Changelog>>(
      endpoint(endpoints.public.changelogs, { projectId })
    );
  }

  function storeChangelog(
    projectId: string,
    payload: PayloadStoreChangelogEntrie
  ) {
    return api<Changelog>(endpoint(endpoints.changelog.store, { projectId }), {
      method: "POST",
      body: payload,
    });
  }

  function updateChangelog(
    projectId: string,
    id: string,
    payload: PayloadStoreChangelogEntrie
  ) {
    return api<Changelog>(
      endpoint(endpoints.changelog.update, {
        projectId,
        id,
      }),
      {
        method: "PUT",
        body: payload,
      }
    );
  }

  function destroyChangelog(projectId: string, id: string) {
    return api(endpoint(endpoints.changelog.delete, { projectId, id }), {
      method: "DELETE",
    });
  }

  return {
    getChangelogs,
    getChangelog,
    getPublicChangelogs,
    storeChangelog,
    updateChangelog,
    destroyChangelog,
  };
}
