<script setup lang="ts">
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '~/components/ui/empty';
import type { Provider } from '~/types/provider';

import GithubImage from '@/assets/images/github.svg'
import { Spinner } from '~/components/ui/spinner';

const route = useRoute()

const provider = route.params.provider as Provider
const tokenReceipt = route.query.token

const authStore = useAuthStore()

if (!tokenReceipt) navigateTo({ name: 'auth-Login' }, { replace: true })

authStore.setAuthToken(tokenReceipt as string)

onMounted(async () => {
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
            <EmptyMedia>
                <img :src="GithubImage" class="w-20" />
            </EmptyMedia>
            <EmptyTitle>{{ provider }}</EmptyTitle>
            <EmptyDescription>
                Estamos conectando sua conta
            </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
            <Spinner />
        </EmptyContent>
    </Empty>
</template>