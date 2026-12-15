<template>
    <v-card class="d-flex pa-4 ma-2" variant="outlined" tile>
      <v-row>
        <v-col cols="12" md="8">
          <Field
            name="routineExerciseDescription"
            rules="required"
            v-model="attributes.exerciseId"
            v-slot="{ componentField, errors }"
          >
            <v-select
              v-bind="componentField"
              :items="exercises"
              :label="$t('attributes.routineExercise.exerciseId')"
              item-value="id"
              item-title="name"
              :error-messages="errors"
            />
          </Field>
        </v-col>

        <v-col cols="12" md="4">
          <Field
            name="repetitions"
            rules="required|min_value:1|integer"
            v-model="attributes.repetitions"
            v-slot="{ componentField, errors }"
          >
            <v-text-field
              v-bind="componentField"
              type="number"
              :label="$t('attributes.routineExercise.repetitions')"
              :error-messages="errors"
            />
          </Field>
        </v-col>
      </v-row>
      <slot />
    </v-card>
</template>

<script>
export default {
  props: {
    attributes: {
      type: Object,
      default: () => {}
    },
    exercises: {
      type: Array,
      default: () => []
    }
  }
};
</script>
