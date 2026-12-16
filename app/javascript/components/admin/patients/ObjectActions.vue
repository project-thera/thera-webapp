<template>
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
