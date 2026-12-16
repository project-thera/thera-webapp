<template>
  <nav aria-label="Principal">
    <router-link
      v-for="link in visibleLinks"
      :key="link.route"
      :to="{ name: link.route, query: link.query }"
      :class="{ current: currentSection === link.route }"
      :aria-current="currentSection === link.route ? 'page' : undefined"
    >
      <v-icon :icon="link.icon" size="21" />
      {{ $t(link.title) }}
    </router-link>
    <v-menu v-if="adminLinks.length" location="bottom start">
      <template #activator="{ props }">
        <button v-bind="props" :class="{ current: isAdminSection }">
          <v-icon :icon="mdiCogOutline" size="21" />
          <span class="long">{{ $t("views.menu.administration") }}</span>
          <span class="short">Admin</span>
        </button>
      </template>
      <v-list>
        <v-list-item
          v-for="link in adminLinks"
          :key="link.route"
          :to="{ name: link.route }"
          :prepend-icon="link.icon"
          :title="$t(link.title)"
        />
        <v-list-subheader>v0.5.0</v-list-subheader> <!-- x-release-please-version -->
      </v-list>
    </v-menu>
  </nav>
</template>

<script>
import {
  mdiAccountMultipleOutline, mdiAccountOutline, mdiClipboardTextOutline,
  mdiCogOutline, mdiPencilBoxOutline, mdiAccountGroupOutline
} from "@mdi/js";

export default {
  data() {
    return { mdiCogOutline };
  },
  computed: {
    visibleLinks() {
      return [
        {
          icon: mdiAccountMultipleOutline, title: "views.menu.patients", route: "admin-patients",
          resource: "Patient", query: this.$store.state.filters.adminPatients
        },
        { icon: mdiClipboardTextOutline, title: "views.menu.exercises", route: "admin-exercises", resource: "Exercise" },
        { icon: mdiPencilBoxOutline, title: "views.exercises.new.title", route: "admin-exercises-new", resource: "Exercise", action: "create" }
      ].filter(link => this.$can(link.action || "index", link.resource));
    },
    adminLinks() {
      return [
        { icon: mdiAccountOutline, title: "views.menu.users", route: "admin-users", resource: "User" },
        { icon: mdiAccountGroupOutline, title: "views.menu.groups", route: "admin-groups", resource: "Group" }
      ].filter(link => this.$can("index", link.resource));
    },
    currentSection() {
      const name = this.$route.name || "admin-patients";
      if (name === "admin-users-new" && this.$route.query.patient === "true") return "admin-patients";
      return name === "admin-exercises-new" ? name : name.split("-").slice(0, 2).join("-");
    },
    isAdminSection() {
      return this.adminLinks.some(link => link.route === this.currentSection);
    }
  }
};
</script>

<style scoped>
nav { display: grid; gap: 6px; padding: 0 14px }
nav a, nav button {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 44px;
  padding: 0 14px;
  font-weight: 700;
  color: #425d68;
  border-radius: 10px;
  text-decoration: none;
}
nav :is(a, button):hover { background: #dceef9 }
nav .current { color: #075579; background: #c5e9fc; font-weight: 900 }
.short { display: none }
@media (max-width: 1000px) {
  nav { padding: 0 6px }
  nav a, nav button {
    justify-content: center;
    flex-direction: column;
    text-align: center;
    padding: 8px 2px;
    gap: 3px;
    font-size: 13px;
  }
  .long { display: none }
  .short { display: inline }
}
@media (max-width: 760px) {
  nav {
    position: fixed;
    inset: auto 0 0;
    z-index: 10;
    grid-auto-flow: column;
    grid-auto-columns: minmax(max-content, 1fr);
    padding: 6px 8px calc(6px + env(safe-area-inset-bottom));
    gap: 2px;
    background: white;
    border-top: 1px solid var(--line);
  }
  nav a, nav button { padding: 6px 0 }
  nav .current { background: #e0f7f8 }
}
@media (max-width: 355px) {
  nav a, nav button { font-size: 12px }
}
</style>
