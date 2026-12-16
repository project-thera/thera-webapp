<template>
  <div>
    <v-container v-if="loading">
      <v-row>
        <v-col v-for="i in 12 / colSize" :key="i" cols="12" :lg="colSize">
          <v-skeleton-loader type="card" />
        </v-col>
      </v-row>
    </v-container>
    <v-container v-else>
      <v-row>
        <v-col
          v-for="patientVideo in patientVideos"
          :key="patientVideo.id"
          cols="12"
          :lg="colSize"
        >
          <video v-if="$can('show', patientVideo)" height="320" controls>
            <source :src="patientVideo.links().video" />
          </video>
        </v-col>
      </v-row>

      <v-row v-if="error">
        <v-col>
          <p class="mb-4">No se pudieron cargar los videos.</p>
          <v-btn color="primary" @click="loadPatientVideos(page)">
            Reintentar
          </v-btn>
        </v-col>
      </v-row>

      <v-row v-else-if="patientVideos.length == 0">
        <v-col class="text-center py-12">
          <p>{{ $t("views.commons.emptyList") }}</p>
        </v-col>
      </v-row>

      <div v-if="!error">
        <v-pagination
          v-model="page"
          :length="pageCount"
          @update:model-value="paginate"
        />
      </div>
    </v-container>
  </div>
</template>
<script>
import User from "@/resources/User";

export default {
  props: {
    patient: {
      type: User,
      required: true
    }
  },
  data() {
    const colSize = 2;
    const perPage = 6;

    return {
      patientVideos: [],
      pageCount: 1,
      page: 1,
      loading: true,
      error: false,
      perPage,
      colSize
    };
  },
  mounted() {
    this.$bus.$on("update:resource", () => this.loadPatientVideos(this.page));
  },
  beforeUnmount() {
    this.$bus.$off("update:resource");
  },
  async created() {
    this.loadPatientVideos(this.page);
  },
  methods: {
    async loadPatientVideos(pageNumber) {
      this.loading = true;
      this.error = false;

      try {
        const videoPatientsCollection = await this.patient
          .patientVideos()
          .page(pageNumber)
          .perPage(this.perPage)
          .all();

        this.patientVideos = videoPatientsCollection.toArray();
        this.pageCount = Math.ceil(
          videoPatientsCollection.meta().recordCount / this.perPage
        );
      } catch (e) {
        this.patientVideos = [];
        this.error = true;
      } finally {
        this.loading = false;
      }
    },
    paginate(pageNumber) {
      this.page = pageNumber;

      this.loadPatientVideos(pageNumber);
    }
  }
};
</script>
