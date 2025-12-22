<script setup lang="ts">
import 'vue-sonner/style.css'
import { Toaster } from '@/components/ui/sonner'
import ConfirmDialog from '@/components/ui/dialog/ConfirmDialog.vue';
</script>
<template>
  <NuxtLayout>
    <NuxtPage />
    <Toaster />
    <ConfirmDialog />
  </NuxtLayout>
</template>
