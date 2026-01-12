<template>
    <div class="min-h-screen">
        <!-- Hero Section -->
        <section class="relative py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-slate-100 to-white">
            <div class="max-w-6xl mx-auto text-center">
                <div class="mb-8">
                    <Badge variant="outline"
                        class="mb-6 px-4 py-2 text-sm font-medium bg-primary/10 text-primary border-primary/20">
                        🚀 Gerencie seus changelogs de forma profissional
                    </Badge>
                </div>

                <h1
                    class="text-5xl md:text-7xl font-bold tracking-tight bg-linear-to-r from-slate-500 via-slate-800 to-slate-900 bg-clip-text text-transparent mb-6">
                    Changelog<span class="text-primary">.app.br</span>
                </h1>

                <p class="text-xl md:text-2xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed">
                    Mantenha seus usuários informados sobre as atualizações dos seus projetos com changelogs automáticos
                    e elegantes.
                </p>

                <div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                    <Button size="lg" class="px-8 py-3 text-lg font-semibold" @click="goTo('auth-Signup')">
                        Começar Gratuitamente
                    </Button>
                    <Button variant="outline" size="lg" class="px-8 py-3 text-lg" @click="goTo('auth-Login')">
                        Fazer Login
                    </Button>
                </div>

                <div class="relative max-w-4xl mx-auto">
                    <div class="bg-white rounded-2xl shadow-2xl border p-1">
                        <div class="bg-slate-100 rounded-xl h-80 flex items-center justify-center bg-size-[100%]"
                            :style="`background-image: url(${DashboardImage})`">
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Features Section -->
        <section class="py-20 px-4 sm:px-6 lg:px-8 ">
            <div class="max-w-6xl mx-auto">
                <div class="text-center mb-16">
                    <h2 class="text-4xl font-bold text-slate-900 mb-4">
                        Funcionalidades Poderosas
                    </h2>
                    <p class="text-xl text-slate-600 max-w-2xl mx-auto">
                        Tudo que você precisa para manter seus usuários atualizados sobre as mudanças em seus projetos.
                    </p>
                </div>

                <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <Card class="p-6 hover:shadow-lg transition-shadow">
                        <div class="bg-blue-100 p-3 rounded-lg w-fit mb-4">
                            <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10">
                                </path>
                            </svg>
                        </div>
                        <h3 class="text-xl font-semibold text-slate-900 mb-2">Cadastro de Projetos</h3>
                        <p class="text-slate-600">Organize todos seus projetos em um local central e gerencie seus
                            changelogs de forma eficiente.</p>
                    </Card>

                    <Card class="p-6 hover:shadow-lg transition-shadow">
                        <div class="bg-green-100 p-3 rounded-lg w-fit mb-4">
                            <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z">
                                </path>
                            </svg>
                        </div>
                        <h3 class="text-xl font-semibold text-slate-900 mb-2">Registro de Changelogs</h3>
                        <p class="text-slate-600">Crie e edite changelogs detalhados com formatação rica para manter
                            seus usuários informados.</p>
                    </Card>

                    <Card class="p-6 hover:shadow-lg transition-shadow">
                        <div class="bg-purple-100 p-3 rounded-lg w-fit mb-4">
                            <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1">
                                </path>
                            </svg>
                        </div>
                        <h3 class="text-xl font-semibold text-slate-900 mb-2">Integração Git</h3>
                        <p class="text-slate-600">Conecte seus projetos com GitHub ou GitLab para sincronização
                            automática de releases.</p>
                    </Card>

                    <Card class="p-6 hover:shadow-lg transition-shadow">
                        <div class="bg-orange-100 p-3 rounded-lg w-fit mb-4">
                            <svg class="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z">
                                </path>
                            </svg>
                        </div>
                        <h3 class="text-xl font-semibold text-slate-900 mb-2">Registro Automático</h3>
                        <p class="text-slate-600">Changelogs são criados automaticamente quando você faz releases em
                            seus repositórios integrados.</p>
                    </Card>

                    <Card class="p-6 hover:shadow-lg transition-shadow">
                        <div class="bg-cyan-100 p-3 rounded-lg w-fit mb-4">
                            <svg class="w-6 h-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z">
                                </path>
                            </svg>
                        </div>
                        <h3 class="text-xl font-semibold text-slate-900 mb-2">Página Pública</h3>
                        <p class="text-slate-600">Cada projeto possui uma página pública elegante onde seus usuários
                            podem visualizar todos os changelogs.</p>
                    </Card>

                    <Card class="p-6 hover:shadow-lg transition-shadow">
                        <div class="bg-pink-100 p-3 rounded-lg w-fit mb-4">
                            <svg class="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M15 17h5l-5 5v-5z"></path>
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4">
                                </path>
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                        </div>
                        <h3 class="text-xl font-semibold text-slate-900 mb-2">Sistema de Seguidores</h3>
                        <p class="text-slate-600">Usuários podem seguir projetos e receber notificações automáticas
                            quando novos changelogs são publicados.</p>
                    </Card>
                </div>
            </div>
        </section>



        <!-- CTA Section -->
        <section class="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white">
            <div class="max-w-4xl mx-auto text-center">
                <h2 class="text-4xl font-bold mb-4">
                    Pronto para começar?
                </h2>
                <p class="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
                    Junte-se a centenas de desenvolvedores que já estão mantendo seus usuários informados com changelogs
                    profissionais.
                </p>
                <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Button size="lg" variant="secondary" class="px-8 py-3 text-lg font-semibold">
                        Criar Conta Gratuita
                    </Button>
                </div>
            </div>
        </section>

        <!-- Footer -->
        <footer class="bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
            <div class="w-full mx-auto">
                <div class="text-center text-slate-600">
                    <p>&copy; 2026 Changelog.app.br - Todos os direitos reservados</p>
                </div>
            </div>
        </footer>
    </div>
</template>

<script setup lang="ts">
// Imports dos componentes shadcn-vue
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

import DashboardImage from "@/assets/images/dashboard.png"

definePageMeta({
    layout: "site"
})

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
                        price: '29',
                        priceCurrency: 'BRL'
                    },
                    {
                        '@type': 'Offer',
                        name: 'Plano VIP',
                        price: '99',
                        priceCurrency: 'BRL'
                    }
                ]
            })
        }
    ]
})

function goTo(name: string) {
    navigateTo({ name })
}
</script>