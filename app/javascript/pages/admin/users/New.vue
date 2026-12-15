<template>
  <div>
    <article>
      <Teleport to="#page-title">{{ $t("views.users.new.title") }}</Teleport>
      <Form />
    </article>
  </div>
</template>

<script>
import Form from "@/components/admin/users/Form";

export default {
  components: {
    Form
  }
};
</script>
