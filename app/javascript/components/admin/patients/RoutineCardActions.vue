<template>
  <MoreActions>
    <ResourceActionButton
      v-if="$can('discard', routine)"
      as-list
      :resource="routine"
      :title="$t('views.actions.archive')"
      :message="
        $t('views.routines.discard.notice', {
          routine: routine.toString()
        })
      "
      action="discard"
    />

    <ResourceActionButton
      v-if="$can('undiscard', routine)"
      as-list
      :resource="routine"
      :title="$t('views.actions.unarchive')"
      :message="
        $t('views.routines.undiscard.notice', {
          routine: routine.toString()
        })
      "
      action="undiscard"
    />

    <ResourceActionButton
      v-if="$can('destroy', routine)"
      as-list
      :resource="routine"
      :title="$t('views.actions.destroy')"
      :message="
        $t('views.routines.destroy.notice', {
          routine: routine.toString()
        })
      "
      action="destroy"
    />
  </MoreActions>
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
