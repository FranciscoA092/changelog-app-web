<script setup lang="ts">
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";
import { LockKeyhole, Trash2, UserPen, X } from "lucide-vue-next";
import Separator from "../ui/separator/Separator.vue";
import Button from "../ui/button/Button.vue";

import ConnectProvider from "./ConnectProvider.vue";
import SubscriptionPlan from "./SubscriptionPlan.vue";
import type { ResponseDefault } from "~/types/api";
import { FetchError } from "ofetch";
import apiUser from "~/api/apiUser";
import { toast } from "vue-sonner";
import AvatarUser from "./AvatarUser.vue";

const model = defineModel<boolean>({ required: true });

const authStore = useAuthStore();

const api = apiUser();

const confirmDialog = useConfirmDialog();

function goTo(name: string) {
    model.value = false;
    navigateTo({ name });
}

async function deleteAccount() {
    try {
        await confirmDialog.confirmDeleteAccount(async (password: string) => {
            try {
                const data = await api.deleteAccount(password);
                toast.success(data.message);
                navigateTo({ name: "auth-Login" }, { replace: true });
            } catch (error: unknown | FetchError<ResponseDefault>) {
                const message =
                    error instanceof FetchError
                        ? error.response?._data.message
                        : "Ocorreu um erro na sua solicitação para excluir a conta, tente novamente mais tarde.";

                toast.error(message);
                // Relança o erro para que o dialog saiba que houve falha
                throw error;
            }
        });
    } catch (error) {
        // Se chegou aqui, o usuário cancelou ou houve erro na exclusão
        // Não precisa fazer nada, o dialog já tratou
    }
}
</script>
<template>
    <Sheet v-model:open="model">
        <SheetContent class="w-full" hidden-close>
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
                    <AvatarUser size="lg" />
                    <span class="font-bold text-lg mt-4">{{ authStore.user?.name }}</span>
                    <small class="text-slate-500">{{ authStore.user?.email }}</small>
                </div>

                <div class="w-full flex flex-col gap-2">
                    <SubscriptionPlan @navigate="() => (model = false)" />
                </div>

                <div class="w-full flex flex-col gap-2">
                    <small class="text-slate-500">Provedores</small>
                    <div class="w-full flex flex-col rounded-xl">
                        <ConnectProvider provider="github" />
                        <!-- <Separator class="w-10" /> -->
                        <ConnectProvider provider="gitlab" />
                    </div>
                </div>

                <div class="w-full flex flex-col gap-2 mb-8">
                    <small class="text-slate-500">Minha conta</small>
                    <div class="w-full  flex flex-col rounded-xl">
                        <div class="w-full flex items-center gap-4 text-sm py-4 transition group"
                            @click="goTo('settings-MyAccount')">
                            <div
                                class="size-6 rounded-md bg-linear-to-br from-emerald-400 to-emerald-500 flex items-center justify-center">
                                <UserPen class="size-3 text-white" />
                            </div>
                            <span
                                class="text-slate-500 transition-all group-hover:text-black group-hover:font-semibold">Editar
                                minhas informações</span>
                        </div>
                        <div class="w-full flex items-center gap-4 text-sm py-4 transition group"
                            @click="goTo('settings-PasswordChange')">
                            <div
                                class="size-6 rounded-md bg-linear-to-br from-violet-400 to-violet-500 flex items-center justify-center">
                                <LockKeyhole class="size-3 text-white" />
                            </div>
                            <span
                                class="text-slate-500 transition-all group-hover:text-black group-hover:font-semibold">Alterar
                                senha</span>
                        </div>
                        <div class="w-full flex items-center gap-4 text-sm py-4 text-red-500 transition group"
                            @click="deleteAccount">
                            <div
                                class="size-6 rounded-md bg-linear-to-br from-red-400 to-red-500 flex items-center justify-center">
                                <Trash2 class="size-3 text-white" />
                            </div>
                            <span
                                class="text-red-400 transition-all group-hover:text-red-600 group-hover:font-semibold">Excluir
                                conta</span>
                        </div>
                    </div>
                </div>
            </div>
        </SheetContent>
    </Sheet>
</template>
