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
    '@vee-validate/nuxt',
    '@nuxtjs/i18n'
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

  i18n: {
    lazy: true,
    types: 'composition',
    langDir: 'locales/',
    strategy: 'no_prefix',
    defaultLocale: 'fr',
    locales: [
        {
            code: 'fr',
            files: [
                'fr.json'
            ]
        },
        {
            code: 'en',
            files: [
                'en.json'
            ]
        }
    ]
  }
})