<script setup lang="ts">
import { Skeleton } from '@/components/ui/skeleton'
</script>

<template>
  <div v-for="i in 5" :key="i" class="w-full flex items-center border-b p-8 gap-4">
    <Skeleton class="w-8 h-8 rounded-full" />
    <div class="flex-1 flex flex-col gap-2">
      <Skeleton class="w-full h-3" />
      <Skeleton class="w-1/3 h-2" />
    </div>
  </div>
</template>
