<template>
  <div>
    <v-col cols="12">
      <TableActions
        :resources="groups"
        route="admin-groups"
        :filters="this.$store.state.filters.adminGroups"
      >
        <template #actions>
          <AddButton
            v-if="$can('create', 'Group')"
            :to="{ name: 'admin-groups-new' }"
            :text="$t('views.groups.new.title')"
          />
        </template>
      </TableActions>
    </v-col>

    <v-col cols="12">
      <v-table>
        <thead>
          <tr>
            <th>id</th>
            <th>{{ $t("attributes.group.name") }}</th>
            <th class="d-none d-md-table-cell">
              {{ $t("attributes.user.updatedAt") }}
            </th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="group in groups.toArray()"
            :key="group.id"
            @click="
              $can('show', group) &&
                $router.push({
                  name: 'groups-show',
                  params: { id: group.id },
                })
            "
          >
            <!-- <td>
              <input
                v-model="selectedRows"
                type="checkbox"
                :checked="selectedRows.includes(law.id)"
                :value="law.id"
              >
            </td> -->
            <td>#{{ group.id }}</td>
            <td>
              <v-icon v-if="group.discarded" icon="$delete"></v-icon>
              {{ group.name }}
            </td>
            <td class="d-none d-md-table-cell text-no-wrap">
              {{ $minifyUpdatedAt(group.updatedAt) }}
            </td>
            <td class="object-actions text-right">
              <ObjectActions :group="group" />
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-col>
  </div>
</template>

<script>
import ObjectActions from "@/components/admin/groups/ObjectActions";

export default {
  components: {
    ObjectActions,
  },
  props: {
    groups: {
      type: Object,
      default: null,
    },
  },
  data({ groups }) {
    return {
      selectedRows: [],
      groupsArray: groups.toArray(),
    };
  },
  mounted() {
    this.$bus.$on("toggle-select-all", (allSelected) =>
      allSelected ? this.selectAll() : (this.selectedRows = [])
    );
  },
  beforeUnmount() {
    this.$bus.$off("toggle-select-all");
  },
  methods: {
    selectAll() {
      this.selectedRows = this.groupsArray.map((group) => group.id);
    },
  },
};
</script>

<style lang="scss" scoped src="@/assets/stylesheets/table.scss"></style>
