<script setup lang="ts">
import Skeleton from './Skeleton.vue'
</script>
<template>
  <div
    class="w-full flex items-center gap-4 p-4 rounded-2xl border group transition hover:border-primary cursor-pointer">
    <Skeleton class="size-12 rounded-full" />
    <div class="flex-1 flex flex-col gap-1">
      <Skeleton class="w-full h-3" />
      <Skeleton class="w-28 h-2" />
      <Skeleton class="w-28 h-2" />
    </div>
  </div>
</template>
