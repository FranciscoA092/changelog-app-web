<script setup lang="ts">
import { ref, computed, watch } from 'vue'

interface Props {
    modelValue?: string | File | null
    size?: 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<Props>(), {
    size: 'md'
})

const emit = defineEmits<{
    'update:modelValue': [value: string | File | null]
    error: [message: string]
}>()

const fileInput = ref<HTMLInputElement>()

// URL local para preview de arquivo selecionado
const filePreviewUrl = ref<string>('')

// Computed para determinar a URL do preview
const previewUrl = computed(() => {
    if (!props.modelValue) return ''

    // Se é uma string (URL da API)
    if (typeof props.modelValue === 'string') {
        return props.modelValue
    }

    // Se é um File e já temos o preview local
    if (props.modelValue instanceof File && filePreviewUrl.value) {
        return filePreviewUrl.value
    }

    return ''
})

// Tamanhos do avatar
const avatarSizes = {
    sm: 'size-10',
    md: 'size-16',
    lg: 'size-24'
}

// Watcher para limpar preview quando modelValue for limpo
watch(
    () => props.modelValue,
    (newValue) => {
        if (!newValue) {
            filePreviewUrl.value = ''
        } else if (newValue instanceof File && !filePreviewUrl.value) {
            // Se um arquivo foi definido mas ainda não temos preview, criar
            const reader = new FileReader()
            reader.onload = (e) => {
                filePreviewUrl.value = e.target?.result as string
            }
            reader.readAsDataURL(newValue)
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

    // Validar tamanho (máximo 1MB = 1048576 bytes)
    if (file.size > 1048576) {
        emit('error', 'O arquivo deve ter no máximo 1MB')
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
    <div class="w-full flex items-center gap-4">
        <!-- Avatar com preview -->
        <div :class="[
            'rounded-full bg-slate-100 flex items-center justify-center overflow-hidden cursor-pointer border-2 border-dashed border-slate-300 hover:border-slate-400 transition-colors relative group',
            avatarSizes[size]
        ]" @click="openFileSelector">
            <!-- Imagem do avatar -->
            <img v-if="previewUrl" :src="previewUrl" alt="Avatar do usuário" class="w-full h-full object-cover" />

            <!-- Ícone placeholder quando não há imagem -->
            <svg v-else class="w-1/2 h-1/2 text-slate-400 group-hover:text-slate-500 transition-colors" fill="none"
                stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>

            <!-- Overlay de edição -->
            <div v-if="previewUrl"
                class="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <svg class="w-1/3 h-1/3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
            </div>
        </div>

        <!-- Informações de texto -->
        <div class="flex flex-col flex-1">
            <label class="text-sm font-medium text-slate-700 cursor-pointer" @click="openFileSelector">
                Selecione sua foto de avatar
            </label>
            <small class="text-xs text-slate-500 mt-1">
                Tamanho máximo de 1MB. Formatos: JPG, PNG, GIF
            </small>

            <!-- Botão para limpar quando há imagem selecionada -->
            <button v-if="previewUrl" @click="clearSelection"
                class="text-xs text-red-500 hover:text-red-700 transition-colors mt-1 self-start" type="button">
                Remover foto
            </button>
        </div>

        <!-- Input file invisível -->
        <input ref="fileInput" type="file" accept="image/*" class="hidden" @change="handleFileSelect" />
    </div>
</template>