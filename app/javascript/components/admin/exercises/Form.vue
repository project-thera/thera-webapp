<template>
  <VeeForm
    v-slot="{ errors, isSubmitting }"
    class="exercise-editor"
    @submit="onSubmit"
    @invalid-submit="focusError"
  >
    <header class="page-head">
      <h1>{{ title }}</h1>
    </header>

    <fieldset class="choices">
      <legend>Tipo de ejercicio</legend>
      <div>
        <label v-for="type in exerciseTypeOptions" :key="type.value">
          <ActivityArt :type="type.value" class="activity" />
          {{ type.text }}
          <Field
            v-model="object.exerciseType"
            type="radio"
            name="exerciseType"
            rules="required"
            :value="type.value"
            :aria-invalid="!!errors.exerciseType"
            :aria-describedby="errors.exerciseType ? 'exercise-type-error' : null"
            @change="resetExerciseSteps(type.value)"
          />
        </label>
      </div>
      <small v-if="errors.exerciseType" id="exercise-type-error" role="alert">
        {{ errors.exerciseType }}
      </small>
    </fieldset>

    <div class="panel fields">
      <div>
        <label for="exercise-name">{{ $t("attributes.exercise.name") }}</label>
        <Field
          id="exercise-name"
          v-model="object.name"
          name="name"
          rules="required"
          :validate-on-input="!!errors.name"
          required
          maxlength="80"
          placeholder="Nombre del ejercicio"
          :aria-invalid="!!errors.name"
          :aria-describedby="errors.name ? 'exercise-name-error' : null"
        />
        <small v-if="errors.name" id="exercise-name-error" role="alert">{{ errors.name }}</small>
      </div>
      <div>
        <label for="exercise-description">{{ $t("attributes.exercise.description") }}</label>
        <Field
          id="exercise-description"
          v-model="object.description"
          as="textarea"
          name="description"
          rules="required"
          :validate-on-input="!!errors.description"
          required
          rows="2"
          maxlength="600"
          placeholder="Escribí una indicación para el paciente"
          :aria-invalid="!!errors.description"
          :aria-describedby="errors.description ? 'exercise-description-error' : null"
        />
        <small v-if="errors.description" id="exercise-description-error" role="alert">
          {{ errors.description }}
        </small>
      </div>

      <div class="steps-title">
        <h2>{{ $t("attributes.exercise.exerciseSteps") }}</h2>
        <button type="button" @click="addExerciseStep">
          <v-icon icon="$plus" size="18" />
          {{ $t("views.exercises.form.addExerciseStep") }}
        </button>
      </div>
      <div class="steps">
        <ExerciseStepForm
          v-for="(step, index) in steps"
          :key="step.id"
          :step="step"
          :number="index + 1"
          :goals="goals"
          :fields="stepFields"
          :can-remove="steps.length > 1"
          @remove="removeExerciseStep(index)"
        />
      </div>
      <small v-if="serverError" role="alert" tabindex="-1">{{ serverError }}</small>
    </div>

    <ExerciseSummary
      :name="object.name"
      :type="object.exerciseType"
      :steps="stepAttributes"
      :goals="goals"
      :timed="stepFields.includes('time')"
    />

    <div class="save">
      <v-btn type="button" variant="text" :disabled="isSubmitting" @click="discard = true">
        {{ $t("views.actions.cancel") }}
      </v-btn>
      <v-btn type="submit" color="primary" :loading="isSubmitting" :disabled="readingImage">
        <v-icon icon="$check" start />
        {{ $t("views.actions.save") }}
      </v-btn>
    </div>

    <v-dialog v-model="discard" max-width="440" aria-labelledby="discard-title">
      <v-card class="pa-6" rounded="lg">
        <h2 id="discard-title">Descartar ejercicio</h2>
        <p class="my-4">Se borrarán los cambios del formulario.</p>
        <div class="d-flex justify-end ga-2">
          <v-btn variant="text" @click="discard = false">{{ $t("views.actions.cancel") }}</v-btn>
          <v-btn color="primary" :to="{ name: 'admin-exercises' }">Descartar</v-btn>
        </div>
      </v-card>
    </v-dialog>
  </VeeForm>
</template>

<script>
import { Form as VeeForm } from "vee-validate";
import ExerciseStepForm from "./ExerciseStepForm";
import ExerciseSummary from "./ExerciseSummary";
import Exercise from "@/resources/Exercise";
import { exerciseTypeAndGoalsOptions } from "@/data/exercise-types";

