// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  components: {
    dirs: [{ path: "~/components", pathPrefix: false}]
  },

  modules: [
    '@nuxt/fonts', 
    '@nuxt/icon', 
    '@nuxt/image',
    '@pinia/nuxt',
  ],

  css: [
    "@/assets/scss/main.scss",
  ],

  postcss: {
    plugins: {
      tailwindcss: {},
      // autoprefixer: {},
    },
  },
})