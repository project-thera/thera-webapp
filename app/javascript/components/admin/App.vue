<template>
  <v-app>
    <Navbar />
    <v-main class="admin-main">
      <v-container fluid class="admin-page pa-6">
        <router-view />
      </v-container>
    </v-main>
    <v-snackbar
      v-model="toastState.show"
      :color="toastState.color"
      location="bottom right"
      :timeout="5000"
    >
      {{ toastState.text }}
      <template #actions>
        <v-btn icon variant="text" @click="toastState.show = false">
          <v-icon icon="$close" />
        </v-btn>
      </template>
    </v-snackbar>
  </v-app>
</template>

<script>
import { toastState } from "@/plugins/globals";

export default {
  name: "App",
  data() {
    return { toastState };
  }
};
</script>

<style lang="scss" scoped>
@import "@/assets/stylesheets/_variables.scss";

.v-application {
  font-family: $primary-font-family;
}

.admin-main {
  background: #f6f7f9;
}

.admin-page {
  max-width: 1100px;
  margin-inline: auto;
}

// h1,
// h2 {
//   font-weight: 600;
// }
</style>
