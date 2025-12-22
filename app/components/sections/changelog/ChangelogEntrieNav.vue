<script setup lang="ts">
import type { Changelog } from '@/types/changelog'
import { dateToExtensive } from '@/utils/date'
import { Check } from 'lucide-vue-next'

withDefaults(
  defineProps<{
    data: Changelog
    active: boolean
  }>(),
  {
    active: false,
  },
)

const emit = defineEmits<{
  (e: 'selected', value: string): void
}>()
</script>
<template>
  <div
    class="w-full flex items-center border-b p-8 gap-4 bg-[#F2F3F8] transition hover:bg-white hover:scale-105 hover:shadow-2xl cursor-pointer"
    @click="emit('selected', data.id as string)"
  >
    <div
      class="w-8 h-8 flex items-center justify-center border border-slate-300 rounded-full"
      :class="active ? 'bg-primary' : 'bg-slate-50'"
    >
      <Check class="size-4" :class="active ? 'text-white' : ''" />
    </div>
    <div class="flex-1 flex flex-col">
      <span class="text-sm" :class="active ? 'font-bold' : ''">{{ data.title }}</span>
      <small class="text-slate-400 text-xs">{{ dateToExtensive(data.release_at) }}</small>
    </div>
  </div>
</template>
