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
    <div class="w-full flex flex-col rounded-xl px-4 bg-slate-100">
        <div class="w-full flex items-center gap-4 text-sm py-4">
            <component :is="iconPlan" class="size-5" />
            <span class="flex-1">Plano {{ authStore.user?.subscription.plan.toUpperCase() }}</span>
            <Button v-if="authStore.user?.subscription.plan === 'free'" size="sm" :disabled="state.loading"
                @click="goToPlans">
                Seja premium
                <Crown v-if="!state.loading" />
                <Spinner v-else />
            </Button>
        </div>
        <template v-if="authStore.user?.subscription.plan !== 'free'">
            <Separator class="w-10" />
            <div v-if="authStore.user?.subscription.plan === 'premium'"
                class="w-full flex items-center gap-4 text-sm py-4 cursor-pointer group" @click="goToPlans">
                <LayersPlus class="size-5 transition group-hover:scale-110" />
                <span>Fazer upgrade de plano</span>
            </div>
            <Separator class="w-10" />
            <div class="w-full flex items-center gap-4 text-sm py-4 cursor-pointer group" @click="handleBillingPortal">
                <Wallet v-if="!state.loading" class="size-5 transition group-hover:scale-110" />
                <Spinner v-else />
                <span>Gerenciar minha assinatura</span>
            </div>
        </template>
    </div>
</template>