<script setup lang="ts">
import MarkdownIcon from '@/assets/images/markdown.svg'

const props = defineProps<{
    placeholder: string
    error?: string
}>()
const model = defineModel<string>()
</script>
<template>
    <div class="flex-1 flex flex-col bg-slate-100 focus-within:bg-white">
        <div class="w-full flex items-center justify-between px-8">
            <div class="flex flex-col text-xs text-red-500">
                {{ error }}
            </div>
            <img :src="MarkdownIcon" class="size-6 opacity-50" />
        </div>
        <textarea v-model="model"
            class="flex-1 px-8 pb-8 pt-2 outline-none bg-slate-100 focus:bg-white transition overflow-auto"
            :placeholder="placeholder" />
    </div>
</template>