<template>
  <v-btn tile variant="text" title="Cancelar" :to="to">
    {{ $t("views.actions.cancel") }}
  </v-btn>
</template>

<script>
export default {
  props: {
    to: {
      type: [String, Object],
      required: true
    }
  }
};
</script>
