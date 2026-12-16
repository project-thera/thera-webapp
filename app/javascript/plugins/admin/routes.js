import { createRouter, createWebHistory } from "vue-router";
import BaseRoute from "@/routes/admin/BaseRoute";

const router = createRouter({
  history: createWebHistory(),
  routes: BaseRoute,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.path !== from.path || to.query.page !== from.query.page) return { top: 0 };
  }
});

export default router;
