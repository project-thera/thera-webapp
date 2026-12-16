<template>
  <div>
    <v-navigation-drawer v-model="isOpen" width="275" class="pt-16">
      <v-list nav color="primary">
        <v-list-item
          v-for="link in visibleLinks"
          :key="link.title"
          :to="{ name: link.route }"
          :active="isCurrent(link)"
        >
          <template #prepend>
            <v-icon :icon="link.icon" />
          </template>
          <v-list-item-title>{{ link.title }}</v-list-item-title>
        </v-list-item>
      </v-list>

      <v-divider />

      <v-list v-if="visibleAdminLinks.length > 0" color="primary">
        <v-list-group>
          <template #activator="{ props }">
            <v-list-item v-bind="props">
              <template #prepend>
                <v-icon icon="$cogOutline" />
              </template>
              <v-list-item-title>
                {{ $t("views.menu.administration") }}
              </v-list-item-title>
            </v-list-item>
          </template>

          <v-list-item
            v-for="link in visibleAdminLinks"
            :key="link.title"
            :to="{ name: link.route }"
            :active="isCurrent(link)"
          >
            <template #prepend>
              <v-icon :icon="link.icon" />
            </template>
            <v-list-item-title>{{ link.title }}</v-list-item-title>
          </v-list-item>
        </v-list-group>
      </v-list>
      <v-divider />
      <template #append>
        <div class="px-5 py-1">
          <span class="version-label">v0.5.0</span> <!-- x-release-please-version -->
        </div>
      </template>
    </v-navigation-drawer>
  </div>
</template>

<script>
// import Logo from "@/assets/images/isologotipo_b_positivo";

export default {
  name: "SideNav",
  components: {},
  props: {
    drawer: {
      type: Boolean,
      required: true
    }
  },
  data() {
    return {
      // Logo,
      isOpen: null,
      links: [
        {
          icon: "$clipboardText",
          title: this.$t("views.menu.exercises"),
          route: "admin-exercises",
          if: this.$can("index", "Exercise")
        },
        {
          icon: "$account",
          title: this.$t("views.menu.patients"),
          route: "admin-patients",
          if: this.$can("index", "Patient")
        }
      ],
      adminLinks: [
        {
          icon: "$account",
          title: this.$t("views.menu.users"),
          route: "admin-users",
          if: this.$can("index", "User")
        },
        {
          icon: "$accountGroup",
          title: this.$t("views.menu.groups"),
          route: "admin-groups",
          if: this.$can("index", "Group")
        }
      ],
      title: this.$t("views.app.title")
    };
  },
  computed: {
    visibleLinks() {
      return this.links.filter(item => item.if);
    },
    visibleAdminLinks() {
      return this.adminLinks.filter(item => item.if);
    }
  },
  watch: {
    drawer() {
      this.isOpen = !this.isOpen;
    }
  },
  methods: {
    isCurrent(link) {
      const path = this.$route.path;
      if (link.route === "admin-patients") {
        return (
          path === "/" ||
          path === "/admin" ||
          path.startsWith("/admin/pacientes")
        );
      }
      if (link.route === "admin-exercises") {
        return path.startsWith("/admin/ejercicios");
      }
      if (link.route === "admin-users") {
        return path.startsWith("/admin/usuarios");
      }
      if (link.route === "admin-groups") {
        return path.startsWith("/admin/grupos");
      }
      return this.$route.name === link.route;
    }
  }
};
</script>

<style scoped>
.v-expansion-panel-content > .v-expansion-panel-content__wrap {
  padding: 0px;
}

.v-application .primary--text {
  color: inherit !important;
  background: inherit;
}

:deep(.v-list-item--active) {
  background: rgba(0, 177, 199, 0.12);
  border-radius: 999px;
  color: rgb(var(--v-theme-primary));
}

.version-label {
  color: rgba(0, 0, 0, 0.45);
  font-size: 0.75rem;
}

:deep(.v-list-item--active .v-list-item-title),
:deep(.v-list-item--active .v-icon) {
  color: rgb(var(--v-theme-primary));
}
</style>
