<script setup lang="ts">
import BrandImage from '@/assets/images/brand.svg'
</script>
<template>
  <div class="flex items-center gap-1">
    <span class="text-slate-600 font-bold dark:text-white">amdev</span>
    <img :src="BrandImage" class="w-4" />
  </div>
</template>
