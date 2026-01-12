module.exports = {
  apps: [
    {
      name: "NuxtChangelog",
      port: "3000",
      exec_mode: "cluster",
      instances: "max",
      script: "./.output/server/index.mjs",
      env: {
        NODE_ENV: "production",
        NUXT_PUBLIC_API_BASE_URL: "https://api.changelog.app.br/api",
      },
    },
  ],
};
