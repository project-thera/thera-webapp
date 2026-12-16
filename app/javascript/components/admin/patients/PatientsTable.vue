<template>
  <table aria-label="Pacientes">
    <thead>
      <tr>
        <th>Paciente</th>
        <th>Supervisor</th>
        <th>Último acceso</th>
        <th>Actualizado</th>
        <th aria-label="Acciones"></th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="patient in patients.toArray()" :key="patient.id">
        <td>
          <component
            :is="$can('show', patient) ? 'router-link' : 'div'"
            :to="$can('show', patient) ? routines(patient) : undefined"
            class="person"
          >
            <PersonAvatar :person="patient" />
            <div>
              <v-icon v-if="patient.discarded" icon="$delete" aria-label="Eliminado" />
              <strong>{{ patient.fullname }}</strong>
              <small>{{ patient.email }}</small>
            </div>
          </component>
        </td>
        <td class="supervisor">
          <template v-if="patient.supervisor()">
            <span>Supervisor: </span>{{ patient.supervisor().fullname }}
          </template>
          <template v-else>Sin supervisor</template>
        </td>
        <td :title="$formatDatetime(patient.lastSignInAt)">
          {{ $minifyUpdatedAt(patient.lastSignInAt) || "Sin actividad" }}
        </td>
        <td :title="$formatDatetime(patient.updatedAt)">{{ $minifyUpdatedAt(patient.updatedAt) }}</td>
        <td class="actions">
          <ObjectActions
            v-if="$can('startSupervision', patient) || $can('stopSupervision', patient)"
            :patient="patient"
          />
        </td>
      </tr>
    </tbody>
  </table>
  <TableActions
    class="footer"
    :resources="patients"
    route="admin-patients"
    :filters="$store.state.filters.adminPatients"
    label="pacientes"
  />
</template>

<script setup>
import ObjectActions from "./ObjectActions";

defineProps({ patients: { type: Object, required: true } });

function routines(patient) {
  return {
    name: "admin-patients-show",
    params: { id: patient.id },
    query: { tab: "Rutinas Activas" }
  };
}
</script>

<style scoped>
table { width: 100%; table-layout: fixed; border-collapse: collapse; text-align: left }
th, td { padding: 0 8px; border-block: 1px solid #e6ecef; overflow-wrap: anywhere }
th { background: #f7f9fb; color: var(--muted); font-size: 13px; height: 40px }
:is(th, td):first-child { width: 36%; padding-left: 24px }
:is(th, td):last-child { width: 72px; padding-right: 20px }
td:not(:first-child) { font-size: 14px; color: #3a515f }
tbody tr { position: relative }
tbody tr:has(a):is(:hover, :focus-within) { background: #f0fbfb }
.person {
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 68px;
  padding: 9px 0;
  color: inherit;
  text-decoration: none;
}
a.person::after { content: ""; position: absolute; inset: 0 }
.actions { position: relative }
.person div { min-width: 0 }
small { display: block; margin-top: 2px; color: var(--muted); font-size: 13px }
.supervisor span { display: none }
.footer { padding: 6px 20px 6px 24px }
@media (max-width: 760px) {
  table, tbody { display: block }
  thead, td:nth-child(3), td:nth-child(4) { display: none }
  tr {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 44px;
    align-items: center;
    border-top: 1px solid var(--line);
    padding: 10px 10px 10px 14px;
  }
  tr td:is(:first-child, :last-child, .supervisor) { border: 0; width: auto; padding: 0 }
  .actions { grid-column: 2; grid-row: 1/3 }
  .person { gap: 10px; padding: 0; min-height: 44px }
  small { letter-spacing: -.02em; text-wrap: balance }
  tr td.supervisor { padding: 2px 0 0 50px; font-size: 13px; color: var(--muted) }
  .supervisor span { display: inline }
  .footer { padding: 4px 10px 4px 14px; border-top: 1px solid var(--line) }
}
</style>
