<template>
  <v-menu
    class="rail-menu account-menu"
    :location="$vuetify.display.width <= 760 ? 'bottom end' : 'top start'"
    width="236"
    offset="8"
    transition="rail-menu"
  >
    <template #activator="{ props }">
      <button v-bind="props" class="profile" :aria-label="accountName" :title="accountName">
        <PersonAvatar :person="currentUser" />
        <span class="identity">
          <strong>{{ accountName }}</strong>
          <small>{{ role }}</small>
        </span>
        <v-icon class="rail-chevron" icon="$chevronDown" size="16" />
      </button>
    </template>
    <v-list role="menu" :aria-label="accountName">
      <div class="account-summary">
        <PersonAvatar :person="currentUser" />
        <span class="identity">
          <strong>{{ accountName }}</strong>
          <small>{{ role }}</small>
        </span>
      </div>
      <a href="/users/sign_out" role="menuitem">
        <v-icon icon="$exitToApp" size="20" />
        {{ $t("views.actions.signOut") }}
      </a>
    </v-list>
  </v-menu>
</template>

<script>
export default {
  computed: {
    currentUser() {
      return this.$store.state.user.currentUser;
    },
    accountName() {
      return this.currentUser.fullname || this.currentUser.username;
    },
    role() {
      return this.currentUser.hasGroup("System Administrator") ? "Administración" : "Supervisión";
    }
  }
};
</script>

<style scoped>
.profile {
  flex: none;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 20px;
  background: white;
  border-top: 1px solid var(--line);
  text-align: left;
}
.profile:hover, .profile[aria-expanded="true"] { background: #f0fbfb }
.account-summary {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 7px 8px 13px;
  border-bottom: 1px solid var(--line);
  margin-bottom: 6px;
}
.profile .avatar, .account-summary .avatar { background: #184757; color: white }
.identity { min-width: 0 }
strong, small { display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis }
.account-summary strong { white-space: normal; overflow-wrap: anywhere }
small { font-size: 13px; color: var(--muted) }
@media (max-height: 730px), (max-width: 1000px) {
  .profile { margin-top: auto }
}
@media (max-width: 1000px) {
  .profile { justify-content: center }
  .profile .identity { display: none }
}
@media (max-width: 760px) {
  .profile { padding: 2px; background: none; border: 0; margin: 0; border-radius: 50% }
}
</style>
