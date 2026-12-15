<template>
  <RoutinesCards
    :load-routines="loadRoutines"
    v-bind="$data"
    :patient="patient"
    :loading="loading"
  />
</template>

<script>
import User from "@/resources/User";
import RoutinesCards from "./RoutinesCards";

export default {
  components: {
    RoutinesCards
  },
  props: {
    patient: {
      type: User,
      required: true
    }
  },
  data() {
    return {
      routines: [],
      perPage: 4,
      pageCount: 1,
      loading: true,
      error: false
    };
  },
  methods: {
    async loadRoutines(pageNumber) {
      this.loading = true;
      this.error = false;

      try {
        const routineCollection = await this.patient
          .routines()
          .includes({ routineExercises: ["exercise"] })
          .where({ discarded: true })
          .order({ updatedAt: "desc" })
          .page(pageNumber)
          .perPage(this.perPage)
          .all();

        this.routines = routineCollection.toArray();
        this.pageCount = Math.ceil(
          routineCollection.meta().recordCount / this.perPage
        );
      } catch (e) {
        this.routines = [];
        this.error = true;
      } finally {
        this.loading = false;
      }
    }
  }
};
</script>