export default {
  components: { VeeForm, ExerciseStepForm, ExerciseSummary },
  props: {
    title: { type: String, required: true },
    exercise: { type: Exercise, default: () => Exercise.build() }
  },
  data() {
    const options = exerciseTypeAndGoalsOptions(this.$serverParameters);
    const object = this.exercise.attributes();
    object.exerciseType = this.exercise.exerciseType || options.exerciseTypeOptions[0].value;

    let savedSteps;
    try {
      savedSteps = JSON.parse(this.exercise.steps);
    } catch {
      savedSteps = [];
    }

    // Keep field identity independent of row position and out of the API payload.
    let nextId = 0;
    const makeStep = attributes => ({ id: nextId++, attributes });
    return {
      ...options,
      object,
      makeStep,
      steps: Array.isArray(savedSteps) ? savedSteps.map(makeStep) : [],
      discard: false,
      serverError: ""
    };
  },
  computed: {
    goals() {
      return this.exerciseTypeGoalOptions[this.object.exerciseType];
    },
    stepFields() {
      return this.exerciseTypeStepFields[this.object.exerciseType];
    },
    stepAttributes() {
      return this.steps.map(step => step.attributes);
    },
    readingImage() {
      return this.steps.some(step => step.readingImage);
    }
  },
  created() {
    if (!this.steps.length) this.resetExerciseSteps(this.object.exerciseType);
  },
  methods: {
    defaultStep(type) {
      const attributes = { goal: "" };
      if (this.exerciseTypeStepFields[type].includes("time")) attributes.time = 1000;
      return this.makeStep(attributes);
    },
    resetExerciseSteps(type) {
      this.steps = [this.defaultStep(type)];
    },
    addExerciseStep() {
      this.steps.push(this.defaultStep(this.object.exerciseType));
      this.focusStep(this.steps.length - 1);
    },
    removeExerciseStep(index) {
      if (this.steps.length === 1) return;
      this.steps.splice(index, 1);
      this.focusStep(Math.min(index, this.steps.length - 1));
    },
    async focusStep(index) {
      await this.$nextTick();
      this.$el.querySelector(`#goal-${this.steps[index].id}`)?.focus();
    },
    async focusError() {
      await this.$nextTick();
      this.$el.querySelector('[aria-invalid="true"], [role="alert"][tabindex]')?.focus();
    },
    async onSubmit(_, { setErrors }) {
      if (this.readingImage) return;
      this.serverError = "";
      this.exercise.assignAttributes({
        ...this.object,
        steps: JSON.stringify(this.stepAttributes)
      });
      try {
        await this.exercise.save();
      } catch {
        const { name, description, exerciseType, steps, base } = this.exercise.getErrors();
        setErrors({ name, description, exerciseType });
        this.serverError = steps || base || "";
        if (!name && !description && !exerciseType && !this.serverError) {
          this.serverError = this.exercise.getErrorsAsString() || "No se pudo guardar el ejercicio.";
        }
        this.focusError();
        return;
      }

      this.$toasted.success(`Se guardó el ejercicio ${this.exercise}.`);
      this.$router.push({ name: "admin-exercises" });
    }
  }
};
</script>

<style scoped>
.exercise-editor {
  display: grid;
  grid-template-columns: minmax(0, 2.1fr) minmax(264px, 1fr);
  gap: 24px;
  align-items: start;
  position: relative;
  color: var(--ink);
  font-size: 15px;
  line-height: 1.4;
}
.exercise-editor .page-head {
  grid-column: 1 / -1;
  margin-bottom: 2px;
  padding-right: 240px;
}
.page-head h1 { line-height: 44px; overflow-wrap: anywhere; }
.save {
  position: absolute;
  right: 0;
  top: 0;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
.choices { grid-column: 1 / -1; min-width: 0; border: 0; padding: 0; margin: 0; }
.choices > div { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
.choices legend { margin-bottom: 10px; padding: 0; font-size: 14px; font-weight: 700; }
.choices label {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  margin: 0;
  border: 1px solid #d3e0e6;
  border-radius: 14px;
  background: white;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
}
.choices label:hover { border-color: var(--ocean); }
.choices label:has(:checked) {
  border-color: #0095a7;
  box-shadow: inset 0 0 0 1px #0095a7;
  background: #edfafa;
}
.choices label:has(:focus-visible) { outline: 3px solid var(--ocean); outline-offset: 2px; }
.choices :deep(input) {
  appearance: auto;
  margin-left: auto;
  width: 18px;
  height: 18px;
  flex: none;
  cursor: pointer;
  accent-color: var(--ocean);
  outline: none;
}
.fields { padding: 22px 24px; min-width: 0; }
.fields > div + div { margin-top: 16px; }
.fields :deep(label) {
  display: block;
  margin-bottom: 7px;
  font-size: 14px;
  font-weight: 700;
}
.fields :deep(:is(input, select, textarea)) {
  display: block;
  appearance: auto;
  width: 100%;
  min-width: 0;
  min-height: 44px;
  padding: 10px 13px;
  background: white;
  border: 1px solid var(--field);
  border-radius: 9px;
  color: inherit;
  font: inherit;
  scroll-margin: 80px;
}
.fields :deep(textarea) { resize: vertical; min-height: 74px; }
.fields :deep(:focus-visible) { outline: 3px solid var(--ocean); outline-offset: 2px; }
.fields :deep([aria-invalid="true"]) { border-color: #aa3544; }
.exercise-editor :deep([role="alert"]) {
  display: block;
  color: #ab343a;
  font-size: 14px;
  margin-top: 4px;
}
.fields .steps-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid var(--line);
  padding-top: 14px;
  margin-top: 22px;
}
.steps-title button {
  display: flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  color: var(--ocean);
  font-size: 14px;
  font-weight: 700;
  border-radius: 10px;
}
.steps-title button:hover { background: #eaf5f6; }
.fields .steps { margin-top: 4px; }
@media (max-width: 1150px) {
  .exercise-editor { gap: 16px; }
  .exercise-editor .page-head { margin-bottom: 10px; }
  .choices label { padding: 12px; font-size: 15px; gap: 8px; overflow-wrap: anywhere; }
  .choices .activity { max-width: 38px; max-height: 38px; border-radius: 10px; }
  .fields { padding: 18px; }
}
@media (max-width: 900px) {
  .exercise-editor { grid-template-columns: minmax(0, 1fr); }
  .choices > div { grid-template-columns: 1fr; gap: 8px; }
  .choices label { padding: 10px 14px; gap: 12px; font-size: 16px; }
}
@media (max-width: 760px) {
  .exercise-editor .page-head { padding: 0; margin-bottom: 2px; }
  .save { position: static; }
  .fields { padding: 16px; }
  .fields :deep(:is(input, select, textarea)) { font-size: 16px; }
}
</style>
