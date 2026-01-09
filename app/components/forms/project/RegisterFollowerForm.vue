<script setup lang="ts">
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp'
import { Spinner } from '@/components/ui/spinner'
import type { LaravelValidationErrors } from '@/types/api'
import { Check } from 'lucide-vue-next'
import { reactive } from 'vue'
import { REGEXP_ONLY_DIGITS_AND_CHARS } from 'vue-input-otp'
import { toast } from 'vue-sonner'
import apiFollower from '~/api/apiFollower'
import { FetchError } from 'ofetch'

const props = defineProps<{
  projectId: string
}>()

const followerApi = apiFollower()

const { errors, hasError, getError, cleanErrors } = useValidationErrors()

const state = reactive({
  isOpen: false,
  loading: false,
  needToken: false,
  email: '',
  token: '',
  following: false,
})

function openDialog() {
  if (!state.following) {
    state.isOpen = true
  }
}

async function handleSubmit() {
  cleanErrors()
  try {
    state.loading = true

    const data = !state.needToken
      ? await followerApi.requestFollower(props.projectId, state.email)
      : await followerApi.registerFollower(props.projectId, state.email, state.token)

    if (!state.needToken) {
      state.needToken = true
      return
    }

    toast.success(data.message)
    state.isOpen = false
    state.following = true
  } catch (error: unknown | FetchError<LaravelValidationErrors>) {
    const message = error instanceof FetchError
      ? error.response?._data.message
      : "Ocorreu um erro ao tentar prosseguir com a solicitação, tente novamente mais tarde"

    toast.error(message)

    if (error instanceof FetchError && error.status === 422) {
      errors.value = { ...error.response?._data.errors }
    }
  } finally {
    state.loading = false
  }
}
</script>
<template>
  <div>
    <Button :variant="state.following ? 'default' : 'outline'" @click="openDialog">
      {{ state.following ? 'Seguindo' : 'Seguir' }}
      <Check v-if="state.following" />
    </Button>
    <AlertDialog v-model:open="state.isOpen">
      <AlertDialogContent class="w-96">
        <AlertDialogHeader>
          <AlertDialogTitle> Seguir </AlertDialogTitle>
          <AlertDialogDescription>
            Ao seguir este projeto você será um dos primeiros a ficar por dentro de todos os
            lançamentos de novas versões.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div class="w-full flex flex-col gap-4">
          <Field :data-invalid="hasError('email')">
            <FieldLabel>Seu e-mail</FieldLabel>
            <Input v-model="state.email" type="email" placeholder="example@domain.com" />
            <FieldError>{{ getError('email') }}</FieldError>
          </Field>
          <Field v-if="state.needToken" :data-invalid="hasError('token')">
            <FieldLabel>Token de verificação</FieldLabel>
            <InputOTP v-model="state.token" :maxlength="6" :pattern="REGEXP_ONLY_DIGITS_AND_CHARS">
              <InputOTPGroup>
                <InputOTPSlot :index="0" />
                <InputOTPSlot :index="1" />
                <InputOTPSlot :index="2" />
                <InputOTPSlot :index="3" />
                <InputOTPSlot :index="4" />
                <InputOTPSlot :index="5" />
              </InputOTPGroup>
            </InputOTP>
            <FieldError>{{ getError('token') }}</FieldError>
          </Field>
        </div>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancelar</AlertDialogCancel>
          <Button :disabled="state.loading || !state.email.length" @click="handleSubmit">
            <Spinner class="animate-spin" v-if="state.loading" />
            Registrar-se
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  </div>
</template>
