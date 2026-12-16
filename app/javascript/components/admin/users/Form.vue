<template>
  <div>
    <Form ref="form" v-slot="{ handleSubmit }">
      <v-form @submit.prevent="handleSubmit(onSubmit)">
        <v-card variant="outlined" rounded="lg" class="pa-6">
        <v-container fluid>
          <v-row no-gutters>
            <v-col cols="12">
              <Field name="username" v-model="object.username" v-slot="{ componentField, errors }">
                <v-text-field
                  v-bind="componentField"
                  :label="$t('attributes.user.username')"
                  required
                  :error-messages="errors"
                />
              </Field>
            </v-col>
            <v-col cols="12">
              <Field name="fullname" v-model="object.fullname" v-slot="{ componentField, errors }">
                <v-text-field
                  v-bind="componentField"
                  :label="$t('attributes.user.fullname')"
                  :error-messages="errors"
                />
              </Field>
            </v-col>
            <v-col cols="12">
              <Field name="email" v-model="object.email" rules="email" v-slot="{ componentField, errors }">
                <v-text-field
                  v-bind="componentField"
                  :label="$t('attributes.user.email')"
                  :error-messages="errors"
                />
              </Field>
            </v-col>
          </v-row>
          <v-row>
            <v-col cols="12">
              <Field name="groupIds" v-model="object.groupIds" v-slot="{ componentField, errors }">
                <v-select
                  v-bind="componentField"
                  :items="groups"
                  :label="$t('attributes.user.groups')"
                  item-value="id"
                  item-title="name"
                  required
                  variant="outlined"
                  chips
                  multiple
                  :error-messages="errors"
                />
              </Field>
            </v-col>
          </v-row>
          <v-row>
            <v-col cols="12">
              <SaveButton />
              <DiscardButton to="/admin/usuarios" />
            </v-col>
          </v-row>
        </v-container>
        </v-card>
      </v-form>
    </Form>
  </div>
</template>

<script>
import Group from "@/resources/Group";
import User from "@/resources/User";

export default {
  props: {
    user: {
      type: User,
      default: () => User.build()
    }
  },
  data: ({ user }) => {
    return {
      object: user.attributes(),
      groups: []
    };
  },
  created() {
    this.loadGroups();
  },
  methods: {
    async loadGroups() {
      const groups = await Group.all();
      this.groups = groups.toArray();
    },
    async onSubmit() {
      const { valid } = await this.$refs.form.validate();
      if (valid) {
        this.user.assignAttributes(this.object);
        try {
          await this.user.save();
          this.$router.push({ name: "admin-users" });
          this.$toasted.success(
            this.$t("views.users.create.notice", { user: this.user.username })
          );
        } catch {
          this.$refs.form.setErrors(this.user.getErrors());
        }
      }
    }
  }
};
</script>
