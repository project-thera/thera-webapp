<template>
  <article>
    <h1 class="page-head">{{ patient ? "Nuevo paciente" : $t("views.users.new.title") }}</h1>
    <Form :key="patient" :patient="patient" />
  </article>
</template>

<script>
import Form from "@/components/admin/users/Form";

export default {
  components: {
    Form
  },
  computed: {
    patient() {
      return this.$route.query.patient === "true";
    }
  }
};
</script>
