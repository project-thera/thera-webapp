<template>
  <div>
    <VeeForm v-slot="{ isSubmitting }" @submit="onSubmit">
      <v-card variant="outlined" rounded="lg" class="pa-4 pa-md-6">
        <v-container fluid class="pa-0">
          <v-row no-gutters>
            <v-col cols="12">
              <Field name="username" rules="required" v-model="object.username" v-slot="{ componentField, errors }">
                <v-text-field
                  v-bind="componentField"
                  :label="$t('attributes.user.username')"
                  required
                  :error-messages="errors"
                />
              </Field>
            </v-col>
            <v-col cols="12">
              <Field name="fullname" rules="required" v-model="object.fullname" v-slot="{ componentField, errors }">
                <v-text-field
                  v-bind="componentField"
                  :label="$t('attributes.user.fullname')"
                  :error-messages="errors"
                />
              </Field>
            </v-col>
            <v-col cols="12">
              <Field name="email" v-model="object.email" rules="required|email" v-slot="{ componentField, errors }">
                <v-text-field
                  v-bind="componentField"
                  :label="$t('attributes.user.email')"
                  :error-messages="errors"
                />
              </Field>
            </v-col>
          </v-row>
          <v-row v-if="!patient" no-gutters>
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
          <v-row no-gutters>
            <v-col cols="12">
              <p v-if="groupError" role="alert" class="text-error">No se pudieron cargar los grupos.</p>
              <p v-if="saveError" role="alert" class="text-error">{{ saveError }}</p>
              <SaveButton :loading="isSubmitting" :disabled="groupError || (patient && !object.groupIds?.length)" />
              <DiscardButton :to="returnRoute" />
            </v-col>
          </v-row>
        </v-container>
      </v-card>
    </VeeForm>
  </div>
</template>

<script>
import { Form as VeeForm } from "vee-validate";
import Group from "@/resources/Group";
import User from "@/resources/User";

export default {
  components: { VeeForm },
  props: {
    patient: Boolean,
    user: {
      type: User,
      default: () => User.build()
    }
  },
  computed: {
    returnRoute() {
      return this.patient
        ? { name: "admin-patients", query: this.$store.state.filters.adminPatients }
        : { name: "admin-users" };
    }
  },
  data: ({ user }) => {
    return {
      object: user.attributes(),
      groupError: false,
      saveError: "",
      groups: []
    };
  },
  created() {
    this.loadGroups();
  },
  methods: {
    async loadGroups() {
      try {
        const groups = await Group.all();
        this.groups = groups.toArray();
        if (this.patient) {
          const group = this.groups.find(item => item.name === "Patient");
          if (group) this.object.groupIds = [group.id];
          else this.groupError = true;
        }
      } catch {
        this.groupError = true;
      }
    },
    async onSubmit(values, { setErrors }) {
      if (this.groupError || (this.patient && !this.object.groupIds?.length)) return;
      this.saveError = "";
      this.user.assignAttributes({ ...this.object, ...values });
      try {
        await this.user.save();
        this.$router.push(this.returnRoute);
        this.$toasted.success(
          this.$t("views.users.create.notice", { user: this.user.username })
        );
      } catch {
        const errors = this.user.getErrors();
        setErrors(errors);
        if (!Object.keys(values).some(key => errors[key])) {
          this.saveError = this.user.getErrorsAsString() || "No se pudo guardar el usuario.";
        }
      }
    }
  }
};
</script>
