<template>
  <div>
    <v-tabs
      v-model="section"
      aria-label="Secciones del paciente"
      class="patient-tabs"
      height="44"
    >
      <v-tab
        v-for="item in ['Información', 'Rutinas', 'Seguimiento', 'Videos']"
        :key="item"
        :value="item"
      >
        {{ item }}
      </v-tab>
    </v-tabs>

    <div v-if="section === 'Rutinas'" class="routine-filter">
      <h2>Rutinas</h2>
      <div role="group" aria-label="Estado de las rutinas">
        <button
          v-for="status in ['Activas', 'Archivadas']"
          :key="status"
          type="button"
          :aria-pressed="tab === `Rutinas ${status}`"
          @click="tab = `Rutinas ${status}`"
        >
          {{ status }}
        </button>
      </div>
    </div>

    <v-window v-model="tab">
      <v-window-item
        v-for="(component, item) in tabToComponent"
        :key="item"
        :value="item"
        :class="{ 'panel pa-4': !item.startsWith('Rutinas ') }"
      >
        <component :is="component" :patient="patient" />
      </v-window-item>
    </v-window>
  </div>
</template>

<script>
import User from "@/resources/User";
import ActiveRoutinesTab from "./ActiveRoutinesTab";
import ArchivedRoutinesTab from "./ArchivedRoutinesTab";
import InformationTab from "./InformationTab";
import VideosTab from "./VideosTab";
import TrackingTab from "./TrackingTab";

export default {
  components: {
    ActiveRoutinesTab,
    ArchivedRoutinesTab,
    InformationTab,
    VideosTab,
    TrackingTab
  },
  props: {
    patient: {
      type: User,
      required: true
    }
  },
  data() {
    return {
      tabToComponent: {
        Información: "InformationTab",
        "Rutinas Activas": "ActiveRoutinesTab",
        "Rutinas Archivadas": "ArchivedRoutinesTab",
        Seguimiento: "TrackingTab",
        Videos: "VideosTab"
      }
    };
  },
  computed: {
    section: {
      get() {
        return this.tab.startsWith("Rutinas ") ? "Rutinas" : this.tab;
      },
      set(section) {
        this.tab = section === "Rutinas" ? "Rutinas Activas" : section;
      }
    },
    tab: {
      set(tab) {
        this.$router.replace({ query: { ...this.$route.query, tab } });
      },
      get() {
        const tab = this.$route.query.tab;
        return Object.keys(this.tabToComponent).includes(tab) ? tab : "Información";
      }
    }
  }
};
</script>

<style scoped>
.patient-tabs {
  margin-bottom: 16px;
  border-bottom: 1px solid var(--line);
  color: var(--muted);
}
.patient-tabs .v-tab {
  min-width: 0;
  padding: 0 14px;
  font-size: 14px;
  letter-spacing: normal;
  text-transform: none;
}
.patient-tabs .v-tab--selected {
  color: var(--ocean);
}
.routine-filter {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}
.routine-filter [role="group"] {
  display: flex;
  gap: 2px;
  background: #e7edf1;
  padding: 3px;
  border-radius: 12px;
}
.routine-filter button {
  min-height: 44px;
  padding: 0 16px;
  color: var(--muted);
  font-size: 14px;
  font-weight: 700;
  border-radius: 10px;
}
.routine-filter button[aria-pressed="true"] {
  background: white;
  color: var(--ocean);
  box-shadow: 0 1px 3px #243e481c;
}
@media (max-width: 760px) {
  .patient-tabs,
  .routine-filter {
    margin-bottom: 12px;
  }
  .patient-tabs .v-tab {
    padding: 0 8px;
    font-size: 13px;
  }
  .routine-filter button {
    padding: 0 11px;
  }
}
</style>
