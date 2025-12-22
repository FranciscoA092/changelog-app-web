<script setup lang="ts">
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from '@/components/ui/alert-dialog'

import { Loader2 } from 'lucide-vue-next'
import { useConfirmDialog } from '@/composables/useConfirmDialog'
import Button from '../button/Button.vue';

const { state, onConfirm, close } = useConfirmDialog()
</script>

<template>
  <AlertDialog :open="state.open">
    <AlertDialogContent class="w-[320px]">
      <AlertDialogHeader>
        <AlertDialogTitle>{{ state.title }}</AlertDialogTitle>
        <AlertDialogDescription>
          {{ state.description }}
        </AlertDialogDescription>
      </AlertDialogHeader>

      <AlertDialogFooter>
        <div class="w-full flex flex-col gap-2 pt-4">
          <Button variant="destructive" :disabled="state.loading" @click="onConfirm">
            <Loader2 v-if="state.loading" class="mr-2 h-4 w-4 animate-spin" />
            {{ state.confirmText }}
          </Button>
          <AlertDialogCancel :disabled="state.loading" @click="close(false)">
            {{ state.cancelText }}
          </AlertDialogCancel>

        </div>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</template>
