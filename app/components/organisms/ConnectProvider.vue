<script setup lang="ts">
import type { Provider } from '~/types/provider';

import GithubImage from '@/assets/images/github.svg'
import GitlabImage from '@/assets/images/gitlab.svg'
import { Check } from 'lucide-vue-next';
import Badge from '../ui/badge/Badge.vue';

const props = defineProps<{
    provider: Exclude<Provider, "manual">
}>()

const gitProvider = useGitProvider(props.provider)
const api = useApi()

const logoProvider = computed(() => props.provider === 'gitlab' ? GitlabImage : GithubImage)

async function connectProvider() {
    if (gitProvider.isConnected.value) return

    await api<{ url: string }>(endpoint(endpoints.auth.provider.connect, {
        provider: props.provider
    }))
        .then((data) => {
            if (data?.url) {
                return window.location.href = data.url
            }
        })
}
</script>
<template>
    <div class="w-full flex items-center gap-4 text-sm py-4">
        <img :src="logoProvider" class="size-5" />
        <span class="flex-1">{{ provider }}</span>
        <Button v-if="!gitProvider.isConnected.value" size="sm" variant="outline"
            @click="connectProvider">Conectar</Button>
        <Badge v-else>Conectado</Badge>
    </div>
</template>