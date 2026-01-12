<script setup lang="ts">
import { ArrowLeft, CheckCheckIcon, Gem, Infinity } from 'lucide-vue-next';
import { toast } from 'vue-sonner';
import apiPlan from '~/api/apiPlan';
import type { UserPlan } from '~/types/user';

definePageMeta({
    layout: "user",
    middleware: "auth",
})

const authStore = useAuthStore()

const planApi = apiPlan()

const state = reactive({
    loading: false
})

function goHome() {
    navigateTo({ name: "Home" })
}

async function handleCheckout(plan: Exclude<UserPlan, "free">) {
    state.loading = true
    await planApi.generateCheckout(plan)
        .then(({ url }) => window.location.href = url)
        .catch(() => toast.error("Aconteceu algum erro durante sua solicitação, tente novamente mais tarde."))
        .finally(() => state.loading = false)
}
</script>
<template>
    <Button variant="ghost" class="ml-8" @click="goHome">
        <ArrowLeft />
        <span class="w-full text-wrap">Voltar para seus projetos</span>
    </Button>
    <div class="w-full p-8 flex flex-col sm:flex-row items-center justify-center">
        <div class="w-[320px] flex flex-col items-center rounded-xl border p-8">
            <div class="w-full flex flex-col gap-1 border-b text-center pb-8">
                <span class="text-2xl font-bold">Premium</span>
                <span class="text-slate-500">Ideal para seus projetos públicos ou privados.</span>
            </div>
            <div class="flex items-center justify-center gap-2 mt-4">
                <span class="text-4xl font-bold">R$ 20,00</span>
                <small class="text-xs text-slate-400">/mensal</small>
            </div>
            <small class="text-center text-[0.6em] text-slate-400 w-2/3 mt-1">Sem contratos, cancelar a qualquer
                momento.</small>
            <div class="flex flex-col gap-2 text-sm mt-4 mb-8">
                <div class="flex items-center gap-3">
                    <CheckCheckIcon class="text-lime-500 size-5" />
                    <span>10 Projetos</span>
                </div>
                <div class="flex items-center gap-3">
                    <CheckCheckIcon class="text-lime-500 size-5" />
                    <span>Cadastre até 50 changelogs</span>
                </div>
                <div class="flex items-start gap-3">
                    <CheckCheckIcon class="text-lime-500 size-5" />
                    <span>Limite de 20 seguidores por projeto</span>
                </div>
            </div>
            <Button v-if="authStore.user?.subscription.plan !== 'premium'" :disabled="state.loading"
                @click="handleCheckout('premium')">Assinar
                <Spinner v-if="state.loading" /> Premium
            </Button>
        </div>
        <div class="w-[320px] flex flex-col items-center rounded-2xl border p-8 scale-110 shadow-2xl bg-slate-900">
            <div class="w-full flex flex-col gap-1 border-b border-b-slate-700 text-center pb-8">
                <span class="text-2xl font-bold flex gap-2 items-center justify-center text-yellow-500">VIP
                    <Gem class="fill-amber-500 size-8" />
                </span>
                <span class="text-slate-500">Seja sem limites, seja vip e registre todos os seus projetos e
                    changelogs.</span>
            </div>
            <div class="flex items-center justify-center gap-2 mt-4">
                <span class="text-4xl font-bold text-white">R$ 50,00</span>
                <small class="text-xs text-slate-400">/mensal</small>
            </div>
            <small class="text-center text-[0.6em] text-slate-400 w-2/3 mt-1">Sem contratos, cancelar a qualquer
                momento.</small>
            <div class="flex flex-col gap-2 text-sm mt-4 mb-8 text-white">
                <div class="flex items-center gap-3">
                    <CheckCheckIcon class="text-lime-500 size-5" />
                    <span class="flex items-center gap-1">
                        <Infinity class="size-5 text-slate-600" />
                        Sem limite de projetos
                    </span>
                </div>
                <div class="flex items-center gap-3">
                    <CheckCheckIcon class="text-lime-500 size-5" />
                    <span class="flex items-center gap-1">
                        <Infinity class="size-5 text-slate-600" />
                        Changelogs a vontade
                    </span>
                </div>
                <div class="flex items-start gap-3">
                    <CheckCheckIcon class="text-lime-500 size-5 shrink-0" />
                    <span class="flex items-start gap-1">
                        Deixe todos os stakeholders de seus projetos atualizados.
                    </span>
                </div>
            </div>
            <Button class="bg-amber-500 hover:bg-amber-600 w-full" v-if="authStore.user?.subscription.plan !== 'vip'"
                :disabled="state.loading" @click="handleCheckout('vip')">
                <Spinner v-if="state.loading" />
                Assinar Plano VIP
            </Button>
        </div>
    </div>
</template>