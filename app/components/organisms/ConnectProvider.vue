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
const nameProvider = computed(() => {
    return {
        github: "Github",
        gitlab: "Gitlab"
    }[props.provider]
})

const styleIcon = computed(() => ({
    '': gitProvider.isConnected.value,
    'grayscale-100': !gitProvider.isConnected.value
}))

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
    <div class="w-full flex items-start gap-4 text-sm py-4" :class="[styleIcon]">
        <img :src="logoProvider" class="size-5" />
        <div class="flex-1 flex flex-col">
            <span>{{ nameProvider }}</span>
            <small class="text-primary italic" v-if="gitProvider.isConnected.value">Conectado com {{
                gitProvider.nickname
                }}</small>
        </div>
        <Button v-if="!gitProvider.isConnected.value" size="sm" variant="outline"
            @click="connectProvider">Conectar</Button>
        <!-- <Badge v-else>Conectado</Badge> -->
    </div>
</template>