<template>
  <v-card variant="outlined" rounded="lg">
    <div class="d-flex align-start">
      <div class="flex-grow-1 overflow-hidden">
        <v-card-title class="text-truncate">{{ routine.toString() }}</v-card-title>
        <v-card-subtitle>
          Creada {{ $minifyUpdatedAt(routine.createdAt) }}
        </v-card-subtitle>
        <div class="px-4 pb-2 text-body-2">
          {{ exerciseLabel }}
        </div>
      </div>
      <RoutineCardActions :routine="routine" />
    </div>
    <v-btn
      variant="text"
      size="small"
      class="ml-2 mb-2"
      @click="showExercises = !showExercises"
    >
      Ver ejercicios
    </v-btn>
    <v-list v-if="showExercises" density="compact">
      <v-list-item
        v-for="routineExercise in exercises"
        :key="routineExercise.id"
      >
        <v-list-item-title>
          {{ routineExercise.exercise().name }} ({{
            routineExercise.repetitions
          }})
        </v-list-item-title>
      </v-list-item>
    </v-list>
  </v-card>
</template>

<script>
import Routine from "@/resources/Routine";
import RoutineCardActions from "./RoutineCardActions";

export default {
  components: {
    RoutineCardActions
  },
  props: {
    routine: {
      type: Routine,
      required: true
    }
  },
  data() {
    return {
      showExercises: false
    };
  },
  computed: {
    exercises() {
      return this.routine.routineExercises().toArray();
    },
    exerciseLabel() {
      const count = this.exercises.length;
      return count === 1 ? "1 ejercicio" : `${count} ejercicios`;
    }
  }
};
</script>
