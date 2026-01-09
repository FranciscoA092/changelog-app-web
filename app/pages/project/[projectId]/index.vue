<script setup lang="ts">
import CardChangelog from '@/components/organisms/CardChangelog.vue'
import HeaderSection from '@/components/sections/HeaderSection.vue'
import { Button } from '@/components/ui/button'
import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from '@/components/ui/empty'
import { SkeletonCardChangelog } from '@/components/ui/skeleton'
import type { Changelog } from '@/types/changelog'
import type { Project } from '@/types/project'
import { ArrowLeft, ArrowRight, HandMetal, Plus } from 'lucide-vue-next'
import { onMounted, reactive } from 'vue'
import apiChangelog from '~/api/apiChangelog'
import apiProject from '~/api/apiProject'

definePageMeta({
    middleware: "auth"
})

const route = useRoute()

const projectId = route.params.projectId as string

const projectApi = apiProject()
const changelogApi = apiChangelog()

const authStore = useAuthStore()

const state = reactive({
    loading: {
        list: false as boolean,
        submit: false as boolean,
    },
    project: {} as Project,
    changelogSelected: null as string | null,
    changelogs: [] as Array<Changelog>,
})

const messageEmpty = computed(() => authStore.canCreateChangelogs
    ? "Hm, isso não está certo, vamos vou te ajudar, clique no botão logo abaixo e registre oprimeiro changelog do seu projeto."
    : "Parece que atingiu o limite do seu plano, clique no botão abaixo e faça upgrade.")

onMounted(async () => {
    await projectApi.getProject(projectId).then(async (data) => {
        state.project = data
        await loadChangelogs()
    })
})

function goToChangelogEdit() {
    return navigateTo({
        name: "project-projectId-changelog-changelogId"
    })
}

function openChangelog(id: string) {
    return navigateTo({
        name: "project-projectId-changelog-changelogId",
        params: {
            projectId,
            changelogId: id
        }
    })
}

async function loadChangelogs() {
    state.loading.list = true
    await changelogApi.getChangelogs(state.project.id)
        .then((data) => (state.changelogs = data))
        .catch((error) => console.log('__error', error))
        .finally(() => (state.loading.list = false))
}
</script>
<template>
    <NuxtLayout name="user">
        <template #header>
            <HeaderSection>
                <div class="flex gap-8 items-center">
                    <RouterLink :to="{ name: 'Home' }">
                        <ArrowLeft />
                    </RouterLink>
                    <div class="flex flex-col">
                        <b>{{ state.project.name }}</b>
                        <small v-if="state.project.followers?.length">{{ state.project.followers?.length }}
                            seguidores</small>
                    </div>
                </div>
            </HeaderSection>
        </template>
        <div class="w-full h-full flex items-center justify-center"
            v-if="state.changelogs.length === 0 && !state.loading.list">
            <div class="flex-1">
                <Empty>
                    <EmptyHeader>
                        <EmptyMedia variant="icon">
                            <HandMetal />
                        </EmptyMedia>
                        <EmptyTitle>Sem changelog</EmptyTitle>
                        <EmptyDescription>
                            {{ messageEmpty }}
                        </EmptyDescription>
                    </EmptyHeader>
                    <EmptyContent>
                        <Button v-if="authStore.canCreateChangelogs" @click="goToChangelogEdit">
                            Adicionar changelog
                            <Plus />
                        </Button>
                        <Button v-else @click="goToChangelogEdit">
                            Planos de assinatura
                            <ArrowRight />
                        </Button>
                    </EmptyContent>
                </Empty>
            </div>
        </div>
        <div class="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 p-8"
            v-else-if="state.changelogs.length > 0 && !state.loading.list">
            <div v-if="authStore.canCreateChangelogs"
                class="w-full flex items-center justify-center gap-4 p-4 rounded-2xl border border-transparent bg-slate-100 text-slate-500 group transition hover:bg-primary hover:text-white hover:border-primary hover:scale-105 hover:shadow-2xl cursor-pointer"
                @click="goToChangelogEdit">
                <Plus />
                <span>Adicionar changelog</span>
            </div>
            <CardChangelog v-for="changelog in state.changelogs" :key="changelog.id" :data="changelog"
                @click="openChangelog(changelog.id)" />
        </div>
        <div class="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 p-8" v-else>
            <SkeletonCardChangelog v-for="i in 5" :key="i" />
        </div>
    </NuxtLayout>
</template>
