<template>
  <div>
    <article>
      <Teleport to="#page-title">{{ $t("views.exercises.new.title") }}</Teleport>
      <Form />
    </article>
  </div>
</template>

<script>
import Form from "@/components/admin/exercises/Form";

export default {
  components: {
    Form
  }
};
</script>
