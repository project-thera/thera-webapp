<template>
  <Form v-if="exercise" :title="`Editar ejercicio ${exercise}`" :exercise="exercise" />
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
