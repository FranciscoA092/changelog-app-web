<script setup lang="ts">
import { reactive, ref, type HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
    Field,
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldLabel,
    FieldSeparator,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import type { LaravelValidationErrors } from '@/types/api'
import type { AuthSignup } from '@/types/auth'
import type { Spinner } from '@/components/ui/spinner'
import { toast } from 'vue-sonner'
import { useAuthStore } from '@/stores/auth'
import OptionsProvider from './OptionsProvider.vue'
import apiAuth from '~/api/apiAuth'
import type { FetchError } from 'ofetch'

const props = defineProps<{
    class?: HTMLAttributes['class']
}>()

const authApi = apiAuth()
const authStore = useAuthStore()

const { errors, hasError, getError, cleanErrors } = useValidationErrors()

const state = reactive({
    loading: false as boolean,
    errors: {} as LaravelValidationErrors['errors'],
})

const form = ref<AuthSignup>({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
})

async function handleSubmit() {
    state.loading = true
    cleanErrors()
    await authApi.signup({ ...form.value })
        .then(({ data }) => {
            authStore.setAuthSession({
                user: data.user
            })

            navigateTo({ name: "Home" })
        })
        .catch((error: FetchError<LaravelValidationErrors>) => {
            if (error.status === 422) {
                errors.value = { ...error.response?._data?.errors }
                return
            }
            toast.info(error.response?._data?.message || 'E-mail ou Senha inválido(s)')
        })
        .finally(() => state.loading = false)
}
</script>

<template>
    <form :class="cn('flex flex-col', props.class)" @submit.prevent="handleSubmit">
        <FieldGroup>
            <div class="flex flex-col items-center gap-1 text-center">
                <h1 class="text-2xl font-bold">Crie sua conta</h1>
                <p class="text-muted-foreground text-sm text-balance">
                    Preencha o formulário abaixo para criar sua conta
                </p>
            </div>
            <Field :data-invalid="hasError('name')">
                <FieldLabel for="name"> Nome completo </FieldLabel>
                <Input v-model="form.name" id="name" type="text" placeholder="John Doe" required />
                <FieldError>{{ getError('name') }}</FieldError>
            </Field>
            <Field :data-invalid="hasError('email')">
                <FieldLabel for="email"> E-mail </FieldLabel>
                <Input v-model="form.email" id="email" type="email" placeholder="m@example.com" required />
                <FieldDescription>
                    Usaremos este endereço de e-mail para entrar em contato com você. Não compartilharemos seu e-mail
                    com mais ninguém.
                </FieldDescription>
                <FieldError>{{ getError('email') }}</FieldError>
            </Field>
            <Field :data-invalid="hasError('password')">
                <FieldLabel for="password"> Senha </FieldLabel>
                <Input v-model="form.password" id="password" type="password" required />
                <FieldDescription> Deve ter no mínimo 8 caracteres. </FieldDescription>
                <FieldError>{{ getError('password') }}</FieldError>
            </Field>
            <Field>
                <FieldLabel for="confirm-password"> Confirme sua senha </FieldLabel>
                <Input v-model="form.password_confirmation" id="confirm-password" type="password" required />
                <FieldDescription>Por favor, confirme sua senha.</FieldDescription>
            </Field>
            <Field>
                <Button type="submit" :disabled="state.loading">
                    <Spinner v-if="state.loading" class="animate-spin" />
                    Criar conta
                </Button>
            </Field>
            <FieldSeparator>Ou continue com</FieldSeparator>
            <Field>
                <OptionsProvider />
                <FieldDescription class="px-6 text-center">
                    Já tem uma conta? <RouterLink :to="{ name: 'auth-Login' }">Entrar</RouterLink>
                </FieldDescription>
            </Field>
        </FieldGroup>
    </form>
</template>
