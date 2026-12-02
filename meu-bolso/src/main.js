import { createApp } from 'vue'
import App from './App.vue'
import './estilo.css'
import { createPinia } from 'pinia'

createApp(App).use(createPinia()).mount('#app')
