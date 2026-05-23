export default defineNuxtConfig({
  future: { compatibilityVersion: 4 },
  compatibilityDate: "2026-05-23",
  modules: ["@nuxt/ui", "nitro-cloudflare-dev"],

  nitro: {
    preset: "cloudflare-pages",
    prerender: {
      autoSubfolderIndex: false,
    },
  },

  css: ["~/assets/css/main.css"],

  runtimeConfig: {
    public: {
      apiUrl: "",
    },
  },

  typescript: {
    strict: true,
    typeCheck: true,
  },
});
