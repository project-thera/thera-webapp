<template>
  <v-app>
    <Navbar />
    <v-main>
      <v-container fluid class="pa-4 pa-md-12">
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

// h1,
// h2 {
//   font-weight: 600;
// }
</style>
