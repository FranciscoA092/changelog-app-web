<script setup lang="ts">
import { GalleryVerticalEnd } from "lucide-vue-next";
import { Carousel, CarouselContent, CarouselItem } from "~/components/ui/carousel";
import Autoplay from 'embla-carousel-autoplay'

import GithubImage from '@/assets/images/github.svg'
import GitlabImage from '@/assets/images/gitlab.svg'
</script>
<template>
    <div class="grid min-h-svh lg:grid-cols-2">
        <div class="flex flex-col gap-4 p-6 md:p-10">
            <div class="flex justify-center gap-2 md:justify-start">
                <RouterLink class="flex items-center gap-2 font-medium" to="/">
                    <div class="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
                        <GalleryVerticalEnd class="size-4" />
                    </div>
                    Changelog.app.br
                </RouterLink>
            </div>
            <div class="flex flex-1 items-center justify-center">
                <div class="w-full max-w-xs">
                    <slot />
                </div>
            </div>
        </div>
        <div class="bg-slate-50 relative hidden lg:block">
            <div class="w-full h-full flex flex-col items-center justify-center p-8">
                <h1 class="text-5xl font-semibold text-center">Funcionalidades Poderosas</h1>
                <Carousel class="w-full p-8" :plugins="[Autoplay({
                    delay: 5000,
                })]">
                    <CarouselContent>
                        <CarouselItem>
                            <div class="w-full text-center">
                                <h3
                                    class="text-3xl text-center bg-linear-to-r from-[#FC5F27] to-[#FF0088] inline-block text-transparent bg-clip-text px-8">
                                    Organize todos seus projetos em um local central e gerencie seus changelogs de forma
                                    eficiente.</h3>
                            </div>
                        </CarouselItem>
                        <CarouselItem>
                            <div class="w-full text-center">
                                <h3
                                    class="text-3xl text-center bg-linear-to-r from-[#FC5F27] to-[#FF0088] inline-block text-transparent bg-clip-text px-8">
                                    Crie e edite changelogs detalhados com formatação rica para manter seus usuários
                                    informados.</h3>
                            </div>
                        </CarouselItem>
                        <CarouselItem>
                            <div class="w-full flex flex-col items-center justify-center gap-4 text-center">
                                <h3
                                    class="text-3xl text-center bg-linear-to-r from-[#FC5F27] to-[#FF0088] inline-block text-transparent bg-clip-text px-8">
                                    Conecte seus projetos com GitHub ou GitLab para sincronização automática de
                                    releases.</h3>
                                <div class="flex">
                                    <div
                                        class="size-20 bg-slate-200 rounded-full flex items-center justify-center border-4 border-slate-50">
                                        <img :src="GithubImage" class="size-12" alt="github" title="Github" />
                                    </div>
                                    <div
                                        class="size-20 bg-slate-200/50 backdrop-blur-sm rounded-full flex items-center justify-center border-4 border-slate-50 -ml-8">
                                        <img :src="GitlabImage" class="size-12" alt="github" title="Github" />
                                    </div>
                                </div>
                            </div>
                        </CarouselItem>

                    </CarouselContent>
                </Carousel>
            </div>
        </div>
    </div>
</template>