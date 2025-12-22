<script setup lang="ts">
import { Skeleton } from '@/components/ui/skeleton'
</script>

<template>
  <div class="space-y-4">
    <Skeleton class="h-4 w-full" v-for="i in 5" :key="i" />
  </div>
</template>
