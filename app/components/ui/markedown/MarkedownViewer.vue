<script setup lang="ts">
import { marked } from 'marked'
import { computed, onMounted, watch } from 'vue'
import DOMPurify from 'dompurify'
import hljs from 'highlight.js'

const props = defineProps<{
  content: string
}>()

const renderer = new marked.Renderer()

renderer.code = ({ text, lang }) => {
  const highlighted =
    lang && hljs.getLanguage(lang)
      ? hljs.highlight(text, { language: lang }).value
      : hljs.highlightAuto(text).value

  return `<pre><code class="hljs language-${lang ?? ''}">${highlighted}</code></pre>`
}

marked.use({ renderer })

const render = computed(() => DOMPurify.sanitize(marked.parse(props.content || '') as string))

onMounted(() => {
  hljs.highlightAll()
})

watch(
  () => props.content,
  () => {
    setTimeout(() => hljs.highlightAll())
  },
)
</script>
<template>
  <div class="markdown" v-html="render" />
</template>
