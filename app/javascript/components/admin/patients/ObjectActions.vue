<template>
  <div>
    <div class="d-none d-md-block">
      <ResourceActionButton
        v-if="$can('startSupervision', patient)"
        :resource="patient"
        :title="$t('views.actions.startSupervision')"
        :message="
          $t('views.patients.startSupervision.notice', {
            patient: patient.patientToString()
          })
        "
        action="start_supervision"
      >
        <v-icon icon="$accountPlus"></v-icon>
      </ResourceActionButton>

      <ResourceActionButton
        v-if="$can('stopSupervision', patient)"
        :resource="patient"
        :title="$t('views.actions.stopSupervision')"
        :message="
          $t('views.patients.stopSupervision.notice', {
            patient: patient.patientToString()
          })
        "
        action="stop_supervision"
      >
        <v-icon icon="$accountMinus"></v-icon>
      </ResourceActionButton>
    </div>

    <div class="d-md-none">
    <MoreActions>
      <ResourceActionButton
        v-if="$can('startSupervision', patient)"
        as-list
        :resource="patient"
        :title="$t('views.actions.startSupervision')"
        :message="
          $t('views.patients.startSupervision.notice', {
            patient: patient.patientToString()
          })
        "
        action="start_supervision"
      />
      <ResourceActionButton
        v-if="$can('stopSupervision', patient)"
        as-list
        :resource="patient"
        :title="$t('views.actions.stopSupervision')"
        :message="
          $t('views.patients.stopSupervision.notice', {
            patient: patient.patientToString()
          })
        "
        action="stop_supervision"
      />
    </MoreActions>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    patient: {
      type: Object,
      required: true
    }
  }
};
</script>
