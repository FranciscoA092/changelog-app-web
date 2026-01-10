<script setup lang="ts">
import { toast } from 'vue-sonner'
import apiAuth from '~/api/apiAuth'
import type { LaravelValidationErrors, PayloadResetPassword } from '~/types/api'
import { FetchError } from 'ofetch'

definePageMeta({
    layout: "auth"
})

useHead({
    title: "Redefinir senha"
})

const route = useRoute()

if (!route.query.token || !route.query.email) {
    throw createError({
        statusCode: 404,
        statusMessage: 'Página não encontrada',
    })
}

const token = route.query.token
const email = route.query.email

const { errors, hasError, getError, cleanErrors } = useValidationErrors()

const authApi = apiAuth()

const state = reactive({
    loading: false,
    form: {
        password: '',
        password_confirmation: '',
        email,
        token
    } as PayloadResetPassword
})

const levelSecurityPassword = computed(() => {
    if (state.form.password == '') {
        return 0
    }

    const value = state.form.password

    let level = 0

    if (/[a-z]/.test(value)) level++           // minúsculas
    if (/[A-Z]/.test(value)) level++           // maiúsculas
    if (/[0-9]/.test(value)) level++           // números
    if (/[^a-zA-Z0-9]/.test(value)) level++    // símbolos
    if (!/\s/.test(value)) level++             // sem espaços

    // Fraca
    if (value.length < 8 || level <= 2) {
        return 1
    }

    // Forte (OWASP recomenda 12+)
    if (value.length >= 12 && level >= 4) {
        return 3
    }

    return 2
})

async function handleSubmit() {
    state.loading = true
    cleanErrors()
    await authApi.resetPassword(state.form)
        .then((data) => {
            toast.success(data.message)
            setTimeout(() => navigateTo({ name: "auth-Login" }, { replace: true }), 2000)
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
                <h1 class="text-2xl font-bold">Redefinir senha</h1>
                <p class="text-muted-foreground text-sm text-balance">
                    Crie uma nova senha e mantenha seu acesso à plataforma.
                </p>
            </div>
            <Field :data-invalid="hasError('password')">
                <FieldLabel for="password"> Nova senha</FieldLabel>
                <Input v-model="state.form.password" id="password" type="password" placeholder="*******" required />
                <div class="w-full grid grid-cols-3 gap-2">
                    <div class="w-full h-1 rounded" :class="levelSecurityPassword >= 1 ? 'bg-red-500' : 'bg-slate-100'">
                    </div>
                    <div class="w-full h-1 rounded"
                        :class="levelSecurityPassword >= 2 ? 'bg-yellow-500' : 'bg-slate-100'">
                    </div>
                    <div class="w-full h-1 rounded"
                        :class="levelSecurityPassword >= 3 ? 'bg-emerald-500' : 'bg-slate-100'">
                    </div>
                </div>
                <FieldError v-show="hasError('password')">{{ getError('password') }}</FieldError>
            </Field>
            <Field>
                <FieldLabel> Confirmar senha</FieldLabel>
                <Input v-model="state.form.password_confirmation" type="password" placeholder="Confirmar senha"
                    required />
            </Field>
            <Field>
                <Button type="submit" :disabled="state.loading">
                    <Spinner class="animate-spin" v-if="state.loading" />
                    Redefinir senha
                </Button>
            </Field>
            <Field>
                <FieldDescription class="text-center">
                    <RouterLink :to="{ name: 'auth-Login' }">Ir para login</RouterLink>
                </FieldDescription>
            </Field>
        </FieldGroup>
    </form>
</template>