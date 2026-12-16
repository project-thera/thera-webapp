<template>
  <div :aria-busy="loading">
    <div class="panel">
      <v-skeleton-loader v-if="loading" :type="`list-item-avatar-two-line@${perPage}`" />
      <div v-else-if="error" class="text-center py-12" role="alert">
        <p class="mb-4">No se pudieron cargar las rutinas.</p>
        <v-btn color="primary" @click="reload">Reintentar</v-btn>
      </div>
      <div v-else-if="!routines.length" class="text-center py-12">
        <h3>No hay rutinas {{ archived ? "archivadas" : "activas" }}</h3>
        <v-btn
          v-if="$can('addRoutine', patient)"
          class="mt-4"
          color="primary"
          :to="{ name: 'admin-patients-add-routine', params: { id: patient.id } }"
        >
          {{ $t("views.actions.addRoutine") }}
        </v-btn>
      </div>
      <template v-else>
        <RoutineCard
          v-for="(routine, index) in routines"
          :key="routine.id"
          :routine="routine"
          :initially-expanded="index === 0"
        />
      </template>
    </div>
    <v-pagination
      v-if="!loading && !error && pageCount > 1"
      class="mt-4"
      :model-value="page"
      :length="pageCount"
      @update:model-value="paginate"
    />
  </div>
</template>

<script>
import User from "@/resources/User";
import RoutineCard from "./RoutineCard";

export default {
  components: {
    RoutineCard
  },
  props: {
    archived: Boolean,
    patient: {
      type: User,
      required: true
    },
    loadRoutines: {
      type: Function,
      required: true
    },
    perPage: {
      type: Number,
      required: true
    },
    pageCount: {
      type: Number,
      required: true
    },
    routines: {
      type: Array,
      required: true
    },
    loading: {
      type: Boolean,
      required: true
    },
    error: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      page: 1
    };
  },
  mounted() {
    this.$bus.$on("update:resource", this.reload);
    this.reload();
  },
  beforeUnmount() {
    this.$bus.$off("update:resource", this.reload);
  },
  methods: {
    async reload() {
      await this.loadRoutines(this.page);
      // Archiving or deleting the last row can remove the current page.
      if (!this.error && this.page > this.pageCount) {
        this.page = Math.max(1, this.pageCount);
        if (this.pageCount) this.loadRoutines(this.page);
      }
    },
    paginate(pageNumber) {
      this.page = pageNumber;
      this.reload();
    }
  }
};
</script>
