<template>
  <MoreActions>
    <v-list-item
      v-if="$can('update', group)"
      :to="{ name: 'admin-groups-edit', params: { id: group.id } }"
    >
      <v-list-item-title>{{ $t("views.actions.edit") }}</v-list-item-title>
    </v-list-item>
    <ResourceActionButton
      v-if="$can('discard', group)"
      as-list
      :resource="group"
      :title="$t('views.actions.discard')"
      :message="$t('views.groups.discard.notice', { group: group.name })"
      action="discard"
    />
    <ResourceActionButton
      v-if="$can('undiscard', group)"
      as-list
      :resource="group"
      :title="$t('views.actions.undiscard')"
      :message="$t('views.groups.undiscard.notice', { group: group.name })"
      action="undiscard"
    />
    <ResourceActionButton
      v-if="$can('destroy', group)"
      as-list
      :resource="group"
      :title="$t('views.actions.destroy')"
      :message="$t('views.actions.destroy')"
      action="destroy"
    />
  </MoreActions>
</template>

<script>
export default {
  props: {
    group: {
      type: Object,
      required: true
    }
  }
};
</script>
