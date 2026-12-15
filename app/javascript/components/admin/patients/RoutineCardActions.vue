<template>
  <v-card-actions>
    <ResourceActionButton
      v-if="$can('discard', routine)"
      :resource="routine"
      :title="$t('views.actions.archive')"
      :message="
        $t('views.routines.discard.notice', {
          routine: routine.toString()
        })
      "
      action="discard"
    >
      <v-icon icon="$archiveArrowDown"></v-icon>
    </ResourceActionButton>

    <ResourceActionButton
      v-if="$can('undiscard', routine)"
      :resource="routine"
      :title="$t('views.actions.unarchive')"
      :message="
        $t('views.routines.undiscard.notice', {
          routine: routine.toString()
        })
      "
      action="undiscard"
    >
      <v-icon icon="$archiveArrowUp"></v-icon>
    </ResourceActionButton>

    <ResourceActionButton
      v-if="$can('destroy', routine)"
      :resource="routine"
      :title="$t('views.actions.destroy')"
      :message="
        $t('views.routines.destroy.notice', {
          routine: routine.toString()
        })
      "
      action="destroy"
    >
      <v-icon icon="$deleteForever"></v-icon>
    </ResourceActionButton>
  </v-card-actions>
</template>

<script>
import Routine from "@/resources/Routine";

export default {
  props: {
    routine: {
      type: Routine,
      required: true
    }
  }
};
</script>
