import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import Antd from 'ant-design-vue'
import 'ant-design-vue/dist/reset.css'
import './style.css'
import App from './App.vue'
import router from './router'
import store from './store'

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

createApp(App)
  .use(Antd)
  .use(store) // Existing Vuex functionality for SIS3/SIS4.
  .use(pinia) // Pinia stores for SIS5 Task Management and SIS6 authorization.
  .use(router)
  .mount('#app')
