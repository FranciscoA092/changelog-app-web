<script setup lang="ts">
import { Bird, Crown, Gem, LayersPlus, Wallet } from 'lucide-vue-next'
import { toast } from 'vue-sonner'
import apiPlan from '~/api/apiPlan'

const emit = defineEmits<{
    (e: "navigate"): void
}>()

const authStore = useAuthStore()

const planApi = apiPlan()

const state = reactive({
    loading: false
})

const icon = {
    free: Bird,
    premium: Crown,
    vip: Gem
}

const iconPlan = computed(() => authStore.user ? icon[authStore.user?.subscription.plan] : Bird)

async function handleBillingPortal() {
    state.loading = true
    await planApi.billingPortal()
        .then(({ url }) => window.location.href = url)
        .catch(() => toast.error("Aconteceu algum erro durante sua solicitação, tente novamente mais tarde."))
        .finally(() => state.loading = false)
}

function goToPlans() {
    navigateTo({ name: "Plans" })
    emit("navigate")
}
</script>
<template>
    <div class="w-full flex flex-col rounded-xl">
        <div class="w-full flex items-center gap-4 text-sm py-4" v-if="authStore.user?.subscription.plan === 'free'">
            <!-- <component :is="iconPlan" class="size-5" /> -->
            <div class="size-6 rounded-md bg-linear-to-br from-rose-400 to-rose-500 flex items-center justify-center">
                <component :is="iconPlan" class="size-3 text-white" />
            </div>
            <span class="flex-1">Plano {{ authStore.user?.subscription.plan.toUpperCase() }}</span>
            <Button v-if="authStore.user?.subscription.plan === 'free'" size="sm" :disabled="state.loading"
                @click="goToPlans">
                Seja premium
                <Crown v-if="!state.loading" />
                <Spinner v-else />
            </Button>
        </div>
        <template v-if="authStore.user?.subscription.plan !== 'free'">
            <div v-if="authStore.user?.subscription.plan === 'premium'"
                class="w-full flex items-center gap-4 text-sm py-4 cursor-pointer group" @click="goToPlans">
                <div
                    class="size-6 rounded-md bg-linear-to-br from-blue-400 to-blue-500 flex items-center justify-center">
                    <LayersPlus class="size-3 text-white" />
                </div>
                <span class="text-slate-500 transition-all group-hover:text-black group-hover:font-semibold">Fazer
                    upgrade de plano</span>
            </div>
            <div class="w-full flex items-center gap-4 text-sm py-4 cursor-pointer transition group"
                @click="handleBillingPortal">
                <div v-if="!state.loading"
                    class="size-6 rounded-md bg-linear-to-br from-purple-500 to-purple-800 flex items-center justify-center">
                    <Wallet class="size-3 text-white" />
                </div>
                <Spinner v-else />
                <span class="text-slate-500 transition-all group-hover:text-black group-hover:font-semibold">Gerenciar
                    minha
                    assinatura</span>
            </div>
        </template>
    </div>
</template>