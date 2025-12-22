<script setup lang="ts">
import apiChangelog from '@/api/apiChangelog'
import apiProject from '@/api/apiProject'
import ChangelogEntrieForm from '@/components/forms/project/ChangelogEntrieForm.vue'
import HeaderSection from '@/components/sections/HeaderSection.vue'
import type { Changelog } from '@/types/changelog'
import type { Project } from '@/types/project'
import { ArrowLeft, ChevronRight } from 'lucide-vue-next'
import { computed, onMounted, reactive } from 'vue'

definePageMeta({
    middleware: "auth"
})

const route = useRoute()

const projectId = route.params.projectId as string
const changelogId = route.params.changelogId

const projectApi = apiProject()
const changelogApi = apiChangelog()

const state = reactive({
    project: {} as Project,
    changelog: null as Changelog | null,
})

onMounted(async () => {
    state.project = await projectApi.getProject(projectId).then((data) => data)

    if (changelogId) {
        state.changelog = await changelogApi.getChangelog(projectId, changelogId as string).then(
            (data) => data,
        )
    }
})

const title = computed(() => state.changelog?.title ?? 'Changelog')

async function eventSaved(data: Changelog) {
    console.log('_eventSaved', data)
    state.changelog = { ...data }
    await navigateTo({
        name: "project-projectId-changelog-changelogId",
        params: {
            projectId,
            changelogId: data.id
        }
    }, { replace: true })
}

function eventDelete() {
    return navigateTo({
        name: "project-projectId",
        params: {
            projectId
        }
    })
    //router.push({ name: 'user.project', params: { id: props.projectId } })
}
</script>
<template>
    <NuxtLayout name="user">
        <template #header>
            <HeaderSection>
                <div class="flex gap-8 items-center">
                    <RouterLink :to="{ name: 'project-projectId', params: { projectId } }">
                        <ArrowLeft />
                    </RouterLink>
                    <div class="flex flex-col">
                        <div class="flex gap-2 items-center">
                            <span>{{ state.project.name }}</span>
                            <ChevronRight class="size-4" />
                            <b>{{ title }}</b>
                        </div>
                        <small v-if="state.project.followers?.length">{{ state.project.followers?.length }}
                            seguidores</small>
                    </div>
                </div>
            </HeaderSection>
        </template>
        <div class="w-full h-full flex flex-col">
            <div class="flex-1 flex overflow-auto">
                <div class="flex-1 flex-col">
                    <ChangelogEntrieForm :project="state.project" :data="state.changelog" @saved="eventSaved"
                        @deleted="eventDelete" />
                </div>
            </div>
        </div>
    </NuxtLayout>
</template>
