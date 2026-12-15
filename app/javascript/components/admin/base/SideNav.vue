<template>
  <div>
    <v-navigation-drawer v-model="isOpen" width="275" class="pt-16">
      <v-list nav>
        <v-list-item
          v-for="link in visibleLinks"
          :key="link.title"
          :to="{ name: link.route }"
        >
          <template #prepend>
            <v-icon :icon="link.icon" />
          </template>
          <v-list-item-title>{{ link.title }}</v-list-item-title>
        </v-list-item>
      </v-list>

      <v-divider />

      <v-list v-if="visibleAdminLinks.length > 0">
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
          <v-btn rounded variant="text" class="text-lowercase">v0.6.0</v-btn> <!-- x-release-please-version -->
          <v-btn icon class="float-right">
            <v-icon icon="$helpCircleOutline"></v-icon>
          </v-btn>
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
          icon: "$account",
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
</style>
