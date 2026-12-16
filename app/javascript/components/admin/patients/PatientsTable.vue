<template>
  <div>
    <v-col cols="12">
      <TableActions
        :resources="patients"
        route="admin-patients"
        :filters="$store.state.filters.adminPatients"
      >
        <template #actions>
          <AddButton
            v-if="$can('create', 'patient')"
            :to="{ name: 'admin-patients-new' }"
            :text="$t('views.patients.new.title')"
          />
        </template>
      </TableActions>
    </v-col>

    <v-col cols="12">
      <v-table>
        <thead>
          <tr>
            <th>{{ $t("attributes.user.fullname") }}</th>
            <th class="d-none d-md-table-cell">
              {{ $t("attributes.user.email") }}
            </th>
            <th class="d-none d-md-table-cell">
              {{ $t("attributes.user.lastSignInAt") }}
            </th>
            <th>{{ $t("attributes.user.supervisor") }}</th>
            <th class="d-none d-md-table-cell">
              {{ $t("attributes.user.updatedAt") }}
            </th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="patient in patients.toArray()"
            :key="patient.id"
            @click="
              $can('show', patient) &&
                $router.push({
                  name: 'admin-patients-show',
                  params: { id: patient.id }
                })
            "
          >
            <td>
              <v-icon v-if="patient.discarded" icon="$delete"></v-icon>
              {{ patient.fullname }}
            </td>
            <td class="d-none d-md-table-cell">
              {{ patient.email }}
            </td>
            <td class="d-none d-md-table-cell">
              {{ parseDate(patient.lastSignInAt) }}
            </td>
            <td>
              <template v-if="patient.supervisor()">
                {{ patient.supervisor() }}
              </template>
              <template v-else>
                <v-chip>Sin supervisor</v-chip>
              </template>
            </td>
            <td class="d-none d-md-table-cell text-no-wrap">
              {{ $minifyUpdatedAt(patient.updatedAt) }}
            </td>
            <td class="object-actions text-right">
              <ObjectActions :patient="patient" />
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-col>
  </div>
</template>

<script>
import ObjectActions from "@/components/admin/patients/ObjectActions";

export default {
  components: {
    ObjectActions
  },
  props: {
    patients: {
      type: Object,
      default: null
    }
  },
  data({ patients }) {
    return {
      selectedRows: [],
      patientsArray: patients.toArray()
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
