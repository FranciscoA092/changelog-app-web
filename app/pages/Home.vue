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
import type { PaginationMeta, RequestPaginationParams, ResponseDefault } from '~/types/api'
import { Pagination } from '~/components/ui/pagination'

definePageMeta({
    layout: "user",
    middleware: "auth",
})

useHead({
    title: "Home"
})

const projectApi = apiProject()
const projectStore = useProjectStore()
const authStore = useAuthStore()

const { confirm } = useConfirmDialog()

const state = reactive({
    loading: true,
    loading_project: undefined as string | undefined,
    openModalProject: false,
    project: undefined as Project | undefined,
    pagination: {
        current_page: 1,
        from: 1,
        last_page: 1,
        total: 1,
        per_page: 10,
        to: 1
    } as PaginationMeta
})

const hasBannerToSubscription = computed(() => authStore.user?.subscription.plan === "free")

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
                toast.success("Projeto excluido com sucesso")
                authStore.decrementUsageLimitProject()
            }
        })

    } catch (error: unknown | FetchError<ResponseDefault>) {
        const message = error instanceof FetchError
            ? error.response?._data.message || "Erro ao tentar excluir este projeto."
            : "Erro ao tentar excluir este projeto."
        toast.error(message)
    } finally {
        state.loading_project = undefined
    }
}

async function loadProjects(params: RequestPaginationParams = {
    page: 1, per_page: 10
}) {
    state.loading = true
    await projectApi.getProjects(params)
        .then(({ data, meta }) => {
            state.pagination = { ...meta }
            projectStore.projects = [...data]
        })
        .finally(() => (state.loading = false))
}

async function handleNextPage() {
    await loadProjects({
        page: state.pagination.current_page + 1,
        per_page: state.pagination.per_page
    })
}

async function handlePreviousPage() {
    await loadProjects({
        page: state.pagination.current_page - 1,
        per_page: state.pagination.per_page
    })
}

onMounted(async () => {
    await loadProjects()
})

function goToPlans() {
    navigateTo({ name: "Plans" })
}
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
            <div v-if="authStore.canCreateProjects"
                class="w-full sm:min-h-[260px] bg-slate-100 text-slate-500 rounded-4xl group p-8 flex flex-row sm:flex-col items-center justify-center text-center gap-4 transition hover:bg-primary hover:text-white hover:shadow-2xl hover:scale-105 cursor-pointer"
                @click="openModalProject">
                <Plus class="size-12" />
                <span>Clique aqui e adicione mais projetos</span>
            </div>

            <div v-if="hasBannerToSubscription"
                class="w-full sm:min-h-[260px] bg-slate-100 text-slate-500 rounded-4xl group p-8 flex flex-row sm:flex-col items-center justify-center text-center gap-4 transition hover:bg-primary hover:text-white hover:shadow-2xl hover:scale-105 cursor-pointer"
                @click="goToPlans">
                <h2 class="text-lg font-bold">Leve seus changelogs para o próximo nível 🚀</h2>
                <span class="text-sm">Desbloqueie recursos premium, automações e mais controle sobre suas
                    releases.</span>
            </div>
            <!-- cards -->
            <CardProject v-for="project in projectStore.projects" :key="project.id" :data="project"
                :loading="state.loading_project === project.id" @edit="eventProjectEdit" @delete="eventProjectDelete" />

            <div class="col-span-1 sm:col-span-2 md:col-span-4" v-if="state.pagination.last_page > 1">
                <Pagination v-slot="{ page }" :items-per-page="state.pagination.per_page"
                    :page="state.pagination.current_page" :total="state.pagination.total" :default-page="1">
                    <PaginationContent v-slot="{ items }">
                        <PaginationPrevious @click="handlePreviousPage" />
                        <template v-for="(item, index) in items" :key="index">
                            <PaginationItem v-if="item.type === 'page'" :value="item.value"
                                :is-active="item.value === page">
                                {{ item.value }}
                            </PaginationItem>
                        </template>

                        <PaginationEllipsis v-if="items.length > 6" :index="4" />
                        <PaginationNext @click="handleNextPage" />
                    </PaginationContent>
                </Pagination>
            </div>

        </div>
    </div>

    <ProjectForm v-model="state.openModalProject" :data="state.project" @saved="closeModalProject" />
</template>
