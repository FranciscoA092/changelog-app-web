<script setup lang="ts">
import { ref, computed, watch } from 'vue'

interface Props {
  modelValue?: string | File | null
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: string | File | null]
  error: [message: string]
}>()

const fileInput = ref<HTMLInputElement>()

// Computed para determinar a URL do preview
const previewUrl = computed(() => {
  if (!props.modelValue) return ''

  // Se é uma string (URL da API)
  if (typeof props.modelValue === 'string') {
    return props.modelValue
  }

  // Se é um File, usar o FileReader para criar preview
  return filePreviewUrl.value
})

// URL local para preview de arquivo selecionado
const filePreviewUrl = ref<string>('')

// Watcher para limpar preview quando modelValue for limpo
watch(
  () => props.modelValue,
  (newValue) => {
    if (!newValue) {
      filePreviewUrl.value = ''
    }
  },
)

const handleFileSelect = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]

  if (!file) return

  // Validar tipo de arquivo (apenas imagens)
  if (!file.type.startsWith('image/')) {
    emit('error', 'Por favor, selecione apenas arquivos de imagem')
    return
  }

  // Validar tamanho (máximo 500kb = 512000 bytes)
  if (file.size > 512000) {
    emit('error', 'O arquivo deve ter no máximo 500kb')
    return
  }

  // Criar URL para preview da imagem
  const reader = new FileReader()
  reader.onload = (e) => {
    filePreviewUrl.value = e.target?.result as string
  }
  reader.readAsDataURL(file)

  // Emitir o arquivo via v-model
  emit('update:modelValue', file)
}

const openFileSelector = () => {
  fileInput.value?.click()
}

// Função para limpar seleção (pode ser chamada externamente)
const clearSelection = () => {
  emit('update:modelValue', null)
  filePreviewUrl.value = ''
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

// Expor função para uso externo
defineExpose({
  clearSelection,
})
</script>
<template>
  <div class="w-full flex items-center gap-4 cursor-pointer" @click="openFileSelector">
    <div id="preview" class="size-12 rounded-full bg-slate-100 flex items-center justify-center overflow-hidden">
      <img v-if="previewUrl" :src="previewUrl" alt="Preview da imagem" class="w-full h-full object-cover" />
      <svg v-else class="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    </div>
    <div class="flex flex-col">
      <span class="text-sm break-all">Selecione uma logo para seu projeto</span>
      <small class="text-xs text-slate-500">Tamanho máximo de 500kb</small>
    </div>

    <!-- Input file invisível -->
    <input ref="fileInput" type="file" accept="image/*" class="hidden" @change="handleFileSelect" />
  </div>
</template>
