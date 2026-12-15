<template>
  <div v-if="exercise">
    <Teleport to="#page-title">Editar ejercicio {{ exercise }}</Teleport>
    <Form :exercise="exercise" />
  </div>
</template>

<script>
import Exercise from "@/resources/Exercise";
import Form from "@/components/admin/exercises/Form";

export default {
  components: {
    Form
  },
  data() {
    return {
      exercise: null
    };
  },
  created() {
    Exercise.find(this.$route.params.id).then(exercise => {
      this.exercise = exercise;
    });
  }
};
</script>
