<template>
  <div>
    <Teleport to="#search-input">
      <SearchInput
        route="admin-patients"
        :placeholder="$t('views.patients.index.search')"
        search-param="usernameOrEmailOrFullnameCont"
        :filters="$store.state.filters.adminPatients"
      />
    </Teleport>

    <h1 class="pb-4">
      {{ $t("views.patients.index.title") }}
    </h1>

    <v-row no-gutters>
      <SkeletonSuspense :object="patients">
        <v-switch
          v-model="ownPatients"
          label="Mostrar solo mis pacientes"
          @change="loadPatients"
        />
        <PatientsTable :patients="patients" />
      </SkeletonSuspense>
    </v-row>
  </div>
</template>

<script>
import PatientsTable from "@/components/admin/patients/PatientsTable";
import UserResource from "@/resources/User";

export default {
  components: {
    PatientsTable
  },
  data: ({
    $store: {
      state: {
        user: { currentUser }
      }
    }
  }) => {
    return {
      patients: null,
      ownPatients: currentUser.hasGroup("Supervisor")
    };
  },
  watch: {
    $route: "loadPatients"
  },
  created() {
    this.loadPatients();
  },
  mounted() {
    this.$bus.$on("update:resource", () => this.loadPatients());
  },
  beforeUnmount() {
    this.$bus.$off("update:resource");
  },
  methods: {
    async loadPatients() {
      this.$store.dispatch("filters/add", {
        key: "adminPatients",
        filters: this.$route.query
      });

      const filters = {
        ...this.$store.state.filters.adminPatients,
        ownPatients: this.ownPatients
      };

      this.patients = await UserResource.listPatients(filters);
    }
  }
};
</script>
