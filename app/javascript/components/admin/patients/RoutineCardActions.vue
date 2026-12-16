<template>
  <v-menu v-if="actions.length" location="bottom end">
    <template #activator="{ props }">
      <button
        v-bind="props"
        type="button"
        class="routine-actions"
        :aria-label="`Acciones de ${routine.name}`"
        title="Más acciones"
      >
        <v-icon :icon="mdiDotsHorizontal" size="20" />
      </button>
    </template>

    <v-list density="compact">
      <ResourceActionButton
        v-for="{ action, label } in actions"
        :key="action"
        as-list
        :resource="routine"
        :action="action"
        :title="$t(`views.actions.${label}`)"
        :message="
          $t(`views.routines.${action}.notice`, { routine: routine.toString() })
        "
      />
    </v-list>
  </v-menu>
</template>

<script>
import { mdiDotsHorizontal } from "@mdi/js";
import Routine from "@/resources/Routine";

export default {
  props: {
    routine: {
      type: Routine,
      required: true
    }
  },
  data() {
    return { mdiDotsHorizontal };
  },
  computed: {
    actions() {
      return [
        { action: "discard", label: "archive" },
        { action: "undiscard", label: "unarchive" },
        { action: "destroy", label: "destroy" }
      ].filter(({ action }) => this.$can(action, this.routine));
    }
  }
};
</script>

<style scoped>
.routine-actions {
  flex: none;
  width: 44px;
  height: 44px;
  border-radius: 10px;
  color: var(--muted);
}
.routine-actions:hover {
  background: var(--paper);
  color: var(--ocean);
}
@media (max-width: 760px) {
  .routine-actions {
    width: 36px;
  }
}
</style>
