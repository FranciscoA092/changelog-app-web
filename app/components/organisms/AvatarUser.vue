<script setup lang="ts">
import { Bird, Crown, Gem, User } from 'lucide-vue-next';

const props = withDefaults(defineProps<{
    size?: "sm" | "md" | "lg"
}>(), {
    size: "sm"
})

const store = useAuthStore()

const iconPlans = {
    free: User,
    premium: Crown,
    vip: Gem
}

const plan = computed(() => store.user?.subscription.plan ?? "free")

const hasAvatar = computed(() => !!store.user?.avatar)
const iconPlan = computed(() => iconPlans[plan.value])

const styleSize = computed(() => ({
    'size-12': props.size === "sm",
    'size-18': props.size === "md",
    'size-28': props.size === "lg"
}))

const borderColor = computed(() => ({
    'border-slate-100': plan.value === "free",
    'border-primary': plan.value === "premium",
    'border-amber-500': plan.value === "vip"
}))

const borderSize = computed(() => ({
    'border-4': props.size === "sm",
    'border-6': props.size === "md",
    'border-8': props.size === "lg"
}))

const badgePlanStyle = computed(() => ({
    'text-[6px] top-6': props.size === "sm",
    'text-[9px] top-1/2': props.size === "md",
    'text-[12px] top-1/2': props.size === "lg"
}))

</script>
<template>
    <div class="rounded-full flex items-center justify-center bg-linear-to-br from-slate-50 to-slate-200 bg-cover bg-no-repeat bg-center"
        :class="[styleSize, borderColor, borderSize]"
        :style="store.user?.avatar ? `background-image: url(${store.user?.avatar})` : ''">
        <component :is="iconPlan" v-if="!hasAvatar" class="w-1/2 text-black/30" />
        <span class="px-2 py-1 rounded-lg bg-primary text-white relative" :class="[badgePlanStyle]"
            v-if="plan === 'premium'">premium</span>
        <span class="px-2 py-1 rounded-lg bg-amber-500 text-white relative" :class="[badgePlanStyle]"
            v-else-if="plan === 'vip'">
            VIP
        </span>
    </div>
</template>