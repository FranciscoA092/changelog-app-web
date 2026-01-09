<script setup lang="ts">
import { Button } from '@/components/ui/button'
import Checkbox from '@/components/ui/checkbox/Checkbox.vue'
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input, InputLogoProject } from '@/components/ui/input'
import Label from '@/components/ui/label/Label.vue'
import { BoxRadio } from '@/components/ui/radio'
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetFooter,
    SheetHeader,
    SheetTitle,
} from '@/components/ui/sheet'
import { Skeleton } from '@/components/ui/skeleton'
import { Spinner } from '@/components/ui/spinner'
import { Textarea } from '@/components/ui/textarea'
import { useProjectStore } from '@/stores/project'
import type { LaravelValidationErrors } from '@/types/api'
import type { FormMode } from '@/types/form'
import type { Project, ProjectForm } from '@/types/project'
import type { Provider, ProviderRepository } from '@/types/provider'
import { ExternalLink, Github, Gitlab, Keyboard, X } from 'lucide-vue-next'
import { computed, reactive, watch } from 'vue'
import { toast } from 'vue-sonner'
import apiProject from '~/api/apiProject'
import apiProvider from '~/api/apiProvider'
import { FetchError } from 'ofetch'

const show = defineModel<boolean>({ required: true })

const props = defineProps<{
    data?: Project
}>()

const emit = defineEmits<{
    (e: 'saved'): void
}>()

const providerApi = apiProvider()
const projectApi = apiProject()
const projectStore = useProjectStore()
const authStore = useAuthStore()

const {
    errors,
    hasError,
    getError,
    cleanErrors
} = useValidationErrors()

const state = reactive({
    loading: {
        submit: false,
        repositories: false,
    },
    repositories: [] as Array<ProviderRepository>,
})

const form = reactive<ProjectForm>({
    name: props.data?.name ?? '',
    description: props.data?.description ?? '',
    logo: '',
    provider: props.data?.provider ?? 'manual',
    enable_follower: true,
})

const getProviderRepositoriesPublic = computed(
    () =>
        state.repositories
            .filter((repository) => !repository.private)
            .sort((a, b) => a.name.localeCompare(b.name)) ?? [],
)

const getProviderRepositoriesPrivate = computed(
    () =>
        state.repositories
            .filter((repository) => repository.private)
            .sort((a, b) => a.name.localeCompare(b.name)) ?? [],
)

const providersEnable = computed(() => ({
    gitlab: !!authStore.getProvider("gitlab")?.id,
    github: !!authStore.getProvider("github")?.id
}))

const styleOptionsProvider = computed(() => {
    let cols = 1

    if (providersEnable.value.github) cols++
    if (providersEnable.value.gitlab) cols++

    return `grid-cols-${cols}`
})

const repositorySelected = computed(() => state.repositories.find((i) => i.id === form.provider_id))

const mode = computed<FormMode>(() => (props.data?.id ? 'update' : 'create'))

function handleErrorLogo(data: string) {
    toast.info(data)
}

function resetForm() {
    cleanErrors()
    form.name = ''
    form.description = ''
    form.logo = ''
    form.provider = 'manual'
    form.enable_follower = true
}

async function selectedProvider(value: Provider) {
    await loadRepositoriesProvider(value)
}

async function loadRepositoriesProvider(provider: Provider) {
    state.loading.repositories = true
    await providerApi.getListRepositories(provider)
        .then((data) => (state.repositories = [...data.data]))
        .finally(() => (state.loading.repositories = false))
}

async function handleSubmit() {
    state.loading.submit = true
    cleanErrors()

    if (form.provider !== 'manual' && mode.value === 'create') {
        form.name = repositorySelected.value?.full_name as string
        form.description = repositorySelected.value?.description ?? ''
        form.provider_repository = repositorySelected.value?.full_name as string
        form.provider_id = form.provider_id?.toString()
    }

    try {
        const response =
            mode.value === 'create'
                ? await projectApi.storeProject({ ...form })
                : await projectApi.updateProject(props.data?.id as string, { ...form })

        if (mode.value === 'create') {
            projectStore.projects.push({ ...response })
            authStore.incrementUsageLimitProject()
        } else {
            projectStore.update(props.data?.id as string, response)
        }

        toast.success(`Projeto ${mode.value === 'create' ? 'salvo' : 'atualizado'} com sucesso`)
        emit('saved')
    } catch (error: unknown | FetchError<LaravelValidationErrors>) {
        if (error instanceof FetchError && error.status === 422) {
            errors.value = { ...error.response?._data.errors }
        } else if (error instanceof FetchError) {
            toast.error(
                error.response?._data.message ||
                'Não foi possivel salvar seu projeto, tente novamente mais tarde.',
            )
        } else {
            toast.error('Não foi possivel salvar seu projeto, tente novamente mais tarde.')
        }
    } finally {
        state.loading.submit = false
    }
}

