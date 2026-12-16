<template>
  <MoreActions>
    <v-list-item v-if="$can('update', exercise)" @click="edit">
      <v-list-item-title>{{ $t("views.actions.edit") }}</v-list-item-title>
    </v-list-item>
    <ResourceActionButton
      v-if="$can('discard', exercise)"
      as-list
      :resource="exercise"
      :title="$t('views.actions.discard')"
      :message="
        $t('views.exercises.discard.notice', { exercise: exercise.name })
      "
      action="discard"
    />
    <ResourceActionButton
      v-if="$can('undiscard', exercise)"
      as-list
      :resource="exercise"
      :title="$t('views.actions.undiscard')"
      :message="
        $t('views.exercise.undiscard.notice', { exercise: exercise.name })
      "
      action="undiscard"
    />
    <ResourceActionButton
      v-if="$can('destroy', exercise)"
      as-list
      :resource="exercise"
      :title="$t('views.actions.destroy')"
      :message="
        $t('views.exercises.destroy.notice', { exercise: exercise.name })
      "
      action="destroy"
    />
  </MoreActions>
</template>

<script>
export default {
  props: {
    exercise: {
      type: Object,
      required: true
    }
  },
  methods: {
    edit() {
      this.$router.push({
        name: "admin-exercises-edit",
        params: { id: this.exercise.id }
      });
    }
  }
};
</script>
