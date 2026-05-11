import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';import './assets/styles.css'
const app = createApp(App);
app.use(createPinia());
app.mount('#app');

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(err => {
      console.log('SW registration failed: ', err);
    });
  });
}