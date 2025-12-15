/* eslint-disable import/order */
import '@/@iconify/icons-bundle'
import App from '@/App.vue'
import canDirective from '@/directives/canDirective'
import vuetify from '@/plugins/vuetify'
import { loadFonts } from '@/plugins/webfontloader'
import router from '@/router'
import '@core-scss/template/index.scss'
import '@layouts/styles/index.scss'
import '@styles/styles.scss'
import { createPinia } from 'pinia'
import { createApp } from 'vue'
import Vue3Toastify from 'vue3-toastify'
import 'vue3-toastify/dist/index.css'

loadFonts()

// Create vue app
const app = createApp(App)

// Use plugins
app.use(vuetify)
app.use(createPinia())
app.use(router)
app.use(Vue3Toastify)

// Register the custom directive globally
app.directive('can', canDirective)

// Mount vue app
app.mount('#app')
