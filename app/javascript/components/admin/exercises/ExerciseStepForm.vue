<template>
    <v-card class="d-flex pa-4 ma-2" variant="outlined">
      <v-row>
        <v-col v-if="fields.includes('goal')" cols="12" md="6">
          <template v-if="goals">
            <Field name="goal" rules="required" v-model="attributes.goal" v-slot="{ componentField, errors }">
              <v-select
                v-bind="componentField"
                :items="goals"
                item-title="text"
                item-value="value"
                :label="$t('attributes.exerciseStep.goal')"
                :error-messages="errors"
              />
            </Field>
          </template>
          <template v-else>
            <Field name="goal" rules="required" v-model="attributes.goal" v-slot="{ componentField, errors }">
              <v-text-field
                v-bind="componentField"
                :label="$t('attributes.exerciseStep.goal')"
                :error-messages="errors"
              />
            </Field>
          </template>
        </v-col>

        <v-col v-if="fields.includes('time')" cols="12" md="6">
          <Field
            name="time"
            rules="required|min_value:1000|integer"
            v-model="attributes.time"
            v-slot="{ componentField, errors }"
          >
            <v-text-field
              v-bind="componentField"
              type="number"
              :label="$t('attributes.exerciseStep.time')"
              :error-messages="errors"
            />
          </Field>
        </v-col>

        <v-col v-if="fields.includes('image')" cols="12" md="6">
          <Field
            name="image"
            :rules="`mimes:${mimes}|size:40`"
            v-slot="{ validate, errors, componentField }"
          >
            <v-row>
              <v-col cols="8">
                <v-file-input
                  v-bind="componentField"
                  :accept="mimes"
                  :label="$t('attributes.exerciseStep.image')"
                  :error-messages="errors"
                  @update:model-value="
                    file => {
                      $setFileData(file, attributes, 'image', validate);
                    }
                  "
                />
              </v-col>
              <v-col cols="4">
                <template v-if="attributes.image">
                  <img style="height: 50px" :src="attributes.image" />
                </template>
              </v-col>
            </v-row>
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
    goals: {
      type: Array,
      default: () => []
    },
    fields: {
      type: Array,
      required: true
    }
  },
  data: () => {
    return {
      mimes: "image/png,image/jpeg,image/jpg",
      console: console
    };
  }
};
</script>
