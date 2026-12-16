<template>
  <div class="step" :class="{ voice: fields.includes('image') }" role="group" :aria-label="`Paso ${number}`">
    <span class="index" aria-hidden="true">{{ number }}</span>
    <div v-if="fields.includes('goal')" class="goal">
      <label :for="`goal-${step.id}`">{{ $t("attributes.exerciseStep.goal") }}</label>
      <Field
        v-model="step.attributes.goal"
        v-slot="{ field, errorMessage }"
        :name="`goal-${step.id}`"
        rules="required"
      >
        <select
          v-if="goals"
          :id="field.name"
          v-bind="field"
          required
          :aria-invalid="!!errorMessage"
          :aria-describedby="errorMessage ? `${field.name}-error` : null"
        >
          <option value="">Elegí un objetivo</option>
          <option v-for="goal in goals" :key="goal.value" :value="goal.value">
            {{ goal.text }}
          </option>
        </select>
        <input
          v-else
          :id="field.name"
          v-bind="field"
          required
          maxlength="80"
          placeholder="Palabra o frase"
          :aria-invalid="!!errorMessage"
          :aria-describedby="errorMessage ? `${field.name}-error` : null"
        />
        <small v-if="errorMessage" :id="`${field.name}-error`" role="alert">
          {{ errorMessage }}
        </small>
      </Field>
    </div>
    <div v-if="fields.includes('time')">
      <label :for="`time-${step.id}`">{{ $t("attributes.exerciseStep.time") }} (ms)</label>
      <Field
        v-model="step.attributes.time"
        v-slot="{ field, errorMessage }"
        :name="`time-${step.id}`"
        rules="required|min_value:1000|integer"
      >
        <input
          :id="field.name"
          v-bind="field"
          type="number"
          min="1000"
          step="1"
          required
          :aria-invalid="!!errorMessage"
          :aria-describedby="errorMessage ? `${field.name}-error` : null"
        />
        <small v-if="errorMessage" :id="`${field.name}-error`" role="alert">
          Usá un entero desde 1000.
        </small>
      </Field>
    </div>
    <div v-if="fields.includes('image')" class="upload">
      <label :for="`image-${step.id}`">Imagen opcional · 40 KB</label>
      <Field
        v-slot="{ field, handleChange, validate, errorMessage }"
        :name="`image-${step.id}`"
        :rules="`mimes:${mimes}|size:40`"
      >
        <input
          :id="field.name"
          ref="imageInput"
          type="file"
          :name="field.name"
          :accept="mimes"
          :disabled="step.readingImage"
          :aria-invalid="!!errorMessage"
          :aria-describedby="errorMessage ? `${field.name}-error` : null"
          @change="selectImage($event, handleChange, validate)"
        />
        <small v-if="errorMessage" :id="`${field.name}-error`" role="alert">
          Elegí un PNG o JPG de hasta 40 KB.
        </small>
        <div v-if="step.attributes.image || errorMessage" class="image-preview">
          <img
            v-if="step.attributes.image"
            :src="step.attributes.image"
            :alt="`Imagen del paso ${number}`"
            width="50"
            height="50"
          />
          <button type="button" @click="clearImage(handleChange)">Quitar imagen</button>
        </div>
      </Field>
    </div>
    <button
      type="button"
      class="remove"
      :aria-label="`Quitar paso ${number}`"
      :disabled="!canRemove"
      @click="$emit('remove')"
    >
      <v-icon icon="$deleteOutline" size="19" />
    </button>
  </div>
</template>

<script>
export default {
  props: {
    step: { type: Object, required: true },
    number: { type: Number, required: true },
    goals: { type: Array, default: null },
    fields: { type: Array, required: true },
    canRemove: Boolean
  },
  emits: ["remove"],
  data: () => ({
    mimes: "image/png,image/jpeg,image/jpg"
  }),
  methods: {
    async selectImage(event, handleChange, validate) {
      const file = event.target.files[0];
      handleChange(file, false);
      this.step.attributes.image = null;
      this.step.readingImage = true;
      const { valid } = await validate();
      if (!file || !valid) {
        this.step.readingImage = false;
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        this.step.attributes.image = reader.result;
      };
      reader.onerror = () => {
        this.clearImage(handleChange);
        this.$toasted.error("No se pudo leer la imagen.");
      };
      reader.onloadend = () => {
        this.step.readingImage = false;
      };
      reader.readAsDataURL(file);
    },
    clearImage(handleChange) {
      this.$refs.imageInput.value = "";
      this.step.attributes.image = null;
      handleChange(null);
    }
  }
};
</script>

<style scoped>
.step {
  display: grid;
  align-items: start;
  gap: 12px;
  grid-template-columns: 28px minmax(0, 1fr) minmax(110px, 28%) 44px;
}
.step.voice { grid-template-columns: 28px 1fr 1fr 44px; }
.step + .step { margin-top: 16px; }
.step > div { min-width: 0; }
.index {
  margin-top: 35px;
  background: #eef3f6;
  padding: 4px;
  font-size: 14px;
  text-align: center;
  border-radius: 8px;
  font-weight: 700;
}
.remove {
  margin-top: 27px;
  width: 44px;
  height: 44px;
  color: var(--muted);
  border-radius: 10px;
}
.remove:hover:not(:disabled) { color: #ab343a; background: #fff2f0; }
.remove:disabled { opacity: .42; cursor: default; }
.step .upload input[type="file"] { padding: 9px 6px; font-size: 13px; }
.image-preview { display: flex; gap: 8px; align-items: center; margin-top: 4px; }
.image-preview img { object-fit: contain; }
.image-preview button { color: var(--ocean); font-size: 14px; min-height: 44px; }
@media (min-width: 761px) {
  .step + .step:not(.voice) label {
    position: absolute;
    clip-path: inset(50%);
    width: 1px;
    height: 1px;
    overflow: hidden;
  }
  .step + .step:not(.voice) .remove { margin-top: 0; }
  .step + .step:not(.voice) .index { margin-top: 8px; }
}
@media (max-width: 1150px) {
  .step { gap: 8px; }
  .step.voice { grid-template-columns: minmax(0, 1fr) 44px; }
  .voice .index { display: none; }
  .voice .upload { grid-row: 2; }
}
@media (max-width: 760px) {
  .step { grid-template-columns: minmax(0, 1fr) 44px; }
  .index { display: none; }
  .remove { grid-column: 2; grid-row: 2; }
  .goal { grid-column: 1 / -1; }
  .voice .remove { grid-row: 1; }
  .voice .goal { grid-column: 1; }
  .voice .upload { grid-column: 1 / -1; }
  .step + .step { border-top: 1px solid var(--line); padding-top: 16px; }
}
</style>
