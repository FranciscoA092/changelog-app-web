import type { RequestPaginationParams, ResponseGetProjects } from "~/types/api";
import type { Project, ProjectForm } from "~/types/project";

export default function apiProject() {
  const api = useApi();

  function getProjects(
    params: RequestPaginationParams = {
      page: 1,
      per_page: 10,
    }
  ) {
    const url =
      endpoint(endpoints.projects.get) +
      "?" +
      new URLSearchParams(params as any).toString();
    return api<ResponseGetProjects>(url);
  }

  function getProject(id: string) {
    return api<Project>(endpoint(endpoints.projects.show, { id }));
  }

  function getPublicProjectBySlug(slug: string) {
    return api<Project>(endpoint(endpoints.public.project, { slug }));
  }

  function storeProject(payload: ProjectForm) {
    const data = new FormData();

    Object.entries(payload).forEach(([key, value]) => {
      if (key === "logo") {
        if (value instanceof File) {
          data.append("logo", value);
        }
        return;
      }
      if (key === "enable_follower") {
        data.append(key, payload.enable_follower ? "1" : "0");
        return;
      }
      data.append(key, String(value));
    });

    console.log(endpoint(endpoints.projects.store));

    return api<Project>(endpoint(endpoints.projects.store), {
      method: "POST",
      body: data,
    });
  }

  function updateProject(id: string, payload: ProjectForm) {
    const data = new FormData();

    Object.entries(payload).forEach(([key, value]) => {
      if (key === "logo") {
        if (value instanceof File) {
          data.append("logo", value);
        }
        return;
      }
      if (key === "enable_follower") {
        data.append(key, payload.enable_follower ? "1" : "0");
        return;
      }
      data.append(key, String(value));
    });

    return api<Project>(endpoint(endpoints.projects.update, { id }), {
      method: "PUT",
      body: data,
    });
  }

  function destroyProject(id: string) {
    return api(endpoint(endpoints.projects.delete, { id }), {
      method: "DELETE",
    });
  }

  return {
    getProjects,
    getProject,
    getPublicProjectBySlug,
    storeProject,
    updateProject,
    destroyProject,
  };
}
