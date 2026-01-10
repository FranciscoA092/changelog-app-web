<script setup lang="ts">
import { toast } from 'vue-sonner'
import apiAuth from '~/api/apiAuth'
import { FetchError } from 'ofetch'
import type { LaravelValidationErrors } from '~/types/api'

definePageMeta({
    layout: "auth"
})

const { errors, hasError, getError, cleanErrors } = useValidationErrors()

const authApi = apiAuth()

const state = reactive({
    loading: false,
    form: {
        email: ''
    }
})

const isDisabled = computed(() => state.loading || !state.form.email)

async function handleSubmit() {
    state.loading = true
    cleanErrors()
    await authApi.requestForgotPassword(state.form.email)
        .then((data) => {
            toast.success(data.message)
            state.form.email = ''
        })
        .catch((error: unknown | FetchError<LaravelValidationErrors>) => {
            if (error instanceof FetchError) {
                errors.value = { ...error.response?._data.errors }
            }

            const message = error instanceof FetchError
                ? error.response?._data.message
                : "E-mail inválido"

            toast.error(message)
        })
        .finally(() => state.loading = false)
}
</script>
<template>
    <form class="flex flex-col" @submit.prevent="handleSubmit">
        <FieldGroup>
            <div class="flex flex-col items-center gap-1 text-center">
                <h1 class="text-2xl font-bold">Esqueceu sua senha</h1>
                <p class="text-muted-foreground text-sm text-balance">
                    Insira seu e-mail abaixo para solicitar a redefinição da sua senha.
                </p>
            </div>
            <Field :data-invalid="hasError('email')">
                <FieldLabel for="email"> Email </FieldLabel>
                <Input v-model="state.form.email" id="email" type="email" placeholder="m@example.com" required />
                <FieldError>{{ getError('email') }}</FieldError>
            </Field>
            <Field>
                <Button type="submit" :disabled="isDisabled">
                    <Spinner class="animate-spin" v-if="state.loading" />
                    Redefinir senha
                </Button>
            </Field>
            <Field>
                <FieldDescription class="text-center">
                    Lembrou da senha?
                    <RouterLink :to="{ name: 'auth-Login' }">Voltar para login</RouterLink>
                </FieldDescription>
            </Field>
        </FieldGroup>
    </form>
</template>