import { createApp } from "vue";
import { createRouter, createWebHashHistory } from "vue-router";
import * as Sentry from "@sentry/electron/renderer";

import { store } from "./lib/vue/store";
import App from "./App.vue";
import routes from "./lib/vue/routes";

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

const app = createApp(App);

if (!env.isDevelopment) {
  Sentry.init({
    integrations: [Sentry.browserTracingIntegration()],
  });
}

app.use(router);
app.use(store);

app.mount("#app");
