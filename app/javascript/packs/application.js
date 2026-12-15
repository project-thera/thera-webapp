import { createApp } from "vue";

import App from "@/components/application/App";
import vuetify from "@/plugins/vuetify";

import "@/assets/favicon.ico";

document.addEventListener("DOMContentLoaded", () => {
  const app = createApp(App);
  app.use(vuetify);
  app.mount("#app");
});
