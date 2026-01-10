<script setup lang="ts">
import { toast } from 'vue-sonner'
import apiUser from '~/api/apiUser'
import { InputAvatar } from '~/components/ui/input'
import type { LaravelValidationErrors, PayloadUserUpdate } from '~/types/api'
import { FetchError } from 'ofetch'
import { ArrowLeft, ArrowUpRightIcon } from 'lucide-vue-next'
import HeaderSection from '~/components/sections/HeaderSection.vue'

definePageMeta({
    middleware: "auth"
})

useHead({
    title: "Minha conta"
})

const userApi = apiUser()
const authStore = useAuthStore()

const { errors, hasError, getError, cleanErrors } = useValidationErrors()

const state = reactive({
    loading: false
})

const form = reactive<PayloadUserUpdate>({
    name: authStore.user?.name as string,
    avatar: authStore.user?.avatar ?? undefined
})

function handleEventErroAvatar(message: string) {
    toast.info(message)
}

async function handleSubmit() {
    state.loading = true
    cleanErrors()
    await userApi.update(form)
        .then((data) => {
            toast.success(data.message)
            authStore.updateUser(data.data)
        })
        .catch((error: unknown | FetchError<LaravelValidationErrors>) => {
            const message = error instanceof FetchError
                ? error.response?._data.message
                : "Erro ao atualizar suas Informações"
            toast.error(message)

            if (error instanceof FetchError && error.status === 422) {
                errors.value = { ...error.response?._data.errors }
            }
        })
        .finally(() => state.loading = false)
}

function goToHome() {
    navigateTo({ name: "Home" })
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
        <div class="w-full flex items-center justify-center px-8">
            <form class="w-full sm:w-80 flex flex-col gap-4" @submit.prevent="handleSubmit">
                <InputAvatar v-model="form.avatar" @error="handleEventErroAvatar" />
                <Field :data-invalid="hasError('name')">
                    <FieldLabel>Nome</FieldLabel>
                    <Input v-model="form.name" placeholder="Nome" />
                    <FieldError>{{ getError('name') }}</FieldError>
                </Field>
                <Field>
                    <FieldLabel>E-mail</FieldLabel>
                    <Input :model-value="authStore.user?.email" type="email" disabled />
                </Field>
                <Button type="submit" :disabled="state.loading">
                    <Spinner v-if="state.loading" /> Salvar
                </Button>
                <Button type="button" variant="link" class="text-muted-foreground" size="sm" @click="goToHome">
                    Ir para início
                    <ArrowUpRightIcon />
                </Button>
            </form>
        </div>
    </NuxtLayout>
</template>