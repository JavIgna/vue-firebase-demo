import { createApp } from 'vue'
import App from './App.vue'
import { VueFire, VueFireAuth } from 'vuefire';
import { firebaseApp } from './firebase';
import router from './router'

const app = createApp(App).use(router);

app.use(VueFire,{
    firebaseApp,
    modules: [VueFireAuth()]
})

app.mount('#app');