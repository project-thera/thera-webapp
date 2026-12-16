<template>
  <v-app class="thera-admin">
    <Navbar />
    <v-main class="admin-main">
      <div class="admin-page">
        <router-view />
      </div>
    </v-main>
    <v-snackbar
      v-model="toastState.show"
      :color="toastState.color"
      location="bottom right"
      :timeout="5000"
    >
      {{ toastState.text }}
      <template #actions>
        <v-btn icon variant="text" aria-label="Cerrar" @click="toastState.show = false">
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

<style src="@/assets/stylesheets/admin.css"></style>
