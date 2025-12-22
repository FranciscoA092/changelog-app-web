<script setup lang="ts">
import SignupForm from '~/components/forms/auth/SignupForm.vue';

definePageMeta({
    layout: "auth"
})

const seo = {
    title: "Crie sua conta grátis e publique changelogs facilmente",
    description: "Crie uma conta gratuita para gerenciar e publicar changelogs de projetos em uma página pública, simples e organizada."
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
    <SignupForm />
</template>