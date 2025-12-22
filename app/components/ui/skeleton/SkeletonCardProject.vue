<script setup lang="ts">
import { Card, CardContent, CardFooter, CardHeader } from '../card'
import Skeleton from './Skeleton.vue'
</script>

<template>
    <Card>
        <CardHeader class="justify-between">
            <Skeleton class="size-12 rounded-full" />
        </CardHeader>
        <CardContent class="space-y-4">
            <Skeleton class="w-2/3 h-4 rounded-full" />
            <Skeleton v-for="i in 2" :key="i" class="w-full h-2 rounded-full" />
            <Skeleton class="w-1/2 h-2 rounded-full" />
        </CardContent>
        <CardFooter class="justify-end">
            <Skeleton class="w-28 h-9 rounded-full" />
        </CardFooter>
    </Card>
</template>
