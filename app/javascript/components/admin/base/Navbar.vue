<template>
  <div>
    <v-app-bar>
      <v-app-bar-nav-icon
        class="d-lg-none"
        size="x-large"
        :ripple="false"
        icon="$menu"
        :title="$t('views.actions.menu')"
        @click="drawer = !drawer"
      />

      <span v-if="lgAndUp" class="brand-name">Thera</span>

      <div id="page-title" class="page-title"></div>

      <div id="search-input" class="search-slot"></div>

      <v-spacer />

      <UserMenu />
    </v-app-bar>

    <SideNav :drawer="drawer" />
  </div>
</template>

<script>
// import Logo from "@/assets/images/isologotipo_b_blanco.svg";

export default {
  name: "Navbar",
  data() {
    return {
      // Logo,
      drawer: false
    };
  },
  computed: {
    lgAndUp() {
      return this.$vuetify.display.lgAndUp;
    }
  }
};
</script>

<style lang="scss" scoped>
@import "@/assets/stylesheets/_variables.scss";
// @import '../../assets/styles/main.scss';

.v-app-bar {
  background-color: #fff !important;
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  color: rgba(0, 0, 0, 0.87);
  left: 0px !important;
  z-index: 7;
}

$header-height: 64px;

// header {
//   height: $header-height;
// }

:deep(.v-toolbar__content) {
  align-items: center;
  padding-bottom: 0;
  padding-top: 0;
}

.search-slot {
  display: flex;
  align-items: center;
  flex: 1 1 auto;
  max-width: 650px;
  min-width: 0;
  margin-left: 16px;
}

.brand-name {
  color: rgb(var(--v-theme-primary));
  font-size: 1.15rem;
  font-weight: 700;
  margin-left: 8px;
}

.page-title {
  color: rgba(0, 0, 0, 0.87);
  font-size: 1.05rem;
  font-weight: 600;
  margin-left: 16px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

:deep(#user-menu) {
  display: flex;
  align-items: center;
  height: 64px;
}

:deep(#user-menu .v-btn) {
  width: 48px;
  height: 48px;
}

.brand {
  width: 156px;
  height: 100%;
  padding-bottom: 8px;
}

.brand-logo {
  max-width: 140px;
  height: 62px;
}

:deep(.v-toolbar__content > .v-btn.v-btn--icon:first-child) {
  margin-left: -16px;
}

:deep(.v-toolbar__content > .v-btn.v-btn--icon:last-child) {
  margin-right: -16px;
}

:deep(.v-btn--icon:hover) {
  background-color: rgba(0, 0, 0, 0.3);
}

:deep(.v-btn--icon.v-btn--size-x-large) {
  height: 100%;
  //Los botones son cuadrados
  width: $header-height;
}
</style>
