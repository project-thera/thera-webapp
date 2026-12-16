<template>
  <div>
    <v-col cols="12">
      <TableActions
        :resources="users"
        route="admin-users"
        :filters="$store.state.filters.adminUsers"
      >
        <template #actions>
          <AddButton
            v-if="$can('create', 'User')"
            :to="{ name: 'admin-users-new' }"
            :text="$t('views.users.new.title')"
          />
        </template>
      </TableActions>
    </v-col>

    <v-col cols="12">
      <v-table>
        <thead>
          <tr>
            <th>{{ $t("attributes.user.username") }}</th>
            <th>{{ $t("attributes.user.fullname") }}</th>
            <th class="d-none d-md-table-cell">
              {{ $t("attributes.user.email") }}
            </th>
            <th class="d-none d-md-table-cell">
              {{ $t("attributes.user.lastSignInAt") }}
            </th>
            <th class="d-none d-md-table-cell">
              {{ $t("attributes.user.lastSignInIp") }}
            </th>
            <th class="d-none d-md-table-cell">
              {{ $t("attributes.user.updatedAt") }}
            </th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="user in users.toArray()"
            :key="user.id"
            @click="
              $can('show', user) &&
                $router.push({
                  name: 'users-show',
                  params: { id: user.id }
                })
            "
          >
            <td>
              <v-icon v-if="user.discarded" icon="$delete"></v-icon>
              {{ user.username }}
            </td>
            <td>
              {{ user.fullname }}
            </td>
            <td class="d-none d-md-table-cell">
              {{ user.email }}
            </td>
            <td class="d-none d-md-table-cell">
              {{ parseDate(user.lastSignInAt) }}
            </td>
            <td class="d-none d-md-table-cell">{{ user.lastSignInIp }}</td>
            <td class="d-none d-md-table-cell text-no-wrap">
              {{ $minifyUpdatedAt(user.updatedAt) }}
            </td>
            <td class="object-actions text-right">
              <ObjectActions :user="user" />
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-col>
  </div>
</template>

<script>
import ObjectActions from "@/components/admin/users/ObjectActions";

export default {
  components: {
    ObjectActions
  },
  props: {
    users: {
      type: Object,
      default: null
    }
  },
  data({ users }) {
    return {
      selectedRows: [],
      usersArray: users.toArray()
    };
  },
  mounted() {
    this.$bus.$on("toggle-select-all", allSelected =>
      allSelected ? this.selectAll() : (this.selectedRows = [])
    );
  },
  beforeUnmount() {
    this.$bus.$off("toggle-select-all");
  },
  methods: {
    selectAll() {
      this.selectedRows = this.groupsArray.map(group => group.id);
    },
    parseDate(date) {
      if (!date) return "";
      return this.$moment(date).format("DD/MM/YYYY hh:mm:ss");
    }
  }
};
</script>

<style lang="scss" scoped src="@/assets/stylesheets/table.scss"></style>
