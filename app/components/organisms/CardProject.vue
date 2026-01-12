<script setup lang="ts">
import { EllipsisVertical, FolderCode, Github, Gitlab, MoveRight } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import { CardDescription, CardTitle } from '@/components/ui/card'
import type { Project } from '@/types/project'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Spinner } from '../ui/spinner'

const props = defineProps<{
    data: Project
    loading?: boolean
}>()

const emit = defineEmits<{
    (e: 'edit', value: Project): void
    (e: 'delete', value: Project): void
}>()

function goToProject() {
    return navigateTo({
        name: "project-projectId",
        params: {
            projectId: props.data.id
        }
    })
}

function handleEdit() {
    emit('edit', props.data)
}

async function handleDelete() {
    emit('delete', props.data)
}

function handleOpenProjectPublic() {
    return navigateTo({
        name: "changelog-projectSlug",
        params: {
            projectSlug: props.data.slug
        }
    }, {
        open: {
            target: "_blank"
        }
    })
}
</script>
<template>
    <div class="w-full flex flex-col border rounded-3xl p-8 gap-4 group transition hover:border-primary cursor-pointer">
        <div class="w-full flex items-start justify-between mb-2">
            <div class="size-12 rounded-full flex items-center justify-center bg-slate-100 transition group-hover:bg-primary group-hover:scale-105"
                v-if="!data.logo">
                <Github class="text-slate-400 group-hover:text-white" v-if="data.provider === 'github'" />
                <Gitlab class="text-slate-400 group-hover:text-white" v-else-if="data.provider === 'gitlab'" />
                <FolderCode class="text-slate-400 group-hover:text-white" v-else />
            </div>
            <div v-else class="h-12 w-24 bg-contain bg-no-repeat bg-left"
                :style="`background-image: url(${data.logo})`"></div>
            <DropdownMenu>
                <DropdownMenuTrigger as-child>
                    <Button variant="ghost" size="icon-sm" :disabled="loading">
                        <Spinner v-if="loading" />
                        <EllipsisVertical v-else />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuItem @click="handleOpenProjectPublic">URL pública</DropdownMenuItem>
                    <DropdownMenuItem @click="handleEdit">Editar</DropdownMenuItem>
                    <DropdownMenuItem @click="handleDelete">Excluir</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
        <div class="space-y-4 min-h-20 overflow-auto">
            <CardTitle class="text-ellipsis break-all">{{ data.name }}</CardTitle>
            <CardDescription class="line-clamp-2">{{ data.description }}</CardDescription>
        </div>
        <div class="flex items-center justify-between" @click="goToProject">
            <div class="flex-1">
                <span v-show="data.followers?.length" class="text-xs">
                    {{ data.followers?.length }} seguidores
                </span>
            </div>
            <MoveRight class="transition text-slate-200 group-hover:text-primary" />
        </div>
    </div>
</template>
