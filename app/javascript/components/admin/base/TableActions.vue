<template>
  <div class="table-actions">
    <slot name="actions" />
    <template v-if="recordCount">
      <span aria-live="polite">{{ startItem }}–{{ endItem }} de {{ recordCount }} {{ label }}</span>
      <div class="pager">
        <v-btn
          icon="$chevronLeft"
          variant="text"
          aria-label="Página anterior"
          :disabled="currentPage <= 1"
          @click="goToPage(currentPage - 1)"
        />
        <v-menu v-model="jumpOpen" :close-on-content-click="false">
          <template #activator="{ props }">
            <button
              v-bind="props"
              title="Ir a la página"
              :aria-label="`Página ${currentPage} de ${totalPages}. Ir a la página`"
              :disabled="totalPages === 1"
              @click="page = currentPage"
            >{{ currentPage }} / {{ totalPages }}</button>
          </template>
          <form class="panel jump" @submit.prevent="goToPage(page)">
            <label>Página <input v-model.number="page" type="number" min="1" :max="totalPages" required /></label>
            <v-btn color="primary" type="submit">Ir</v-btn>
          </form>
        </v-menu>
        <v-btn
          icon="$chevronRight"
          variant="text"
          aria-label="Página siguiente"
          :disabled="currentPage >= totalPages"
          @click="goToPage(currentPage + 1)"
        />
      </div>
    </template>
    <span v-else role="status">No se han encontrado resultados</span>
  </div>
</template>

<script>
import { PAGE_SIZE } from "@/resources/BaseResource";

export default {
  props: {
    route: { type: String, required: true },
    filters: { type: Object, required: true },
    resources: { type: Object, required: true },
    label: { type: String, default: "registros" }
  },
  data() {
    return { page: 1, jumpOpen: false };
  },
  computed: {
    currentPage() {
      return this.filters.page;
    },
    recordCount() {
      return this.resources.meta().recordCount;
    },
    totalPages() {
      return Math.ceil(this.recordCount / PAGE_SIZE);
    },
    startItem() {
      return (this.currentPage - 1) * PAGE_SIZE + 1;
    },
    endItem() {
      return Math.min(this.currentPage * PAGE_SIZE, this.recordCount);
    }
  },
  methods: {
    goToPage(page) {
      this.jumpOpen = false;
      this.$router.push({ name: this.route, query: { ...this.filters, page } });
    }
  }
};
</script>

<style scoped>
.table-actions, .pager, .jump { display: flex; gap: 8px; align-items: center }
.table-actions {
  justify-content: space-between;
  flex-wrap: wrap;
  color: var(--muted);
  font-size: 14px;
  padding-block: 6px;
}
.pager button { color: var(--ink); min-height: 44px; font-weight: 700 }
.jump { padding: 14px; box-shadow: 0 8px 26px #12394920 }
.jump input { border: 1px solid var(--field); width: 72px; height: 44px; border-radius: 9px; padding: 6px }
@media (max-width: 760px) {
  .pager { gap: 3px }
}
@media (max-width: 340px) {
  .table-actions { column-gap: 4px; font-size: 13px }
}
</style>
