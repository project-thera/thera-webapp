<template>
  <MoreActions>
    <v-list-item v-if="$can('update', user)" @click="edit">
      <v-list-item-title>{{ $t("views.actions.edit") }}</v-list-item-title>
    </v-list-item>
    <ResourceActionButton
      v-if="$can('discard', user)"
      as-list
      :resource="user"
      :title="$t('views.actions.discard')"
      :message="$t('views.users.discard.notice', { user: user.name })"
      action="discard"
    />
    <ResourceActionButton
      v-if="$can('undiscard', user)"
      as-list
      :resource="user"
      :title="$t('views.actions.undiscard')"
      :message="$t('views.users.undiscard.notice', { user: user.username })"
      action="undiscard"
    />
    <ResourceActionButton
      v-if="$can('destroy', user)"
      as-list
      :resource="user"
      :title="$t('views.actions.destroy')"
      :message="$t('views.users.destroy.notice', { user: user.name })"
      action="destroy"
    />
  </MoreActions>
</template>

<script>
export default {
  props: {
    user: {
      type: Object,
      required: true
    }
  },
  methods: {
    edit() {
      this.$router.push({
        name: "admin-users-edit",
        params: { id: this.user.id }
      });
    }
  }
};
</script>
