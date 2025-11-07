
// https://nuxt.com/docs/api/configuration/nuxt-config
import vuetify, { transformAssetUrls } from 'vite-plugin-vuetify'

export default defineNuxtConfig({
  devtools: { enabled: true },
  build: {
    transpile: ['vuetify'],
  },
  // Explicitly set the source directory for pages, layouts, etc.
  dir: {
    pages: 'app/pages',
    layouts: 'app/layouts',
    plugins: 'app/plugins',
    components: 'app/components',
  },
  modules: [
    'nuxt-vuefire', // Added nuxt-vuefire module
    '@nuxt/eslint',
    '@nuxt/test-utils',
    (_options, nuxt) => {
      nuxt.hooks.hook('vite:extendConfig', (config) => {
        // @ts-expect-error
        config.plugins.push(vuetify({ autoImport: true }))
      })
    },
  ],
  // Added vuefire configuration
  vuefire: {
    auth: {
      enabled: true,
      sessionCookie: true,
    },
    // Add the admin config
    admin: {
      serviceAccount: {
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        // Make sure to escape the private key in the environment variable
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\n/g, '\n'),
      }
    },
    config: {
      apiKey: "AIzaSyCt6rvlsaHlh5rB7M6UF-b7d4Gp6kRyvqU",
      authDomain: "noise-calculator.firebaseapp.com",
      projectId: "noise-calculator",
      storageBucket: "noise-calculator.firebasestorage.app",
      messagingSenderId: "42208218154",
      appId: "1:42208218154:web:dcc65370aa3355d1acc753",
      measurementId: "G-WJCEDKWB0G"
    },
  },
  vite: {
    vue: {
      template: {
        transformAssetUrls,
      },
    },
  },
})
