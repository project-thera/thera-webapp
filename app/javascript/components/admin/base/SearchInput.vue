<template>
  <form class="search-input" role="search" @submit.prevent="submit">
    <button type="submit" aria-label="Buscar"><v-icon icon="$magnify" size="21" /></button>
    <input
      v-model="search"
      type="search"
      :aria-label="placeholder"
      :placeholder="placeholder"
      @input="schedule"
    />
    <button v-if="search" type="button" aria-label="Limpiar búsqueda" @click="clear">
      <v-icon icon="$close" size="19" />
    </button>
  </form>
</template>

<script>
import debounce from "lodash/debounce";

export default {
  props: {
    route: { type: String, required: true },
    searchParam: { type: String, required: true },
    placeholder: { type: String, required: true },
    filters: { type: Object, required: true },
    live: Boolean
  },
  data() {
    return { search: this.filters[this.searchParam] || "" };
  },
  watch: {
    filters() {
      this.delayedSearch.cancel();
      this.search = this.filters[this.searchParam] || "";
    }
  },
  created() {
    this.delayedSearch = debounce(this.submit, 300);
  },
  beforeUnmount() {
    this.delayedSearch.cancel();
  },
  methods: {
    schedule() {
      if (this.live) this.delayedSearch();
    },
    clear() {
      this.search = "";
      this.submit();
    },
    submit() {
      this.delayedSearch.cancel();
      const query = { ...this.filters, page: 1, [this.searchParam]: this.search.trim() || undefined };
      this.$router[this.live ? "replace" : "push"]({ name: this.route, query });
    }
  }
};
</script>

<style scoped>
.search-input {
  display: flex;
  align-items: center;
  min-width: 0;
  max-width: 390px;
  height: 44px;
  background: white;
  border: 1px solid var(--field);
  border-radius: 9px;
}
.search-input:focus-within { box-shadow: 0 0 0 2px var(--ocean) }
.search-input input { min-width: 0; flex: 1; height: 100%; padding-right: 8px; outline: none }
input::placeholder { color: #627380; opacity: 1 }
input::-webkit-search-cancel-button { display: none }
button { width: 44px; height: 44px; flex: none; color: var(--muted) }
@media (max-width: 760px) {
  .search-input { max-width: none; font-size: 16px }
}
</style>
