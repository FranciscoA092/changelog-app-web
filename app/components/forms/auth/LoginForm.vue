<script setup lang="ts">
import { reactive, type HTMLAttributes } from 'vue'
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
import { Spinner } from '@/components/ui/spinner'
import type { LaravelValidationErrors } from '@/types/api'
import { toast } from 'vue-sonner'
import OptionsProvider from './OptionsProvider.vue'
import type { AuthLogin } from '@/types/auth'
import apiAuth from '~/api/apiAuth'
import type { FetchError } from 'ofetch'

const props = defineProps<{
    class?: HTMLAttributes['class']
}>()

const authApi = apiAuth()
const authStore = useAuthStore()

const { errors, hasError, cleanErrors, getError } = useValidationErrors()

const state = reactive({
    loading: false as boolean,
    //errors: {} as Record<string, string[]>,
})

const form = reactive<AuthLogin>({
    login: '',
    password: '',
})

async function handleSubmit() {
    state.loading = true
    cleanErrors()
    await authApi.login(form)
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
    <form :class="cn('flex flex-col gap-6', props.class)" @submit.prevent="handleSubmit">
        <FieldGroup>
            <div class="flex flex-col items-center gap-1 text-center">
                <h1 class="text-2xl font-bold">Faça login na sua conta</h1>
                <p class="text-muted-foreground text-sm text-balance">
                    Insira seu e-mail abaixo para acessar sua conta.
                </p>
            </div>
            <Field :data-invalid="hasError('login')">
                <FieldLabel for="email"> Email </FieldLabel>
                <Input v-model="form.login" id="email" type="email" placeholder="m@example.com" required />
                <FieldError>{{ getError('login') }}</FieldError>
            </Field>
            <Field :data-invalid="hasError('password')">
                <div class="flex items-center">
                    <FieldLabel for="password"> Senha </FieldLabel>
                    <RouterLink class="ml-auto text-sm underline-offset-4 hover:underline"
                        :to="{ name: 'auth-forgot-password' }">
                        Esqueceu sua senha?
                    </RouterLink>
                </div>
                <Input v-model="form.password" id="password" type="password" placeholder="digite sua senha" required />
                <FieldError>{{ getError('password') }}</FieldError>
            </Field>
            <Field>
                <Button type="submit" :disabled="state.loading">
                    <Spinner class="animate-spin" v-if="state.loading" />
                    Entrar
                </Button>
            </Field>
            <FieldSeparator>Ou continue com</FieldSeparator>
            <Field>
                <OptionsProvider />
                <FieldDescription class="text-center">
                    Não tem uma conta?
                    <RouterLink :to="{ name: 'auth-Signup' }">Inscrever-se</RouterLink>
                </FieldDescription>
            </Field>
        </FieldGroup>
    </form>
</template>
