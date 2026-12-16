<template>
  <section>
    <header class="page-head">
      <div class="d-flex align-center ga-2">
        <h1>{{ $t("views.patients.index.title") }}</h1>
        <span v-if="patients" class="count" aria-live="polite">{{ patients.meta().recordCount }}</span>
      </div>
      <AddButton
        v-if="$can('create', 'User')"
        :to="{ name: 'admin-users-new', query: { patient: 'true' } }"
        text="Nuevo paciente"
      />
    </header>
    <div class="panel directory" :aria-busy="loading">
      <div class="tools">
        <SearchInput
          route="admin-patients"
          placeholder="Buscar por nombre o correo"
          search-param="usernameOrEmailOrFullnameCont"
          :filters="filters"
          live
        />
        <button class="mine" role="switch" :aria-checked="ownPatients" @click="filter({ ownPatients: !ownPatients })">
          Mis pacientes
        </button>
        <v-menu>
          <template #activator="{ props }">
            <v-btn v-bind="props" variant="outlined" :prepend-icon="mdiTuneVariant">Ordenar</v-btn>
          </template>
          <v-list aria-label="Ordenar pacientes">
            <v-list-item
              v-for="(label, key) in orders"
              :key="key"
              :title="label"
              :append-icon="(filters.order || 'recent') === key ? '$check' : undefined"
              @click="filter({ order: key })"
            />
          </v-list>
        </v-menu>
      </div>
      <div v-if="error" class="empty" role="alert">
        <h2>No se pudieron cargar los pacientes</h2>
        <v-btn variant="text" @click="loadPatients">Reintentar</v-btn>
      </div>
      <v-skeleton-loader v-else-if="!patients" type="table" />
      <PatientsTable v-else-if="patients.toArray().length" :patients="patients" />
      <div v-else class="empty" role="status">
        <h2>No encontramos pacientes</h2>
        <v-btn variant="text" color="primary" @click="filter({ ownPatients: false, order: 'recent', usernameOrEmailOrFullnameCont: undefined })">
          Limpiar filtros
        </v-btn>
      </div>
    </div>
  </section>
</template>

<script>
import PatientsTable from "@/components/admin/patients/PatientsTable";
import UserResource from "@/resources/User";
import { mdiTuneVariant } from "@mdi/js";

export default {
  components: {
    PatientsTable
  },
  data() {
    return {
      mdiTuneVariant,
      patients: null,
      loading: false,
      error: false,
      requestId: 0,
      orders: {
        recent: "Actualización más reciente",
        name: "Nombre de A a Z",
        reverse: "Nombre de Z a A"
      }
    };
  },
  computed: {
    filters() {
      return this.$store.state.filters.adminPatients;
    },
    ownPatients() {
      const own = this.filters.ownPatients;
      return own == null ? this.$store.state.user.currentUser.hasGroup("Supervisor") : own === "true";
    }
  },
  watch: {
    "$route.query": "loadPatients"
  },
  created() {
    this.loadPatients();
  },
  mounted() {
    this.$bus.$on("update:resource", this.loadPatients);
  },
  beforeUnmount() {
    this.$bus.$off("update:resource", this.loadPatients);
  },
  methods: {
    filter(changes) {
      this.$router.push({ name: "admin-patients", query: { ...this.filters, ...changes, page: 1 } });
    },
    async loadPatients() {
      const request = ++this.requestId;
      this.loading = true;
      this.error = false;
      this.$store.dispatch("filters/add", {
        key: "adminPatients",
        filters: { page: 1, ...this.$route.query }
      });

      try {
        const patients = await UserResource.listPatients({ ...this.filters, ownPatients: this.ownPatients });
        if (request === this.requestId) this.patients = patients;
      } catch {
        if (request === this.requestId) this.error = true;
      } finally {
        if (request === this.requestId) this.loading = false;
      }
    }
  }
};
</script>

<style scoped>
.count { background: #e4ebef; color: #465c6a; font-weight: 700; border-radius: 7px; padding: 3px 8px }
.directory { overflow: hidden }
.tools { display: flex; align-items: center; gap: 12px; padding: 18px 24px }
.tools .search-input { flex: 1; margin-right: auto }
.tools .v-btn { border-color: #bfced5 }
.mine {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 0 10px;
  min-height: 44px;
  color: var(--muted);
  font-weight: 700;
}
.mine::before {
  content: "";
  width: 34px;
  height: 20px;
  background: radial-gradient(circle at 10px, white 7px, transparent 7.5px) #738895;
  border-radius: 10px;
}
.mine[aria-checked="true"] { color: var(--ocean) }
.mine[aria-checked="true"]::before { background-color: var(--ocean); transform: rotate(180deg) }
.empty { padding: 48px 12px; text-align: center }
@media (max-width: 760px) {
  .tools { padding: 14px; flex-wrap: wrap; gap: 8px; justify-content: space-between }
  .tools .search-input { flex: 0 0 100% }
  .mine { padding: 0 2px }
}
</style>
