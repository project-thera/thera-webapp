<template>
  <v-menu location="bottom end">
    <template #activator="{ props }">
      <button v-bind="props" class="profile" :aria-label="accountName" :title="accountName">
        <PersonAvatar :person="currentUser" />
        <span class="identity">
          <strong>{{ accountName }}</strong>
          <small>{{ role }}</small>
        </span>
      </button>
    </template>
    <v-list>
      <v-list-item :title="accountName" :subtitle="role" />
      <v-list-item href="/users/sign_out" prepend-icon="$exitToApp" :title="$t('views.actions.signOut')" />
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
.profile:hover { background: #f0fbfb }
.profile .avatar { background: #184757; color: white }
.identity { min-width: 0 }
strong, small { display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis }
small { font-size: 13px; color: var(--muted) }
@media (max-height: 730px), (max-width: 1000px) {
  .profile { margin-top: auto }
}
@media (max-width: 1000px) {
  .profile { justify-content: center }
  .identity { display: none }
}
@media (max-width: 760px) {
  .profile { padding: 2px; background: none; border: 0; margin: 0 }
}
</style>
