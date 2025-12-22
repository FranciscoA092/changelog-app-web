<script setup lang="ts">
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import Button from '@/components/ui/button/Button.vue'
import { LogOut } from 'lucide-vue-next'
import { computed } from 'vue'

const authStore = useAuthStore()

const userImageProfile = computed(
    () =>
        authStore.user?.avatar ??
        'https://api.controlemensal.app.br/uploads/8245b65e-5dfa-4019-be86-c2617431e8f3.png',
)

function handleLogout() {
    authStore.logout()
    return navigateTo({ name: "auth-Login" })
}
</script>
<template>
    <div class="w-full h-screen flex flex-col">
        <slot name="header">
            <div class="w-full flex items-center gap-8 p-8">

                <div class="flex-1 flex gap-8 items-center">
                    <Avatar>
                        <AvatarImage :src="userImageProfile" />
                        <AvatarFallback>{{ authStore.user?.name[0] }}</AvatarFallback>
                    </Avatar>

                    <div class="flex flex-col">
                        <b>{{ authStore.user?.name }}</b>
                        <small class="text-slate-500">{{ authStore.user?.email }}</small>
                    </div>
                </div>
                <Button variant="ghost" @click="handleLogout"> Sair
                    <LogOut />
                </Button>
            </div>
        </slot>
        <div class="flex-1">
            <slot />
        </div>
    </div>
</template>
