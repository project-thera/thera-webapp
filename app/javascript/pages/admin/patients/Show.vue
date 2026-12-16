<template>
  <Suspense :object="patient">
    <div v-if="patient">
      <router-link
        class="back-link"
        :to="{ name: 'admin-patients', query: $store.state.filters.adminPatients }"
      >
        <v-icon :icon="mdiArrowLeft" size="18" />
        Pacientes
      </router-link>

      <header class="page-head patient-head">
        <div class="patient-identity">
          <PersonAvatar :person="patient" :size="54" />
          <div>
            <h1>{{ patient.fullname || patient.username }}</h1>
            <p v-if="patient.email">{{ patient.email }}</p>
          </div>
        </div>
        <v-btn
          v-if="$can('addRoutine', patient)"
          color="primary"
          prepend-icon="$plus"
          :to="{ name: 'admin-patients-add-routine', params: { id: patient.id } }"
        >
          {{ $t("views.actions.addRoutine") }}
        </v-btn>
      </header>

      <ShowTabs :patient="patient" />
    </div>
  </Suspense>
</template>

<script>
import { mdiArrowLeft } from "@mdi/js";
import User from "@/resources/User";
import ShowTabs from "@/components/admin/patients/ShowTabs";

export default {
  components: {
    ShowTabs
  },
  data() {
    return {
      mdiArrowLeft,
      patient: null
    };
  },
  created() {
    User.find(this.$route.params.id).then(patient => {
      this.patient = patient;
    });
  }
};
</script>

<style scoped>
.back-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  gap: 6px;
  margin: -17px 0 14px;
  padding-right: 8px;
  color: var(--ocean);
  font-weight: 700;
  text-decoration: none;
}
.back-link:hover {
  text-decoration: underline;
}
.patient-head {
  gap: 16px;
  margin-bottom: 16px;
}
.patient-identity {
  display: flex;
  align-items: center;
  gap: 16px;
  min-width: 0;
  overflow-wrap: anywhere;
}
.patient-identity p {
  margin-top: 4px;
  color: var(--muted);
  font-size: 15px;
}
@media (max-width: 760px) {
  .patient-head {
    align-items: flex-start;
    flex-direction: column;
    margin-bottom: 10px;
  }
  .patient-identity {
    gap: 12px;
    max-width: 100%;
  }
}
</style>
