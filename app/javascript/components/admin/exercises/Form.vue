<template>
  <Form ref="form" v-slot="{ handleSubmit }">
    <v-form @submit.prevent="handleSubmit(onSubmit)">
      <v-card variant="outlined" rounded="lg" class="pa-4 pa-md-6">
      <v-container fluid>
        <v-row>
            <v-col cols="12">
            <Field
              name="exerciseType"
              rules="required"
              v-model="object.exerciseType"
              v-slot="{ componentField, errors }"
            >
              <v-btn-toggle
                v-bind="componentField"
                class="exercise-types"
                color="primary"
                :error-messages="errors"
                @update:model-value="resetExerciseSteps"
              >
                <v-btn
                  v-for="exerciseType in exerciseTypeOptions"
                  :key="exerciseType.value"
                  :value="exerciseType.value"
                >
                  <v-icon :icon="exerciseTypeIcon[exerciseType.value]" start />
                  <span>{{ exerciseType.text }}</span>
                </v-btn>
              </v-btn-toggle>
              <div class="v-messages theme--light error--text" role="alert">
                <div class="v-messages__wrapper">
                  <div class="v-messages__message">
                    {{ errors[0] }}
                  </div>
                </div>
              </div>
            </Field>
          </v-col>
        </v-row>

        <v-row>
          <v-col cols="12" md="6">
            <Field name="name" rules="required" v-model="object.name" v-slot="{ componentField, errors }">
              <v-text-field
                v-bind="componentField"
                :label="$t('attributes.exercise.name')"
                :error-messages="errors"
              />
            </Field>
          </v-col>
        </v-row>
        <!--
          <v-col cols="12" md="3">
            <ValidationProvider v-slot="{ errors }" rules="required" vid="exerciseType">
              <v-select
                v-model="object.exerciseType"
                :items="exerciseTypeOptions"
                :label="$t('attributes.exercise.exerciseType')"
                :error-messages="errors"
                @change="resetExerciseSteps"
              />
            </Field>
          </v-col>
          -->
        <v-row>
          <v-col cols="12" md="6">
            <Field name="description" rules="required" v-model="object.description" v-slot="{ componentField, errors }">
              <v-textarea
                v-bind="componentField"
                :label="$t('attributes.exercise.description')"
                :error-messages="errors"
              />
            </Field>
          </v-col>
        </v-row>

        <template v-if="object.exerciseType">
          <v-row>
            <v-col class="d-flex" cols="12" md="6">
              <h3 class="mb-2 pr-2">
                {{ $t("attributes.exercise.exerciseSteps") }}
              </h3>
              <v-btn
                color="primary"
                size="small"
                elevation="0"
                @click="addExerciseStep"
              >
                <v-icon icon="$plus" start />{{ $t("views.exercises.form.addExerciseStep") }}
              </v-btn>
            </v-col>
          </v-row>
          <v-row>
            <v-col cols="12" md="6">
              <div
                v-for="(exerciseStep, index) in exerciseStepsAttributes"
                :key="index"
                class="form-row"
              >
                <ExerciseStepForm
                  :attributes="exerciseStepsAttributes[index]"
                  :goals="goals"
                  :fields="stepFields"
                >
                  <v-tooltip bottom>
                    <template #activator="{ props }">
                      <v-btn
                        class="ma-4"
                        icon v-bind="props"
                        @click="removeExerciseStep(index)"
                      >
                        <v-icon color="dark-grey" icon="$delete"></v-icon>
                      </v-btn>
                    </template>
                    <span>{{
                      $t("views.exercises.form.removeExerciseStep")
                    }}</span>
                  </v-tooltip>
                </ExerciseStepForm>
              </div>
            </v-col>
          </v-row>
        </template>

        <v-row>
          <v-col cols="12">
            <SaveButton />
            <DiscardButton :to="{ name: 'admin-exercises' }" />
          </v-col>
        </v-row>
      </v-container>
      </v-card>
    </v-form>
  </Form>
</template>

<script>
import ExerciseStepForm from "./ExerciseStepForm";
import Exercise from "@/resources/Exercise";

import { exerciseTypeAndGoalsOptions } from "@/data/exercise-types";

export default {
  components: {
    ExerciseStepForm
  },
  props: {
    exercise: {
      type: Exercise,
      default: () => Exercise.build()
    }
  },
  data: instance => {
    const { exercise } = instance;
    const {
      exerciseTypeOptions,
      exerciseTypeGoalOptions,
      exerciseTypeStepFields
    } = exerciseTypeAndGoalsOptions(instance.$serverParameters);

    let exerciseStepsAttributes;
    let goals = null;
    let stepFields = [];

    try {
      exerciseStepsAttributes = JSON.parse(exercise.steps);
    } catch (e) {
      exerciseStepsAttributes = null;
    }

    if (!exerciseStepsAttributes) {
      exerciseStepsAttributes = [];
    }

    if (exercise.exerciseType) {
      goals = exerciseTypeGoalOptions[exercise.exerciseType];
      stepFields = exerciseTypeStepFields[exercise.exerciseType];
    }

    return {
      object: exercise.attributes(),
      // Current exercise
      stepFields,
      goals,
      exerciseStepsAttributes,
      // Exercise configuration
      exerciseTypeOptions,
      exerciseTypeGoalOptions,
      exerciseTypeStepFields,
      exerciseTypeIcon: {
        blow: "$weatherWindy",
        speech: "$microphone",
        classification: "$faceRecognition"
      }
    };
  },
  methods: {
    defaultStep() {
      return { goal: null, time: 1000 };
    },
    resetExerciseSteps(value) {
      this.exerciseStepsAttributes = [this.defaultStep()];
      this.goals = this.exerciseTypeGoalOptions[value];
      this.stepFields = this.exerciseTypeStepFields[value];
    },
    addExerciseStep() {
      this.exerciseStepsAttributes.push(this.defaultStep());
    },
    removeExerciseStep(index) {
      this.exerciseStepsAttributes.splice(index, index);
    },
    async onSubmit() {
      const { valid } = await this.$refs.form.validate();
      if (!valid) return;

      this.loading = true;
      if (valid) {
        this.exercise.assignAttributes({
          ...this.object,
          steps: JSON.stringify(this.exerciseStepsAttributes)
        });
        try {
          await this.exercise.save();

          this.loading = false;

          this.$router.push({
            name: "admin-exercises"
          });

          this.$toasted.success(
            this.$t("views.exercises.create.notice", {
              exercise: this.exercise.toString()
            })
          );
        } catch {
          this.loading = false;
          this.$refs.form.setErrors(this.exercise.getErrors());
        }
      }
    }
  }
};
</script>

<style scoped>
.exercise-types {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  height: auto;
  width: 100%;
}

.exercise-types :deep(.v-btn) {
  height: auto !important;
  min-width: 0;
}

.exercise-types :deep(.v-btn__content) {
  white-space: normal;
  line-height: 1.2;
}

@media (max-width: 600px) {
  .exercise-types :deep(.v-btn) {
    padding: 8px 2px;
    font-size: 10px;
  }

  .exercise-types :deep(.v-btn__content) {
    flex-direction: column;
    max-width: 100%;
    min-width: 0;
    text-align: center;
  }

  .exercise-types :deep(.v-btn__content span) {
    max-width: 100%;
  }

  .exercise-types :deep(.v-icon) {
    margin-inline: 0 !important;
  }
}
</style>
