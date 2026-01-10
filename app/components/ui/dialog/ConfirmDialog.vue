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
import Button from '../button/Button.vue'
import Input from '../input/Input.vue'
import Label from '../label/Label.vue'

const { state, onConfirm, close, updateFieldValue } = useConfirmDialog()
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

      <!-- Render fields if they exist -->
      <div v-if="state.fields.length > 0" class="space-y-4 py-4">
        <div v-for="field in state.fields" :key="field.name" class="space-y-2">
          <Label :for="field.name">{{ field.label }}</Label>
          <Input :id="field.name" :type="field.type || 'text'" :placeholder="field.placeholder"
            v-model="state.fieldValues[field.name]" @update:modelValue="updateFieldValue(field.name, $event)"
            :class="{ 'border-red-500 focus:border-red-500': state.fieldErrors[field.name] }" />
          <p v-if="state.fieldErrors[field.name]" class="text-sm text-red-600">
            {{ state.fieldErrors[field.name] }}
          </p>
        </div>
      </div>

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
