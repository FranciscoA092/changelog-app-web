<script setup lang="ts">
import LoginForm from '@/components/forms/auth/LoginForm.vue';

definePageMeta({
    layout: 'auth'
})

const seo = {
    title: "Login | Plataforma de changelog para projetos e produtos",
    description: "Registre e publique atualizações dos seus projetos em uma página pública, simples e profissional para seus usuários."
}

useHead({
    title: seo.title,
    meta: [
        { name: "description", content: seo.description },
        { property: 'og:title', content: seo.title },
        { property: 'og:description', content: seo.description },
    ]
})
</script>
<template>
    <LoginForm />
</template>