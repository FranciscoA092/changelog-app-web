<script setup lang="ts">
import { MarkdownViewer } from '@/components/ui/markedown'
import Separator from '@/components/ui/separator/Separator.vue'
import { Skeleton } from '@/components/ui/skeleton'
import type { Changelog } from '@/types/changelog'
import { dateToExtensive } from '@/utils/date'
import { GalleryVerticalEnd } from 'lucide-vue-next'
import { computed, onMounted, reactive } from 'vue'

import GithubImage from '@/assets/images/github.svg'
// import apiProject from '~/api/apiProject'
import apiChangelog from '~/api/apiChangelog'
import RegisterFollowerForm from '~/components/forms/project/RegisterFollowerForm.vue'
import type { Project } from '~/types/project'

const route = useRoute()

const slug = computed(() => route.params.projectSlug as string)

// const projectApi = apiProject()
const changelogApi = apiChangelog()

// const { data: project, pending: loading } = await useAsyncData(
//     "project",
//     () => projectApi.getPublicProjectBySlug(slug.value),
//     {
//         watch: [slug],
//         immediate: true
//     }
// )
const { data: project, pending: loading, error } = await useAsyncData<Project>(
    "project",
    () => $fetch(`/api/public-project/${slug.value}`)
)

if (error.value) {
    throw createError({
        statusCode: 404,
        statusMessage: 'Projeto não encontrado',
    })
}

useHead({
    title: project.value?.name,
    meta: [
        { name: 'description', content: project.value?.description },
        { property: 'og:title', content: project.value?.name },
        { property: 'og:description', content: project.value?.description },
    ],
    link: [
        {
            rel: 'icon', href: project.value?.logo
        }
    ]
})

const state = reactive({
    changelogs: [] as Array<Changelog>,
    loading_list: false
})

onMounted(async () => {
    await loadChangelogs()
})

const projectId = computed(() => project.value?.id as string)

const changelogs = computed(() => state.changelogs.length ? state.changelogs.map((changelog) => {
    const description = !changelog.description.startsWith("#")
        ? "# " + changelog.title + " \n --- \n " + changelog.description
        : changelog.description

    return {
        ...changelog,
        description
    }
}) : [])

async function loadChangelogs() {
    state.loading_list = true
    await changelogApi.getPublicChangelogs(projectId.value)
        .then((data) => (state.changelogs = [...data]))
        .catch((error) => console.log('__error', error))
        .finally(() => state.loading_list = false)
}
</script>
<template>
    <NuxtLayout name="changelog">
        <template #project>
            <div class="w-full h-full flex flex-col justify-center items-center p-8">
                <div class="w-full flex flex-col gap-4">
                    <div class="flex items-center gap-2">
                        <img v-if="project?.logo" :src="project?.logo" class="h-6" />
                        <img v-else-if="project?.provider === 'github'" :src="GithubImage" class="size-6" />
                        <div class="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md"
                            v-else>
                            <GalleryVerticalEnd class="size-4" />
                        </div>
                        <Skeleton class="w-32 h-4" v-if="loading" />
                        <span v-else>{{ project?.name }}</span>
                    </div>
                    <h1 class="scroll-m-20 text-4xl font-extrabold tracking-tight text-balance">Changelog</h1>
                    <div class="w-full space-y-3" v-if="loading">
                        <Skeleton class="w-full h-3" />
                        <Skeleton class="w-full h-3" />
                        <Skeleton class="w-1/2 h-3" />
                    </div>
                    <p class="leading-7 text-slate-500" v-else>{{ project?.description }}</p>
                    <div>
                        <Skeleton class="w-20 h-8" v-if="loading" />
                        <div v-else>
                            <RegisterFollowerForm :project-id="projectId" v-if="project?.enable_follower" />
                        </div>
                    </div>
                </div>
            </div>
        </template>
        <template #releases>
            <div class="w-full h-full flex flex-col overflow-y-auto">
                <div class="w-full h-full flex" v-if="state.loading_list">
                    <div class="border-r hidden md:block">
                        <div class="text-xs sticky top-10 mt-8 pr-8">
                            <Skeleton class="w-32 h-3" />
                        </div>
                    </div>
                    <div class="flex-1 px-8 pb-8">
                        <Skeleton class="w-32 h-3 md:hidden" />
                        <div class="w-full space-y-8 py-8">
                            <Skeleton class="w-1/3 h-6" />
                            <Separator />
                            <div class="space-y-4">
                                <Skeleton v-for="i in 5" :key="i" class="w-full h-3" />
                                <Skeleton class="w-1/2 h-3" />
                                <Skeleton class="w-48 h-3" />
                            </div>
                            <div class="space-y-4">
                                <div class="w-full flex items-center gap-4" v-for="i in 5" :key="i">
                                    <Skeleton class="w-3 h-3 rounded-full" />
                                    <Skeleton class="w-52 h-3" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <template v-else-if="state.changelogs.length > 0">
                    <div v-for="changelog in changelogs" :key="changelog.id" class="w-full last:flex-1 flex">
                        <div class="border-r hidden md:block">
                            <div class="text-xs sticky top-10 mt-8 pr-8">
                                <span>{{ dateToExtensive(changelog.release_at) }}</span>
                            </div>
                        </div>
                        <div class="flex-1 px-8 pb-8">
                            <span class="md:hidden">{{ dateToExtensive(changelog.release_at) }}</span>
                            <MarkdownViewer :content="changelog.description" />
                        </div>
                    </div>
                </template>
            </div>
        </template>
    </NuxtLayout>
</template>
