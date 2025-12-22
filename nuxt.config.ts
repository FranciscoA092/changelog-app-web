import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/assets/css/tailwind.css", "highlight.js/styles/monokai.css"],

  vite: {
    plugins: [tailwindcss()],
  },

  runtimeConfig: {
    public: {
      apiBaseUrl: process.env.NUXT_PUBLIC_API_BASE_URL,
    },
  },

  modules: ["shadcn-nuxt", "@pinia/nuxt"],

  shadcn: {
    prefix: "",
    componentDir: "@/components/ui",
  },
});
