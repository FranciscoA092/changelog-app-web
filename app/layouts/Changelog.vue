<script setup lang="ts">
import Brand from '@/components/ui/brand/Brand.vue'
</script>
<template>
    <div class="w-full h-screen flex flex-col md:flex-row">
        <!-- project data -->
        <div class="w-full md:w-1/3 flex flex-col">
            <div class="flex-1">
                <slot name="project" />
            </div>
            <div class="w-full hidden md:flex px-8 py-4">
                <Brand />
            </div>
        </div>
        <!-- changelog releases -->
        <div class="flex-1 shrink-0">
            <slot name="releases" />
        </div>
    </div>
</template>
