import 'bootstrap/dist/css/bootstrap.css'
import bootstrap from 'bootstrap/dist/js/bootstrap.js'
import vClickOutside from "click-outside-vue3"
import VueTheMask from 'vue-the-mask'
import {createHead} from "@vueuse/head";
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

const app = createApp(App)
const head = createHead();

app.use(createPinia())
app.use(router)
app.use(head)
app.use(bootstrap)
app.use(vClickOutside)
app.use(VueTheMask)

app.mount('#app')
