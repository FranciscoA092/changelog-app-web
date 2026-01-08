<script setup lang="ts">
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { LockKeyhole, Trash2, UserPen, X } from 'lucide-vue-next';
import Separator from '../ui/separator/Separator.vue';
import Button from '../ui/button/Button.vue';

import ConnectProvider from './ConnectProvider.vue';
import SubscriptionPlan from './SubscriptionPlan.vue';

const model = defineModel<boolean>({ required: true })

const authStore = useAuthStore()

const userImageProfile = computed(
    () =>
        authStore.user?.avatar ??
        'https://api.controlemensal.app.br/uploads/8245b65e-5dfa-4019-be86-c2617431e8f3.png',
)

function goTo(name: string) {
    model.value = false
    navigateTo({ name })
}
</script>
<template>
    <Sheet v-model:open="model">
        <SheetContent hidden-close>
            <SheetHeader class="h-20 px-8 flex-row items-center">
                <SheetTitle class="flex-1">Perfil</SheetTitle>
                <SheetClose>
                    <Button variant="ghost">
                        <X />
                    </Button>
                </SheetClose>
            </SheetHeader>
            <div class="w-full flex flex-col gap-8 px-8 overflow-auto">
                <div class="flex flex-col items-center justify-center">
                    <Avatar class="size-28">
                        <AvatarImage :src="userImageProfile" />
                        <AvatarFallback>{{ authStore.user?.name[0] }}</AvatarFallback>
                    </Avatar>
                    <span class="font-bold text-lg mt-4">{{ authStore.user?.name }}</span>
                    <small class="text-slate-500">{{ authStore.user?.email }}</small>
                </div>

                <div class="w-full flex flex-col gap-2">
                    <SubscriptionPlan @navigate="() => model = false" />
                </div>

                <div class="w-full flex flex-col gap-2">
                    <small class="text-slate-500">Provedores</small>
                    <div class="w-full bg-slate-100 flex flex-col rounded-xl px-4">
                        <ConnectProvider provider="github" />
                        <Separator class="w-10" />
                        <ConnectProvider provider="gitlab" />
                    </div>
                </div>

                <div class="w-full flex flex-col gap-2">
                    <small class="text-slate-500">Minha conta</small>
                    <div class="w-full bg-slate-100 flex flex-col rounded-xl px-4">
                        <div class="w-full flex items-center gap-4 text-sm py-4"
                            @click="goTo('settings-password-change')">
                            <UserPen class="size-5" />
                            <span>Editar minhas informações</span>
                        </div>
                        <Separator class="w-10" />
                        <div class="w-full flex items-center gap-4 text-sm py-4"
                            @click="goTo('settings-PasswordChange')">
                            <LockKeyhole class="size-5" />
                            <span>Alterar senha</span>
                        </div>
                        <Separator class="w-10" />
                        <div class="w-full flex items-center gap-4 text-sm py-4 text-red-500">
                            <Trash2 class="size-5" />
                            <span>Excluir conta</span>
                        </div>
                    </div>
                </div>

            </div>
        </SheetContent>
    </Sheet>
</template>