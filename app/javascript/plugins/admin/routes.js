import { createRouter, createWebHistory } from "vue-router";
import BaseRoute from "@/routes/admin/BaseRoute";

const router = createRouter({
  history: createWebHistory(),
  routes: BaseRoute
});

export default router;
