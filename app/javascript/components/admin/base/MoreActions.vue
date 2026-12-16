<template>
  <v-menu>
    <template #activator="{ props }">
      <v-btn icon title="Más acciones" v-bind="props" @click.stop>
        <v-icon icon="$dotsVertical"></v-icon>
      </v-btn>
    </template>
    <v-list density="compact">
      <slot />
    </v-list>
  </v-menu>
</template>
