<template>
  <div class="search-input">
    <v-text-field
      v-model="search"
      variant="outlined"
      density="compact"
      hide-details
      single-line
      bg-color="white"
      :placeholder="placeholder"
      :title="searchHint"
      :aria-label="searchHint"
      @click:clear="onClear"
      @keyup.enter="onSearch"
    >
      <template #prepend-inner>
        <v-btn
          icon
          size="small"
          variant="text"
          :aria-label="searchHint"
          :title="searchHint"
          @click.stop="onSearch"
        >
          <v-icon icon="$magnify" />
        </v-btn>
      </template>
      <template #append>
        <v-btn v-if="showClear" icon size="small" @click="onClear">
          <v-icon size="large" icon="$close"></v-icon>
        </v-btn>
        <slot name="append" />
        <template v-if="$slots.default">
          <FilterMenu v-if="smAndUp" :show-badge="showBadge">
            <slot />
          </FilterMenu>
          <FilterModal v-if="!smAndUp" :show-badge="showBadge">
            <slot />
          </FilterModal>
        </template>
      </template>
    </v-text-field>
  </div>
</template>

<script>
export default {
  props: {
    route: {
      type: String,
      required: true
    },
    searchParam: {
      type: String,
      default: "search"
    },
    placeholder: {
      type: String,
      default: "Buscar"
    },
    filters: {
      type: Object,
      required: true
    }
  },
  data({ filters, searchParam }) {
    return {
      search: filters[searchParam]
    };
  },
  computed: {
    showBadge() {
      return (
        Object.entries(this.filters).filter(
          ([key, value]) =>
            key != "page" &&
            key != this.searchParam &&
            value != null &&
            value != ""
        ).length > 0
      );
    },
    showClear() {
      return (
        this.filters[this.searchParam] && this.filters[this.searchParam] != null
      );
    },
    smAndUp() {
      return this.$vuetify.display.smAndUp;
    },
    searchHint() {
      return "Presione Enter para buscar";
    }
  },
  watch: {
    route: function() {
      this.search = this.filters[this.searchParam];
    }
  },
  methods: {
    onSearch() {
      this.$router.push({
        name: this.route,
        query: { [this.searchParam]: this.search }
      });
    },
    onClear() {
      this.$router.push({
        name: this.route,
        query: { _clear: true }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.search-input {
  width: 100%;
  max-width: 650px;
}

.col {
  padding-top: 2px !important;
}
</style>
