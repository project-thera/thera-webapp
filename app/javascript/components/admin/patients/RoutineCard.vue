<template>
  <v-hover v-slot="{ isHovering }">
    <v-card
      :elevation="isHovering ? 8 : 2"
      :class="{ 'on-hover': isHovering }"
      class="mx-2"
      height="100%"
    >
      <v-container fluid h-100 class="d-flex flex-column align-start">
        <div class="mb-auto">
          <v-card-title>{{ routine.toString() }}</v-card-title>
          <v-card-subtitle
            >Creada {{ $minifyUpdatedAt(routine.createdAt) }}</v-card-subtitle
          >
          <v-list class="mb-auto">
            <v-list-item
              v-for="routineExercise in routine.routineExercises().toArray()"
              :key="routineExercise.id"
              :style="{ minHeight: '28px' }"
            >
              <v-list-item-title
                >{{ routineExercise.exercise().name }} ({{
                  routineExercise.repetitions
                }})</v-list-item-title
              >
            </v-list-item>
          </v-list>
        </div>
        <div>
          <RoutineCardActions :routine="routine" />
        </div>
      </v-container>
    </v-card>
  </v-hover>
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
  }
};
</script>
