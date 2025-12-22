import type { Project } from "~/types/project";

export const useProjectStore = defineStore("project", () => {
  const projects = ref<Array<Project>>([]);

  function remove(id: string) {
    projects.value = projects.value.filter((i) => i.id !== id);
  }

  function update(id: string, data: Project) {
    const index = projects.value.findIndex((i) => i.id === id);
    if (index !== -1) {
      projects.value[index] = { ...data };
    }
  }

  return { projects, remove, update };
});
