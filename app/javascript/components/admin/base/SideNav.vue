<template>
  <nav aria-label="Principal">
    <router-link
      v-for="link in visibleLinks"
      :key="link.route"
      :to="{ name: link.route, query: link.query }"
      :class="{ current: currentSection === link.route }"
      :aria-label="$t(link.title)"
      :aria-current="currentSection === link.route ? 'page' : undefined"
    >
      <v-icon :icon="link.icon" :size="mobile ? 24 : 21" />
      <span class="label">{{ $t(link.title) }}</span>
    </router-link>
    <v-menu
      v-if="adminLinks.length"
      class="rail-menu"
      :location="mobile ? 'top end' : 'bottom start'"
      width="236"
      offset="8"
      transition="rail-menu"
    >
      <template #activator="{ props }">
        <button v-bind="props" :class="{ current: isAdminSection }" :aria-label="$t('views.menu.administration')">
          <v-icon :icon="mdiCogOutline" :size="mobile ? 24 : 21" />
          <span class="long">{{ $t("views.menu.administration") }}</span>
          <span class="short">Admin</span>
          <v-icon class="rail-chevron" icon="$chevronDown" size="16" />
        </button>
      </template>
      <v-list role="menu" :aria-label="$t('views.menu.administration')">
        <router-link
          v-for="link in adminLinks"
          :key="link.route"
          :to="{ name: link.route }"
          role="menuitem"
          :aria-current="currentSection === link.route ? 'page' : undefined"
        >
          <v-icon :icon="link.icon" size="20" />
          {{ $t(link.title) }}
          <v-icon v-if="currentSection === link.route" icon="$check" size="17" />
        </router-link>
        <div class="version">v0.5.0</div> <!-- x-release-please-version -->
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
    mobile() {
      return this.$vuetify.display.width <= 760;
    },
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
nav :is(a, button):hover, nav button[aria-expanded="true"] { background: #dceef9 }
nav .current { color: #075579; background: #c5e9fc; font-weight: 900 }
.version {
  border-top: 1px solid var(--line);
  margin-top: 6px;
  padding: 9px 8px 3px;
  color: var(--muted);
  font-size: 12px;
}
.short { display: none }
@media (min-width: 1001px) {
  nav button { position: relative; padding-inline-end: 28px }
  .rail-chevron.v-icon { position: absolute; inset-inline-end: 8px }
}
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
    grid-auto-columns: 1fr;
    padding: 6px 8px calc(6px + env(safe-area-inset-bottom));
    gap: 2px;
    background: white;
    border-top: 1px solid var(--line);
  }
  .label, .short { display: none }
  nav a, nav button { padding: 6px 0 }
  nav .current { background: #e0f7f8 }
}
</style>
