<script setup lang="ts">
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '~/components/ui/empty';
import type { Provider, ProviderIntent } from '~/types/provider';

import GithubImage from '@/assets/images/github.svg'
import GitlabImage from '@/assets/images/gitlab.svg'

import { Spinner } from '~/components/ui/spinner';
import { TriangleAlert } from 'lucide-vue-next';

const route = useRoute()

const provider = route.params.provider as Provider
const intent = route.params.intent as ProviderIntent
const tokenReceipt = route.query?.token
const error = route.query?.error

const authStore = useAuthStore()

if (tokenReceipt) authStore.setAuthToken(tokenReceipt as string)

const logoProvider = computed(() => provider === 'gitlab' ? GitlabImage : GithubImage)

onMounted(async () => {
    if (error) return

    try {

        const user = await authStore.getUser()

        authStore.setAuthSession({
            token: tokenReceipt as string,
            user
        })

        return navigateTo({ name: 'Home' }, { replace: true })

    } catch (error) {
        authStore.logout()
        return navigateTo({ name: 'auth-Login' }, { replace: true })
    }
})
</script>
<template>
    <Empty>
        <EmptyHeader>
            <EmptyMedia :variant="!error ? 'default' : 'icon'">
                <img :src="logoProvider" class="w-20" v-if="!error" />
                <TriangleAlert v-else />
            </EmptyMedia>
            <EmptyTitle>{{ provider }}</EmptyTitle>
            <EmptyDescription>
                {{ error || "Estamos conectando sua conta" }}
            </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
            <Spinner v-if="!error" />
        </EmptyContent>
    </Empty>
</template>