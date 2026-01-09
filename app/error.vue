<template>
    <div class="w-full h-screen flex items-center justify-center">
        <Empty>
            <EmptyHeader>
                <Unplug class="text-red-500 my-8 size-12" />
                <EmptyTitle>Oops! Parece que você se perdeu 😅</EmptyTitle>
                <EmptyDescription>
                    Não conseguimos encontrar a página que você está procurando.
                    Mas não se preocupe, você pode voltar ao início e continuar navegando.
                </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
                <Button size="sm" @click="goToHome">
                    Voltar para início
                </Button>
            </EmptyContent>
        </Empty>
    </div>
</template>

<script setup>
import { Unplug } from 'lucide-vue-next';

defineProps({
    error: Object
})

function goToHome() {
    navigateTo({ name: "Home" }, { replace: true })
}
</script>
