<script setup lang="ts">
import { ArrowLeft, ArrowUpRightIcon, FingerprintPattern } from 'lucide-vue-next';
import { toast } from 'vue-sonner';
import apiUser from '~/api/apiUser';
import type { LaravelValidationErrors, PayloadUserChangePassword } from '~/types/api';
import { FetchError } from 'ofetch'
import HeaderSection from '~/components/sections/HeaderSection.vue';

definePageMeta({
    middleware: "auth"
})

const api = apiUser()

const { errors, hasError, getError, cleanErrors } = useValidationErrors()

const loading = ref(false)
const form = reactive<PayloadUserChangePassword>({
    current_password: '',
    password: '',
    password_confirmation: ''
})

const levelSecurityPassword = computed(() => {
    if (form.password == '') {
        return 0
    }

    const value = form.password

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

const disabledSubmit = computed(() => loading.value || levelSecurityPassword.value < 2)

function goToHome() {
    navigateTo({ name: "Home" })
}

function cleanForm() {
    form.current_password = ''
    form.password = ''
    form.password_confirmation = ''
}

async function handleSubmit() {
    loading.value = true
    cleanErrors()
    await api.changePassword(form)
        .then((data) => {
            toast.success(data.message)
            cleanForm()
        })
        .catch((error: unknown | FetchError<LaravelValidationErrors>) => {
            const message = error instanceof FetchError
                ? error.response?._data.message
                : "Erro ao atualizar sua senha"

            toast.error(message)

            if (error instanceof FetchError && error.status === 422) {
                errors.value = { ...error.response?._data.errors }
            }
        })
        .finally(() => loading.value = false)
}
</script>
<template>
    <NuxtLayout name="user">
        <template #header>
            <HeaderSection>
                <div class="flex gap-8 items-center">
                    <RouterLink :to="{ name: 'Home' }">
                        <ArrowLeft />
                    </RouterLink>
                    <div class="flex flex-col">
                        <span>Voltar</span>
                    </div>
                </div>
            </HeaderSection>
        </template>

        <div class="w-full flex items-center">
            <Empty>
                <EmptyHeader>
                    <EmptyMedia variant="icon">
                        <FingerprintPattern class="text-red-500" />
                    </EmptyMedia>
                    <EmptyTitle>Alterar senha de acesso</EmptyTitle>
                    <EmptyDescription>
                        Defina uma nova senha e mantenha seu acesso seguro.
                    </EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                    <div class="space-y-2 w-64">
                        <Field :data-invalid="hasError('current_password')">
                            <FieldLabel>Sua senha atual</FieldLabel>
                            <Input v-model="form.current_password" type="password" placeholder="senha" />
                            <FieldError>{{ getError('current_password') }}</FieldError>
                        </Field>
                        <Field :data-invalid="hasError('password')">
                            <FieldLabel>Nova senha</FieldLabel>
                            <Input v-model="form.password" type="password" placeholder="* * * * *" />
                            <div class="w-full grid grid-cols-3 gap-2">
                                <div class="w-full h-1 rounded"
                                    :class="levelSecurityPassword >= 1 ? 'bg-red-500' : 'bg-slate-100'">
                                </div>
                                <div class="w-full h-1 rounded"
                                    :class="levelSecurityPassword >= 2 ? 'bg-yellow-500' : 'bg-slate-100'">
                                </div>
                                <div class="w-full h-1 rounded"
                                    :class="levelSecurityPassword >= 3 ? 'bg-emerald-500' : 'bg-slate-100'">
                                </div>
                            </div>
                            <FieldError>{{ getError('password') }}</FieldError>
                        </Field>
                        <Field>
                            <FieldLabel>Confirmar senha</FieldLabel>
                            <Input v-model="form.password_confirmation" type="password" placeholder="confirmar senha" />

                        </Field>
                        <Button class="w-full mt-2" :disabled="disabledSubmit" @click="handleSubmit">
                            <Spinner v-if="loading" /> Salvar
                        </Button>
                    </div>
                </EmptyContent>
                <Button variant="link" class="text-muted-foreground" size="sm" @click="goToHome">
                    Ir para início
                    <ArrowUpRightIcon />
                </Button>
            </Empty>
        </div>
    </NuxtLayout>
</template>