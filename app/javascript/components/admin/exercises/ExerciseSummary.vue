<template>
  <section class="panel preview" aria-labelledby="summary-title">
    <div class="cover">
      <h2 id="summary-title">Resumen</h2>
      <strong>{{ name?.trim() || "Ejercicio sin nombre" }}</strong>
      <svg viewBox="0 0 150 130" aria-hidden="true">
        <circle fill="#b4e7fa" cx="105" cy="91" r="76" />
        <path fill="#476e85" d="M91 91h16v23H91z" />
        <path fill="#75acc3" d="M66 131v-14q30-23 65-1v15" />
        <path fill="#577e96" d="M66 131v-14q14-11 33-11v25" />
        <path fill="#395c70" d="M83 121h31v10H83z" />
        <g transform="translate(46 0) rotate(7 50 70)">
          <use :href="`${mark}#shell`" />
          <g v-if="type === 'blow'">
            <use :href="`${mark}#eyes`" />
            <ellipse cx="39" cy="85" rx="5" ry="6" fill="#2c5065" />
            <path
              d="M26 87Q13 86 3 77m21 15q-13 2-28-2m28 7-15 8"
              stroke="white" stroke-width="3.5" stroke-linecap="round" fill="none"
            />
          </g>
          <g v-else-if="type === 'speech'">
            <use :href="`${mark}#eyes`" />
            <path d="M28 82h40q-21 25-40 0" fill="#284e66" />
            <path d="M-11 67v21m-7-28v35m-7-26v15" stroke="#087ab2" stroke-width="4" stroke-linecap="round" />
          </g>
          <g v-else>
            <circle cx="71" cy="68" r="6.6" fill="white" />
            <path d="M22 71q7-9 14 0" stroke="white" stroke-width="4.4" fill="none" stroke-linecap="round" />
            <path d="M15 75q27 21 70-2-37 33-70 2" fill="#374e5a" />
            <path d="m-16 62 4 11 10 4-10 4-4 11-4-11-10-4 10-4z" fill="#ffb123" />
          </g>
        </g>
      </svg>
    </div>
    <div class="sequence" aria-live="polite">
      <div class="totals">
        <strong>{{ steps.length }} {{ steps.length === 1 ? "paso" : "pasos" }}</strong>
        <span v-if="timed">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round">
            <path d="M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l4 2" />
          </svg>
          {{ seconds(total) }} en total
        </span>
      </div>
      <ol>
        <li v-for="(step, index) in steps" :key="index" :class="{ rest: step.goal === 'sin_soplar' }">
          {{ goalLabel(step.goal) }}
          <small v-if="timed">{{ seconds(step.time) }}</small>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import mark from "@/assets/brand/mark.svg";

const props = defineProps({
  name: String,
  type: { type: String, required: true },
  steps: { type: Array, required: true },
  goals: { type: Array, default: null },
  timed: Boolean
});

const total = computed(() => props.steps.reduce((sum, step) => sum + (Number(step.time) || 0), 0));

function goalLabel(value) {
  return props.goals?.find(goal => goal.value === value)?.text || value?.trim() || "Sin objetivo";
}

function seconds(ms) {
  return `${((Number(ms) || 0) / 1000).toLocaleString("es-AR")} s`;
}
</script>

<style scoped>
.preview { position: sticky; top: 24px; min-width: 0; overflow: hidden; }
.cover {
  background:
    repeating-linear-gradient(45deg, transparent 0 34px, #ffffff54 34px 35px),
    linear-gradient(110deg, #ebf9ff, #d3eeff);
  padding: 22px 44% 24px 22px;
  min-height: 112px;
  position: relative;
  overflow: hidden;
}
.cover svg { position: absolute; bottom: 0; right: 0; width: min(44%, 124px); }
.cover h2 { font-size: 14px; color: #075579; letter-spacing: 0; }
.cover strong {
  display: block;
  margin-top: 8px;
  font-size: 21px;
  letter-spacing: -.02em;
  overflow-wrap: anywhere;
  line-height: 1.2;
}
.sequence { padding: 20px 22px; }
.totals, .totals span, .sequence li { display: flex; gap: 10px; align-items: center; }
.totals {
  padding-bottom: 16px;
  border-bottom: 1px solid var(--line);
  justify-content: space-between;
  flex-wrap: wrap;
}
.totals span, .sequence small { font-size: 14px; color: var(--muted); gap: 6px; }
.sequence ol { list-style: none; padding: 0; margin: 10px 0 0; }
.sequence li { padding: 10px 0; overflow-wrap: anywhere; position: relative; }
.sequence li::before {
  content: "";
  width: 10px;
  height: 10px;
  background: var(--brand);
  border-radius: 50%;
  flex: none;
}
.sequence li.rest::before { background: white; border: 2px solid #738998; }
.sequence li:not(:last-child)::after {
  content: "";
  position: absolute;
  top: calc(50% + 9px);
  height: calc(50% + 3px);
  left: 4px;
  width: 2px;
  background: #dce9ed;
}
.sequence small { margin-left: auto; white-space: nowrap; }
@media (max-width: 900px) {
  .preview { position: static; }
  .cover { padding-left: 18px; padding-right: 126px; }
}
</style>
