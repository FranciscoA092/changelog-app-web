<script setup lang="ts">
import { ArrowRight, FolderCode, GalleryVerticalEnd, User } from 'lucide-vue-next';
import { Button } from '~/components/ui/button';

import GithubImage from '@/assets/images/github.svg'
import GitlabImage from '@/assets/images/gitlab.svg'
import Badge from '~/components/ui/badge/Badge.vue';
import Separator from '~/components/ui/separator/Separator.vue';

function goTo(name: string) {
    return navigateTo({ name })
}

// SEO Meta tags
useHead({
    title: 'Changelog.app.br - Gerencie changelogs profissionais para seus projetos',
    meta: [
        {
            name: 'description',
            content: 'Mantenha seus usuários informados com changelogs automáticos e elegantes. Integração com GitHub e GitLab, sistema de seguidores e páginas públicas personalizadas.'
        },
        {
            name: 'keywords',
            content: 'changelog, release notes, github, gitlab, notificações, projetos, desenvolvimento'
        },
        { property: 'og:title', content: 'Changelog.app.br - Changelogs Profissionais' },
        { property: 'og:description', content: 'Gerencie changelogs automáticos para seus projetos com integração Git e sistema de seguidores.' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://changelog.app.br' }
    ],
    script: [
        {
            type: 'application/ld+json',
            innerHTML: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'SoftwareApplication',
                name: 'Changelog.app.br',
                description: 'Plataforma para gerenciamento profissional de changelogs com integração Git',
                url: 'https://changelog.app.br',
                applicationCategory: 'BusinessApplication',
                operatingSystem: 'Web',
                offers: [
                    {
                        '@type': 'Offer',
                        name: 'Plano FREE',
                        price: '0',
                        priceCurrency: 'BRL'
                    },
                    {
                        '@type': 'Offer',
                        name: 'Plano PREMIUM',
                        price: '20',
                        priceCurrency: 'BRL'
                    },
                    {
                        '@type': 'Offer',
                        name: 'Plano VIP',
                        price: '50',
                        priceCurrency: 'BRL'
                    }
                ]
            })
        }
    ]
})
</script>
<template>
    <div class="w-full min-h-screen flex flex-col items-center md:justify-center gap-12">
        <div class="w-full flex items-center justify-between p-4 sm:hidden">
            <div class="flex justify-center gap-2 md:justify-start">
                <RouterLink class="flex items-center gap-2 font-medium" to="/">
                    <div class="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
                        <GalleryVerticalEnd class="size-4" />
                    </div>
                    Changelog.app.br
                </RouterLink>
            </div>
            <div class="flex items-center gap-2">
                <RouterLink class="text-sm px-2" :to="{ name: 'auth-Signup' }">
                    Crie sua conta
                </RouterLink>
                <hr class="w-0.5 h-4 bg-slate-200" />
                <RouterLink class="text-sm px-2" :to="{ name: 'auth-Login' }">
                    Entrar
                </RouterLink>
            </div>
        </div>

        <header class="flex flex-col gap-4 text-center">
            <h1
                class="text-4xl md:text-6xl font-bold tracking-tight bg-linear-to-r from-slate-500 via-slate-800 to-slate-900 bg-clip-text text-transparent">
                Changelog<span class="text-primary">.app.br</span>
            </h1>
            <p class="w-full md:w-2/3 mx-auto text-lg px-8">
                Mantenha seus usuários informados sobre as atualizações dos seus projetos com changelogs automáticos
                e elegantes.
            </p>
        </header>

        <div class="w-full flex flex-col md:flex-row gap-4 justify-center px-8">
            <div
                class="w-full md:w-[300px] min-h-[300px] flex flex-col p-2 rounded-3xl border border-none md:border-solid">
                <div class="flex-1 w-full items-center justify-center flex flex-col p-4">
                    <div class="flex items-center justify-center">
                        <div
                            class="w-18 h-18 rounded-full backdrop-blur-sm border-4 border-white bg-slate-50 flex items-center justify-center">
                            <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10">
                                </path>
                            </svg>
                            <Badge class="absolute mt-12 ml-12 shadow">+99</Badge>
                        </div>
                    </div>
                </div>
                <div class="w-full flex flex-col gap-2 p-4 text-center md:text-left">
                    <span class="text-sm text-slate-500">Projetos</span>
                    <h2 class="text-lg font-bold">Cadastro de projetos</h2>
                    <p class="text-xs">Organize todos seus projetos em um local central e gerencie seus
                        changelogs de forma eficiente.</p>
                </div>
            </div>

            <div class="w-1/2 mx-auto mt-4 md:hidden">
                <Separator />
            </div>
            <div
                class="w-full md:w-[300px] min-h-[300px] flex flex-col p-2 rounded-3xl border border-none md:border-solid">
                <div class="flex-1 w-full flex items-center justify-center flex-col p-4">
                    <div class="flex items-center justify-center">
                        <div
                            class="w-18 h-18 rounded-full bg-slate-100 border-4 border-white flex items-center justify-center">
                            <img :src="GithubImage" class="w-10" />
                        </div>
                        <div
                            class="w-18 h-18 -ml-8 rounded-full bg-slate-100/50 backdrop-blur-sm border-4 border-white flex items-center justify-center">
                            <img :src="GitlabImage" class="w-10" />
                        </div>
                    </div>
                </div>
                <div class="w-full flex flex-col gap-2 p-4 text-center md:text-left">
                    <span class="text-sm text-slate-500">Integração Git</span>
                    <h2 class="text-lg font-bold">Changelogs no modo automático</h2>
                    <p class="text-xs">Conecte seus projetos com GitHub ou GitLab para sincronização
                        automática de releases.</p>
                </div>
            </div>
            <div class="w-1/2 mx-auto mt-4 md:hidden">
                <Separator />
            </div>
            <div
                class="w-full md:w-[300px] min-h-[300px] flex flex-col p-2 rounded-3xl border border-none md:border-solid">
                <div class="flex-1 w-full flex items-center justify-center flex-col p-4">
                    <div class="flex items-center justify-center">
                        <div
                            class="w-18 h-18 rounded-full bg-primary/20 border-4 border-white flex items-center justify-center">
                            <div class="size-10 rounded-full bg-primary/80 flex items-center justify-center">
                                <FolderCode class="size-6 text-white animate-pulse" />
                            </div>
                        </div>
                        <hr class="border-dashed w-6 border-primary" />
                        <div class="flex items-center">
                            <div
                                class="size-12 rounded-full bg-slate-100/50 backdrop-blur-sm border-4 border-white flex items-center justify-center">
                                <User class="size-6 text-slate-400" />
                            </div>
                            <div
                                class="size-12 -ml-5 rounded-full bg-slate-100/50 backdrop-blur-sm border-4 border-white flex items-center justify-center">
                                <User class="size-6 text-slate-400" />
                            </div>
                            <div
                                class="size-12 -ml-5 rounded-full bg-slate-100/50 backdrop-blur-sm border-4 border-white flex items-center justify-center">
                                <User class="size-6 text-slate-400" />
                            </div>
                        </div>
                    </div>
                </div>
                <div class="w-full flex flex-col gap-2 p-4 text-center md:text-left">
                    <span class="text-sm text-slate-500">Sistema de seguidores</span>
                    <h2 class="text-lg font-bold">Stakeholders sempre informados</h2>
                    <p class="text-xs">Usuários podem seguir projetos e receber notificações automáticas
                        quando novos changelogs são publicados.</p>
                </div>
            </div>
        </div>

        <footer class="w-full flex flex-col justify-center items-center gap-4">
            <div class="flex items-center justify-center gap-4">
                <Button @click="goTo('auth-Signup')">
                    Começar gratuitamente
                </Button>
                <Button variant="outline" @click="goTo('auth-Login')">
                    Fazer Login
                    <ArrowRight />
                </Button>
            </div>

            <div class="text-xs text-center text-slate-600 pb-8 md:pb-0">
                <p>&copy; 2026 Changelog.app.br - Todos os direitos reservados</p>
            </div>
        </footer>
    </div>
</template>