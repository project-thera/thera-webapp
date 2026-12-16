<template>
  <div>
    <v-col cols="12">
      <TableActions
        :resources="exercises"
        route="admin-exercises"
        :filters="$store.state.filters.adminExercises"
      >
        <template #actions>
          <AddButton
            v-if="$can('create', 'Exercise')"
            :to="{ name: 'admin-exercises-new' }"
            :text="$t('views.exercises.new.title')"
          />
        </template>
      </TableActions>
    </v-col>

    <v-col cols="12">
      <v-table>
        <thead>
          <tr>
            <th>{{ $t("attributes.exercise.name") }}</th>
            <th class="d-none d-md-table-cell">
              {{ $t("attributes.exercise.exerciseType") }}
            </th>
            <th class="d-none d-md-table-cell">
              {{ $t("attributes.exercise.description") }}
            </th>
            <th class="d-none d-md-table-cell">
              {{ $t("attributes.user.updatedAt") }}
            </th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="exercise in exercises.toArray()"
            :key="exercise.id"
            @click="
              $can('show', exercise) &&
                $router.push({
                  name: 'exercises-show',
                  params: { id: exercise.id }
                })
            "
          >
            <td>
              <v-icon v-if="exercise.discarded" icon="$delete"></v-icon>
              {{ exercise.name }}
            </td>
            <td class="d-none d-md-table-cell">
              {{ $serverParameters.exercise_types[exercise.exerciseType] }}
            </td>
            <td class="d-none d-md-table-cell">
              {{ exercise.description }}
            </td>
            <td class="d-none d-md-table-cell text-no-wrap">
              {{ $minifyUpdatedAt(exercise.updatedAt) }}
            </td>
            <td class="object-actions text-right">
              <ObjectActions :exercise="exercise" />
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-col>
  </div>
</template>

<script>
import ObjectActions from "@/components/admin/exercises/ObjectActions";

export default {
  components: {
    ObjectActions
  },
  props: {
    exercises: {
      type: Object,
      default: null
    }
  },
  data({ exercises }) {
    return {
      selectedRows: [],
      exercisesArray: exercises.toArray()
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
      this.selectedRows = this.exercisesArray.map(exercise => exercise.id);
    },
    parseDate(date) {
      if (!date) return "";
      return this.$moment(date).format("DD/MM/YYYY hh:mm:ss");
    }
  }
};
</script>

<style lang="scss" scoped src="@/assets/stylesheets/table.scss"></style>
