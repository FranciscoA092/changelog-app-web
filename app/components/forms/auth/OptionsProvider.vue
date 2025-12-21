<script setup lang="ts">
import Button from '@/components/ui/button/Button.vue'
import GitlabImage from '@/assets/images/gitlab.svg'
import GoogleImage from '@/assets/images/google.svg'
import GithubImage from '@/assets/images/github.svg'

function loginWithGithub() {
    window.location.href = 'http://localhost/auth/github/redirect'
}
</script>
<template>
    <div class="w-full grid grid-cols-3 gap-4">
        <Button variant="outline" type="button" @click="loginWithGithub">
            <img :src="GithubImage" class="size-4" />
            GitHub
        </Button>
        <Button variant="outline" type="button" @click="loginWithGithub" disabled>
            <img :src="GitlabImage" class="size-4" />
            Gitlab
        </Button>
        <Button variant="outline" type="button" @click="loginWithGithub" disabled>
            <img :src="GoogleImage" class="size-4" />
            Google
        </Button>
    </div>
</template>
