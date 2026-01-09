<script setup lang="ts">
import apiChangelog from '@/api/apiChangelog'
import { Button } from '@/components/ui/button'
import { MarkdownEditor, MarkdownViewer } from '@/components/ui/markedown'
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable'
import Separator from '@/components/ui/separator/Separator.vue'
import { Spinner } from '@/components/ui/spinner'
//import { useConfirmDialog } from '@/composables/useConfirmDialog'
import type { LaravelValidationErrors, PayloadStoreChangelogEntrie, ResponseDefault } from '@/types/api'
import type { Changelog } from '@/types/changelog'
import type { Project } from '@/types/project'
import { BrushCleaning, Save, Trash2 } from 'lucide-vue-next'
import { computed, reactive, watch } from 'vue'
import { toast } from 'vue-sonner'
import { FetchError } from 'ofetch'
import { useConfirmDialog } from '~/composables/useConfirmDialog'

type ModeEditor = 'create' | 'edit'

const props = defineProps<{
  project: Project
  data: Changelog | null
}>()

const emit = defineEmits<{
  (e: 'saved', value: Changelog): void
  (e: 'deleted', value: string): void
}>()

const changelogApi = apiChangelog()

const authStore = useAuthStore()

const { confirm } = useConfirmDialog()
const { errors, hasError, getError, cleanErrors } = useValidationErrors()

const state = reactive({
  id: props.data?.id ?? (null as string | null),
  loading: false as boolean,
})

const form = reactive<PayloadStoreChangelogEntrie>({
  title: '',
  description: '',
  release_at: '',
})

const mode = computed<ModeEditor>(() => (state.id !== null ? 'edit' : 'create'))

function cleanDescription() {
  form.description = ''
}

function resetForm() {
  state.id = null
  form.description = ''
  form.title = ''
  form.release_at = ''
}

async function handleSubmit() {
  state.loading = true
  cleanErrors()
  try {
    form.release_at = state.id ? form.release_at : new Date().toISOString().slice(0, 10)

    const response = state.id
      ? await changelogApi.updateChangelog(props.project.id, state.id, { ...form })
      : await changelogApi.storeChangelog(props.project.id as string, { ...form })

    if (state.id) {
      authStore.incrementUsageLimitChangelogs()
    }

    toast.success('Changelog salvo com sucesso')
    emit('saved', response)
  } catch (error: unknown | FetchError<LaravelValidationErrors>) {
    const errorMessage = error instanceof FetchError
      ? error.response?._data.message || ''
      : 'Não possivel salvar seu changelog no momento, tente novamente mais tarde.'
    toast.error(errorMessage)

    if (error instanceof FetchError && error.status === 422) errors.value = { ...error.response?._data.errors }
  } finally {
    state.loading = false
  }
}

async function handleDelete() {
  try {
    await confirm({
      title: 'Confirmar',
      description: 'Deseja mesmo excluir este changelog? está ação não poderá ser desfeita.',
      confirmText: 'Sim, excluir',
      action: async () => {
        await changelogApi.destroyChangelog(props.project.id as string, state.id as string).then(() => {
          emit('deleted', state.id as string)
          toast.success('Changelog excluido com sucesso')
          authStore.decrementUsageLimitChangelogs()
          resetForm()
        })
      },
    })
  } catch (error: unknown | FetchError<ResponseDefault>) {
    const errorMessage = error instanceof FetchError
      ? error.response?._data.message || ''
      : 'Não possivel excluir seu changelog no momento, tente novamente mais tarde.'
    toast.error(errorMessage)
  }
}

watch(
  () => props.data,
  (value: Changelog | null) => {
    state.id = value?.id ?? null
    form.title = value?.title ?? ''
    form.description = value?.description ?? ''
    form.release_at = value?.release_at ?? ''
  },
)
</script>
<template>
  <ResizablePanelGroup direction="vertical">
    <ResizablePanel :default-size="50">
      <div class="h-full overflow-auto px-8 pb-4">
        <MarkdownViewer :content="form.description" />
      </div>
    </ResizablePanel>
    <ResizableHandle />
    <ResizablePanel>
      <div class="w-full h-full flex flex-col">
        <MarkdownEditor v-model="form.description" placeholder="Coloque seu conteúdo aqui ..."
          :error="getError('description') || getError('title')" />
        <div class="w-full flex items-center gap-4 border-t p-4">
          <input v-model="form.title" class="w-full h-10 border-0 px-4 outline-none" placeholder="Titulo da release" />
          <Separator orientation="vertical" />

          <Button size="icon" variant="ghost" :disabled="!form.description.length" @click="cleanDescription">
            <BrushCleaning />
          </Button>
          <Button size="icon" variant="ghost" v-if="mode === 'edit'" @click="handleDelete">
            <Trash2 />
          </Button>
          <Button size="icon" variant="ghost" :disabled="state.loading" @click="handleSubmit">
            <Spinner class="animate-spin" v-if="state.loading" />
            <Save v-else />
          </Button>
        </div>
      </div>
    </ResizablePanel>
  </ResizablePanelGroup>
</template>
