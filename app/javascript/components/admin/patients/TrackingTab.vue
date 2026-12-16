<template>
  <v-row class="h-100">
    <v-col>
      <div class="calendar-toolbar">
          <v-btn variant="text" size="small" class="mr-4" @click="setToday">
            Hoy
          </v-btn>
          <v-btn
            icon
            variant="text"
            size="small"
            aria-label="Anterior"
            @click="prev"
          >
            <v-icon icon="$chevronLeft"></v-icon>
          </v-btn>
          <v-btn
            icon
            variant="text"
            size="small"
            aria-label="Siguiente"
            @click="next"
          >
            <v-icon icon="$chevronRight"></v-icon>
          </v-btn>
          <span class="calendar-title text-capitalize">
            {{ calendarTitle }}
          </span>
          <v-spacer></v-spacer>
          <v-menu location="bottom end">
            <template #activator="{ props }">
              <v-btn variant="text" size="small" v-bind="props">
                <span>{{ typeToLabel[type] }}</span>
                <v-icon end icon="$menuDown"></v-icon>
              </v-btn>
            </template>
            <v-list>
              <v-list-item @click="type = 'month'">
                <v-list-item-title>Mes</v-list-item-title>
              </v-list-item>
              <v-list-item @click="type = 'week'">
                <v-list-item-title>Semana</v-list-item-title>
              </v-list-item>
              <v-list-item @click="type = 'day'">
                <v-list-item-title>Día</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
      </div>
      <v-sheet height="500">
        <v-calendar
          ref="calendar"
          v-model="focus"
          color="primary"
          :events="events"
          :event-color="getEventColor"
          :type="type"
          event-overlap-mode="stack"
          @click:event="showEvent"
          @click:more="viewDay"
          @click:date="viewDay"
          @change="updateRange"
        ></v-calendar>
        <v-menu
          v-model="selectedOpen"
          :close-on-content-click="false"
          :activator="selectedElement"
          offset-x
        >
          <v-card color="grey lighten-5" min-width="350px" flat>
            <template v-if="selectedEvent">
              <v-toolbar :color="selectedEvent.color" dark>
                <v-toolbar-title>{{ selectedEvent.name }}</v-toolbar-title>
                <v-spacer></v-spacer>
              </v-toolbar>
              <v-card-text>
                <v-list color="transparent">
                  <v-list-item
                    v-for="routineIntentExercise in selectedEvent.routineIntent
                      .routineIntentExercises()
                      .toArray()"
                    :key="routineIntentExercise.id"
                    :style="{ minHeight: '28px' }"
                  >
                    <v-list-item-title>
                        <template
                          v-if="routineIntentExercise.status === 'completed'"
                        >
                          <v-icon color="green" title="Completado" icon="$check"></v-icon>
                        </template>
                        <template v-else>
                          <v-icon title="Salteado" icon="$skipNext"></v-icon>
                        </template>
                        {{
                          routineIntentExercise.exercise().name
                        }}</v-list-item-title
                      >
                  </v-list-item>
                </v-list>
              </v-card-text>
              <v-card-actions>
                <v-btn variant="text" color="secondary" @click="selectedOpen = false">
                  Cerrar
                </v-btn>
              </v-card-actions>
            </template>
          </v-card>
        </v-menu>
      </v-sheet>
    </v-col>
  </v-row>
</template>

<script>
import User from "@/resources/User";

export default {
  props: {
    patient: {
      type: User,
      required: true
    }
  },
  data: instance => {
    return {
      focus: new Date().toISOString().slice(0, 10),
      type: "month",
      typeToLabel: {
        month: "Mes",
        week: "Semana",
        day: "Día"
      },
      selectedEvent: null,
      selectedElement: null,
      selectedOpen: false,
      events: [],
      categories: Object.values(
        instance.$t("attributes.routineIntent.statuses")
      )
    };
  },
  computed: {
    calendarTitle() {
      const date = this.focus
        ? new Date(`${this.focus}T12:00:00`)
        : new Date();
      return date.toLocaleDateString("es-AR", {
        month: "long",
        year: "numeric"
      });
    }
  },
  methods: {
    viewDay({ date }) {
      this.focus = date;
      this.type = "day";
    },
    getEventColor(event) {
      return event.color;
    },
    setToday() {
      this.focus = new Date().toISOString().slice(0, 10);
    },
    step(direction) {
      const date = new Date(`${this.focus}T12:00:00`);
      if (this.type === "month") {
        date.setMonth(date.getMonth() + direction);
      } else if (this.type === "week") {
        date.setDate(date.getDate() + 7 * direction);
      } else {
        date.setDate(date.getDate() + direction);
      }
      this.focus = date.toISOString().slice(0, 10);
    },
    prev() {
      this.step(-1);
    },
    next() {
      this.step(1);
    },
    showEvent({ nativeEvent, event }) {
      const open = () => {
        this.selectedEvent = event;
        this.selectedElement = nativeEvent.target;
        setTimeout(() => {
          this.selectedOpen = true;
        }, 10);
      };

      if (this.selectedOpen) {
        this.selectedOpen = false;
        setTimeout(open, 10);
      } else {
        open();
      }

      nativeEvent.stopPropagation();
    },
    async updateRange({ start, end }) {
      const events = [];

      const min = new Date(`${start.date}T00:00:00`);
      const max = new Date(`${end.date}T23:59:59`);

      const routineIntents = (
        await this.patient
          .routineIntents()
          .includes("routine", { routineIntentExercises: ["exercise"] })
          .where({ startedAtLteq: max, startedAtGteq: min })
          .all()
      ).toArray();

      for (const routineIntent of routineIntents) {
        events.push({
          name: routineIntent.routine().toString(),
          start: new Date(routineIntent.startedAt),
          end: routineIntent.finishedAt
            ? new Date(routineIntent.finishedAt)
            : null,
          timed: true,
          category: this.$t(
            `attributes.routineIntent.statuses.${routineIntent.status()}`
          ),
          color: routineIntent.finished() ? "green" : "grey darken-1",
          routineIntent: routineIntent
        });
      }

      this.events = events;
    },
    random(a, b) {
      return Math.floor((b - a + 1) * Math.random()) + a;
    }
  }
};
</script>

<style scoped>
.calendar-toolbar {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
}

.calendar-title {
  font-size: 1.1rem;
  font-weight: 600;
}

:deep(.v-calendar-weekly__day-label .v-icon-btn--active) {
  background: #00b1c7 !important;
  border-color: #00b1c7 !important;
  color: #fff !important;
  border-radius: 50%;
  width: 28px;
  height: 28px;
}
</style>
