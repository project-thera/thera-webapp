import Rails from "@rails/ujs";
Rails.start();

import { createApp } from "vue";

import App from "@/components/admin/App";

import { abilitiesPlugin } from "@casl/vue";
import defineAbilityFor from "@/services/ability";
import axios from "@/plugins/axios";
import vuetify from "@/plugins/vuetify";
import store from "@/plugins/store";
import { installGlobals } from "@/plugins/globals";
import { installVeeValidate } from "@/plugins/vee-validate";

import i18n from "@/plugins/admin/i18n";
import routes from "@/plugins/admin/routes";
import { registerAdminComponents } from "@/plugins/admin/autoloading";

import "@/assets/favicon.ico";

document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("app");
  const currentUser = JSON.parse(container.dataset.currentUser);
  const abilities = defineAbilityFor(currentUser);

  store.commit("user/setCurrentUser", currentUser);

  const app = createApp(App);

  app.use(vuetify);
  app.use(store);
  app.use(i18n);
  app.use(routes);

  abilitiesPlugin(app, abilities, { useGlobalProperties: true });
  installVeeValidate(app);
  installGlobals(app, {
    axios,
    serverParameters: JSON.parse(container.dataset.parameters)
  });
  registerAdminComponents(app);

  routes.beforeEach((to, from, next) => {
    const canNavigate = to.matched.some(route => {
      return (
        abilities.can(route.meta.action || "index", route.meta.resource) ||
        route.meta.resource == undefined
      );
    });

    if (!canNavigate) {
      return next("/");
    }

    next();
  });

  app.mount("#app");
});
