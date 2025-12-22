<script setup lang="ts">
import type { Provider } from '@/types/provider'
import type { LucideIcon } from 'lucide-vue-next'
import { computed } from 'vue'

const props = defineProps<{
  name: Provider
  title: string
  description?: string
  icon?: LucideIcon
  disabled?: boolean
}>()

const emit = defineEmits<{
  (e: 'change', value: Provider): void
}>()

const model = defineModel()

const isActive = computed(() => model.value === props.name)

const style = computed(() => ({
  'opacity-50': props.disabled,
  'border-primary': isActive.value,
  'hover:border-primary': !isActive.value && !props.disabled,
}))

function handleClick() {
  if (!props.disabled) {
    model.value = props.name
    emit('change', props.name)
  }
}
</script>
<template>
  <div
    class="w-full p-4 flex items-center gap-4 rounded-lg border-2 group transition cursor-pointer"
    :class="[style]"
    @click="handleClick"
  >
    <component
      v-if="icon"
      :is="icon"
      :class="isActive ? 'text-primary' : 'text-slate-500 group-hover:text-primary'"
    />
    <div class="flex-1 flex flex-col items-start justify-end">
      <span
        class="text-sm group-hover:text-primary group-hover:font-bold"
        :class="isActive ? 'text-primary font-bold' : 'text-slate-600'"
        >{{ title }}</span
      >
      <small class="text-[10px] text-slate-500" v-if="description">{{ description }}</small>
    </div>
  </div>
</template>
