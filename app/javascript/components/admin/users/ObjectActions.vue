<template>
  <div>
    <div class="d-none d-md-block">
      <v-btn
        v-if="$can('update', user)"
        icon
        :aria-label="$t('views.actions.edit')"
        :title="$t('views.actions.edit')"
        @click.stop="edit"
      >
        <v-icon icon="$pencil"></v-icon>
      </v-btn>

      <ResourceActionButton
        v-if="$can('discard', user)"
        :resource="user"
        :title="$t('views.actions.discard')"
        :message="$t('views.users.discard.notice', { user: user.name })"
        action="discard"
      >
        <v-icon icon="$delete"></v-icon>
      </ResourceActionButton>

      <ResourceActionButton
        v-if="$can('undiscard', user)"
        :resource="user"
        :title="$t('views.actions.undiscard')"
        :message="$t('views.users.undiscard.notice', { user: user.username })"
        action="undiscard"
      >
        <v-icon icon="$deleteRestore"></v-icon>
      </ResourceActionButton>

      <ResourceActionButton
        v-if="$can('destroy', user)"
        :resource="user"
        :title="$t('views.actions.destroy')"
        :message="$t('views.users.destroy.notice', { user: user.name })"
        action="destroy"
      >
        <v-icon icon="$deleteForever"></v-icon>
      </ResourceActionButton>
    </div>

    <div class="d-md-none">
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
    </div>
  </div>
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