watch(
    () => props.data,
    (value: Project | undefined) => {
        if (value?.id) {
            form.name = value.name
            form.description = value.description as string
            form.provider = value.provider
            form.logo = value.logo as string
            form.enable_follower = value.enable_follower
        }
    },
)

watch(
    () => show.value,
    (value: boolean) => {
        if (!value) {
            resetForm()
        }
    }
)
</script>
<template>
    <Sheet v-model:open="show">
        <SheetContent :hidden-close="true" class="w-full">
            <SheetHeader class="h-20 px-8 flex-row items-center">
                <SheetTitle class="flex-1">Cadastro de projeto</SheetTitle>
                <SheetClose>
                    <Button variant="ghost">
                        <X />
                    </Button>
                </SheetClose>
            </SheetHeader>
            <div class="w-full flex flex-col space-y-4 px-8 overflow-auto">

                <div class="w-full grid gap-2" :class="styleOptionsProvider">
                    <BoxRadio v-model="form.provider" name="manual" title="Manual" :icon="Keyboard"
                        :disabled="mode === 'update'" />
                    <BoxRadio v-if="providersEnable.github" v-model="form.provider" name="github" title="Github"
                        :icon="Github" :disabled="mode === 'update'" @change="selectedProvider" />
                    <BoxRadio v-if="providersEnable.gitlab" v-model="form.provider" name="gitlab" title="Gitlab"
                        :icon="Gitlab" :disabled="mode === 'update'" @change="selectedProvider" />
                </div>
                <FieldGroup v-if="form.provider === 'manual' || mode === 'update'">
                    <InputLogoProject v-model="form.logo" @error="handleErrorLogo" />
                    <Field :data-invalid="hasError('name')">
                        <FieldLabel>Nome do projeto</FieldLabel>
                        <Input v-model="form.name" id="project_name" placeholder="repository cookie" />
                        <FieldError>{{ getError('name') }}</FieldError>
                    </Field>
                    <Field :data-invalid="hasError('description')">
                        <FieldLabel>Descrição</FieldLabel>
                        <Textarea v-model="form.description" />
                        <FieldDescription>Adicione uma breve descrição ou resumo deste projeto.</FieldDescription>
                        <FieldError>{{ getError('description') }}</FieldError>
                    </Field>
                    <Field>
                        <Label
                            class="hover:bg-accent/50 flex items-start gap-3 rounded-lg border p-3 has-[[aria-checked=true]]:border-blue-600 has-[[aria-checked=true]]:bg-blue-50 dark:has-[[aria-checked=true]]:border-blue-900 dark:has-[[aria-checked=true]]:bg-blue-950">
                            <Checkbox v-model="form.enable_follower" id="toggle-2" :default-value="true"
                                class="data-[state=checked]:border-blue-600 data-[state=checked]:bg-blue-600 data-[state=checked]:text-white dark:data-[state=checked]:border-blue-700 dark:data-[state=checked]:bg-blue-700" />
                            <div class="grid gap-1.5 font-normal">
                                <p class="text-sm leading-none font-medium">Habilitar seguidores</p>
                                <p class="text-muted-foreground text-sm">
                                    Está função deixa disponivel em sua tela pública de changelog a opção para que
                                    usuários possam começar a seguir este projeto e receber alertas de novas releases
                                    de forma automática.
                                </p>
                            </div>
                        </Label>
                    </Field>
                </FieldGroup>
                <FieldGroup v-else-if="form.provider === 'github' || form.provider === 'gitlab'">
                    <Field>
                        <FieldLabel>Repositório</FieldLabel>
                        <Skeleton class="w-full h-9" v-if="state.loading.repositories" />
                        <Select v-model="form.provider_id" v-else>
                            <SelectTrigger>
                                <SelectValue placeholder="Selecione o repositorio" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup v-show="getProviderRepositoriesPrivate.length > 0">
                                    <SelectLabel>Privado</SelectLabel>
                                    <SelectItem v-for="repository in getProviderRepositoriesPrivate"
                                        :key="repository.id" :value="repository.id">{{ repository.full_name }}
                                    </SelectItem>
                                </SelectGroup>
                                <SelectGroup v-show="getProviderRepositoriesPublic.length > 0">
                                    <SelectLabel>Público</SelectLabel>
                                    <SelectItem v-for="repository in getProviderRepositoriesPublic" :key="repository.id"
                                        :value="repository.id">{{ repository.name }}</SelectItem>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                        <FieldDescription v-if="repositorySelected">
                            <a :href="repositorySelected.html_url"
                                class="underline text-primary flex items-center gap-2" target="_blank">
                                {{ repositorySelected.full_name }}
                                <ExternalLink class="size-4" />
                            </a>
                            <br />
                            {{ repositorySelected.description }}
                        </FieldDescription>
                    </Field>
                </FieldGroup>
            </div>
            <SheetFooter class="p-8">
                <Button type="button" :disabled="state.loading.submit" @click="handleSubmit">
                    <Spinner v-if="state.loading.submit" />
                    Salvar
                </Button>
            </SheetFooter>
        </SheetContent>
    </Sheet>
</template>
