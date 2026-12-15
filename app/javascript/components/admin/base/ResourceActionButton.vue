<template>
  <div>
    <v-list-item v-if="asList" @click.stop="requestAction">
      <v-list-item-title>{{ title }}</v-list-item-title>
    </v-list-item>
    <v-btn
      v-else
      icon
      :aria-label="title"
      :title="title"
      @click.stop="requestAction"
    >
      <slot />
    </v-btn>

    <v-dialog v-model="confirming" max-width="420">
      <v-card>
        <v-card-text class="pt-6">{{ confirmText }}</v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn variant="text" @click="confirming = false">
            {{ $t("views.actions.cancel") }}
          </v-btn>
          <v-btn color="primary" @click="confirm">{{ title }}</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
const CONFIRM_ACTIONS = ["discard", "destroy", "stop_supervision"];

export default {
  props: {
    resource: {
      type: Object,
      required: true
    },
    method: {
      type: String,
      default: "post"
    },
    action: {
      type: String,
      required: true
    },
    title: {
      type: String,
      default: ""
    },
    message: {
      type: String,
      default: "La operación se realizo con éxito"
    },
    asList: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      confirming: false
    };
  },
  computed: {
    needsConfirm() {
      return CONFIRM_ACTIONS.includes(this.action);
    },
    confirmText() {
      return this.$t("views.commons.confirmation", { action: this.title });
    }
  },
  methods: {
    requestAction() {
      if (this.needsConfirm) {
        this.confirming = true;
        return;
      }

      this.callAction();
    },
    confirm() {
      this.confirming = false;
      this.callAction();
    },
    callAction: function() {
      const _this = this;
      // FIXME please
      const message = _this.message;

      if (this.action == "destroy") {
        this.resource
          .destroy()
          .then(() => {
            this.$bus.$emit("update:resource");

            _this.$toasted.success(_this.message);
          })
          .catch(() => {
            _this.$toasted.error(this.resource.getErrorsAsString());
          });
      } else {
        this.resource[this.method](this.action, function(resource) {
          if (resource.valid()) {
            _this.$bus.$emit("update:resource");

            _this.$toasted.success(message);
          } else {
            _this.$toasted.error(resource.getErrorsAsString());
          }
        });
      }
    }
  }
};
</script>
