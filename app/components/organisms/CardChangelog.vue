<script setup lang="ts">
import type { Changelog } from '@/types/changelog'
import { Scroll } from 'lucide-vue-next'

defineProps<{
  data: Changelog
}>()
</script>
<template>
  <div
    class="w-full flex items-center gap-4 p-4 rounded-2xl border group transition hover:border-primary cursor-pointer">
    <div
      class="size-12 rounded-full flex items-center justify-center bg-slate-100 transition group-hover:bg-primary group-hover:scale-105">
      <Scroll class="group-hover:text-white" />
    </div>
    <div class="flex-1 flex flex-col">
      <b>{{ data.title }}</b>
      <small class="text-slate-500">{{ data.version }}</small>
      <small class="text-slate-500">{{ dateToExtensive(data.release_at) }}</small>
    </div>
  </div>
</template>
