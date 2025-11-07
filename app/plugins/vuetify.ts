
// import this after install `@mdi/font` package
import '@mdi/font/css/materialdesignicons.css'

import 'vuetify/styles'
import { createVuetify, type ThemeDefinition } from 'vuetify'

const computerRetroBusTheme: ThemeDefinition = {
  dark: false,
  colors: {
    background: '#F5EFE6',
    surface: '#E8DFD8',
    primary: '#4A6D8C',
    secondary: '#8B4513',
    accent: '#D46A6A',
    error: '#B00020',
    info: '#2196F3',
    success: '#4CAF50',
    warning: '#FB8C00',
  }
}

export default defineNuxtPlugin((app) => {
  const vuetify = createVuetify({
    theme: {
      defaultTheme: 'computerRetroBusTheme',
      themes: {
        computerRetroBusTheme,
      },
    },
  })
  app.vueApp.use(vuetify)
})
