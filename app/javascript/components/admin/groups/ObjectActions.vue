<template>
  <div>
    <div class="d-none d-md-block">
      <v-btn
        v-if="$can('update', group)"
        icon
        :aria-label="$t('views.actions.edit')"
        :title="$t('views.actions.edit')"
        :to="{ name: 'admin-groups-edit', params: { id: group.id } }"
        @click.stop
      >
        <v-icon icon="$pencil"></v-icon>
      </v-btn>

      <ResourceActionButton
        v-if="$can('discard', group)"
        :resource="group"
        :title="$t('views.actions.discard')"
        :message="$t('views.groups.discard.notice', { group: group.name })"
        action="discard"
      >
        <v-icon icon="$deleteOutline"></v-icon>
      </ResourceActionButton>

      <ResourceActionButton
        v-if="$can('undiscard', group)"
        :resource="group"
        :title="$t('views.actions.undiscard')"
        :message="$t('views.groups.undiscard.notice', { group: group.name })"
        action="undiscard"
      >
        <v-icon icon="$deleteRestore"></v-icon>
      </ResourceActionButton>

      <ResourceActionButton
        v-if="$can('destroy', group)"
        :resource="group"
        :title="$t('views.actions.destroy')"
        :message="$t('views.actions.destroy')"
        action="destroy"
      >
        <v-icon icon="$deleteForeverOutline"></v-icon>
      </ResourceActionButton>
    </div>

    <div class="d-md-none">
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
    </div>
  </div>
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
