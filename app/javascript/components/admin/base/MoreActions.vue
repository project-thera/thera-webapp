<template>
  <v-menu>
    <template #activator="{ props }">
      <v-btn icon variant="text" title="Más acciones" aria-label="Más acciones" v-bind="props" @click.stop>
        <v-icon :icon="mdiDotsHorizontal" size="21" />
      </v-btn>
    </template>
    <v-list density="compact">
      <slot />
    </v-list>
  </v-menu>
</template>

<script setup>
import { mdiDotsHorizontal } from "@mdi/js";
</script>
