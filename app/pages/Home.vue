<script setup lang="ts">
import CardProject from '@/components/organisms/CardProject.vue'
import { Button } from '@/components/ui/button'
import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from '@/components/ui/empty'
import { SkeletonCardProject } from '@/components/ui/skeleton'
import { useProjectStore } from '@/stores/project'
import type { Project } from '@/types/project'
import { FolderCode, Plus } from 'lucide-vue-next'
import { onMounted, reactive } from 'vue'
import { toast } from 'vue-sonner'
import apiProject from '~/api/apiProject'
import ProjectForm from '~/components/forms/project/ProjectForm.vue'
import { FetchError } from 'ofetch'
import type { ResponseDefault } from '~/types/api'

definePageMeta({
    layout: "user",
    middleware: "auth",
})

useHead({
    title: "Home"
})

const projectApi = apiProject()
const projectStore = useProjectStore()

const { confirm } = useConfirmDialog()

const state = reactive({
    loading: true,
    loading_project: undefined as string | undefined,
    openModalProject: false,
    project: undefined as Project | undefined,
})

function openModalProject() {
    state.openModalProject = true
}

function closeModalProject() {
    state.openModalProject = false
}

function eventProjectEdit(project: Project) {
    state.project = { ...project }
    state.openModalProject = true
}

async function eventProjectDelete(project: Project) {
    state.loading_project = project.id
    try {
        await confirm({
            title: "Confirmar exclusão",
            description: "Deseja mesmo excluir este projeto? está ação não poderá ser desfeita e ao excluir este projeto, todos os changelogs associados também serão removidos.",
            confirmText: "Sim, excluir projeto",
            action: async () => {
                await projectApi.destroyProject(project.id)
                    .then(() => projectStore.remove(project.id))
            }
        })

        toast.success("Projeto excluido com sucesso")
    } catch (error: unknown | FetchError<ResponseDefault>) {
        const message = error instanceof FetchError
            ? error.response?._data.message || "Erro ao tentar excluir este projeto."
            : "Erro ao tentar excluir este projeto."
        toast.error(message)
    } finally {
        state.loading_project = undefined
    }
}

onMounted(async () => {
    await projectApi.getProjects()
        .then((data) => (projectStore.projects = [...data]))
        .finally(() => (state.loading = false))
})
</script>
<template>
    <div class="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 p-8" v-if="state.loading">
        <SkeletonCardProject v-for="i in 5" :key="i" />
    </div>
    <div class="w-full h-full" v-else>
        <div class="w-full h-full flex" v-if="!projectStore.projects.length && !state.loading">
            <div class="flex-1">
                <Empty class="w-full h-full">
                    <EmptyHeader>
                        <EmptyMedia variant="icon">
                            <FolderCode />
                        </EmptyMedia>
                        <EmptyTitle>Sem projetos</EmptyTitle>
                        <EmptyDescription>
                            Você ainda não criou nenhum projeto. Comece criando seu primeiro projeto.
                        </EmptyDescription>
                    </EmptyHeader>
                    <EmptyContent>
                        <Button @click="openModalProject"> Criar projeto
                            <Plus />
                        </Button>
                    </EmptyContent>
                </Empty>
            </div>
        </div>
        <div class="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 p-8" v-else>
            <!-- add -->
            <div class="w-full min-h-[260px] bg-slate-100 text-slate-500 rounded-4xl group p-8 flex flex-col items-center justify-center text-center gap-4 transition hover:bg-primary hover:text-white hover:shadow-2xl hover:scale-105 cursor-pointer"
                @click="openModalProject">
                <Plus class="size-12" />
                <span>Clique aqui e adicione mais projetos</span>
            </div>
            <!-- cards -->
            <CardProject v-for="project in projectStore.projects" :key="project.id" :data="project"
                :loading="state.loading_project === project.id" @edit="eventProjectEdit" @delete="eventProjectDelete" />
        </div>
    </div>

    <ProjectForm v-model="state.openModalProject" :data="state.project" @saved="closeModalProject" />
</template>
