<script setup lang="ts">
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import Button from '@/components/ui/button/Button.vue'
import { LogOut } from 'lucide-vue-next'
import { computed } from 'vue'
import { toast } from 'vue-sonner'
import AvatarUser from '~/components/organisms/AvatarUser.vue'
import Profile from '~/components/organisms/Profile.vue'

const authStore = useAuthStore()

const { confirm } = useConfirmDialog()

const openProfile = ref<boolean>(false)

const userImageProfile = computed(
    () =>
        authStore.user?.avatar ??
        'https://api.controlemensal.app.br/uploads/8245b65e-5dfa-4019-be86-c2617431e8f3.png',
)

function openProfileSidebar() {
    openProfile.value = true
}

async function handleLogout() {
    try {
        await confirm({
            title: "Como assim sair?",
            description: "Deseja mesmo fazer logout de sua conta?",
            confirmText: "Sim, sair",
            action: async () => {
                await authStore.logout()
                navigateTo({ name: "auth-Login" })
            }
        })
    } catch (error: any) {
        toast.error(error.response?.data.message || "Erro ao tentar sair de sua conta, tente novamente")
        navigateTo({ name: "auth-Login" }, { replace: true })
    }
}
</script>
<template>
    <div class="w-full h-screen flex flex-col">
        <slot name="header">
            <div class="w-full flex items-center gap-8 p-8">

                <div class="flex-1 flex gap-8 items-center">
                    <!-- <Avatar @click="openProfileSidebar">
                        <AvatarImage :src="userImageProfile" />
                        <AvatarFallback>{{ authStore.user?.name }}</AvatarFallback>
                    </Avatar> -->
                    <AvatarUser />

                    <Profile v-model="openProfile" />

                    <div class="flex flex-col" @click="openProfileSidebar">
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
