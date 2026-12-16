<template>
  <article class="routine">
    <div class="routine-head">
      <button
        type="button"
        class="summary"
        :aria-controls="`exercises-${routine.id}`"
        :aria-expanded="showExercises"
        @click="showExercises = !showExercises"
      >
        <ActivityArt
          v-if="activityType"
          :type="activityType"
          :size="$vuetify.display.width <= 760 ? 36 : 48"
        />
        <v-icon v-else icon="$clipboardText" />
        <span>
          <strong>{{ routine.name }}</strong>
          <small>
            <template v-if="routine.createdAt">
              Creada el {{ $moment(routine.createdAt).format("D MMM YYYY") }}
              <b aria-hidden="true">·</b>
            </template>
            {{ exerciseLabel }}
          </small>
        </span>
        <v-icon class="chevron" icon="$chevronDown" size="20" />
      </button>
      <RoutineCardActions :routine="routine" />
    </div>
    <div
      v-show="showExercises"
      :id="`exercises-${routine.id}`"
      class="details"
    >
      <div class="details-head">
        <strong>Ejercicios</strong>
        <span v-if="routine.dailyLimit != null">
          <v-icon :icon="mdiClockOutline" size="16" />
          Límite diario: {{ routine.dailyLimit }}
        </span>
      </div>
      <ol>
        <li v-for="(step, index) in exercises" :key="step.id">
          <span class="step" aria-hidden="true">{{ index + 1 }}</span>
          {{ step.exercise()?.name || "Ejercicio no disponible" }}
          <small>
            {{ step.repetitions }}
            <span>{{ step.repetitions === 1 ? "repetición" : "repeticiones" }}</span>
            <abbr title="Repeticiones">rep.</abbr>
          </small>
        </li>
      </ol>
    </div>
  </article>
</template>

<script>
import { mdiClockOutline } from "@mdi/js";
import Routine from "@/resources/Routine";
import RoutineCardActions from "./RoutineCardActions";

export default {
  components: {
    RoutineCardActions
  },
  props: {
    initiallyExpanded: Boolean,
    routine: {
      type: Routine,
      required: true
    }
  },
  data() {
    return {
      mdiClockOutline,
      showExercises: this.initiallyExpanded
    };
  },
  computed: {
    exercises() {
      return this.routine.routineExercises().toArray();
    },
    activityType() {
      return this.exercises[0]?.exercise()?.exerciseType;
    },
    exerciseLabel() {
      const count = this.exercises.length;
      return count === 1 ? "1 ejercicio" : `${count} ejercicios`;
    }
  }
};
</script>

<style scoped>
.routine {
  color: var(--ink);
  overflow-wrap: anywhere;
}
.routine + .routine,
.details li {
  border-top: 1px solid var(--line);
}
.routine-head,
.summary,
.details-head,
.details-head span,
.details li {
  display: flex;
  align-items: center;
}
.routine-head {
  padding: 10px 16px 10px 22px;
  gap: 6px;
}
.summary {
  flex: 1;
  min-width: 0;
  text-align: left;
  color: var(--ink);
  overflow-wrap: anywhere;
  padding: 12px 6px 12px 0;
  gap: 16px;
  border-radius: 10px;
}
.summary strong {
  display: block;
  font-size: 17px;
  letter-spacing: -0.01em;
}
.routine small {
  display: block;
  color: var(--muted);
  font-size: 14px;
}
.summary small {
  margin-top: 4px;
}
.summary b {
  margin: 0 4px;
}
.chevron {
  margin-left: auto;
  color: var(--muted);
}
.summary[aria-expanded="true"] .chevron {
  transform: rotate(180deg);
}
.summary[aria-expanded="true"] .chevron,
.summary:hover strong {
  color: var(--ocean);
}
.details {
  margin: 0 72px 22px 86px;
  padding: 0 18px;
  border-radius: 12px;
  background: var(--paper);
}
.details-head {
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px;
  padding: 13px 0;
  font-size: 14px;
}
.details-head span {
  gap: 6px;
  color: var(--muted);
  font-size: 13px;
}
.details ol {
  list-style: none;
  margin: 0;
  padding: 0;
}
.details li {
  gap: 10px;
  padding: 12px 0;
}
.step {
  display: grid;
  place-items: center;
  flex: none;
  width: 24px;
  height: 24px;
  border-radius: 7px;
  background: var(--tint);
  color: var(--ocean);
  font-size: 13px;
  font-weight: 700;
}
.details small {
  margin-left: auto;
  white-space: nowrap;
}
.details abbr {
  display: none;
}
@media (max-width: 760px) {
  .routine-head {
    padding: 8px 6px 8px 12px;
    gap: 0;
  }
  .summary {
    gap: 10px;
    padding-right: 0;
  }
  .summary strong {
    font-size: 16px;
  }
  .routine small {
    font-size: 13px;
  }
  .details {
    margin: 0 10px 12px;
    padding: 0 12px;
  }
  .details li {
    font-size: 14px;
    gap: 8px;
  }
  .details small span {
    display: none;
  }
  .details abbr {
    display: inline;
    text-decoration: none;
  }
}
</style>
