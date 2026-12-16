import moment from "moment";
import "moment/locale/es";

import { reactive } from "vue";

moment.locale("es");

export const toastState = reactive({
  show: false,
  text: "",
  color: "success"
});

function showToast(text, color) {
  toastState.text = text;
  toastState.color = color;
  toastState.show = true;
}

const toasted = {
  success(message) {
    showToast(message, "success");
  },
  error(message) {
    showToast(message, "error");
  }
};

function createBus() {
  const listeners = {};

  return {
    $on(event, handler) {
      (listeners[event] ||= []).push(handler);
    },
    $off(event, handler) {
      if (!handler) {
        delete listeners[event];
        return;
      }

      listeners[event] = (listeners[event] || []).filter(fn => fn !== handler);
    },
    $emit(event, ...args) {
      (listeners[event] || []).slice().forEach(handler => handler(...args));
    }
  };
}

export function installGlobals(app, { axios, serverParameters } = {}) {
  const properties = app.config.globalProperties;

  properties.$moment = moment;
  properties.$bus = createBus();
  properties.$toasted = toasted;
  properties.$axios = axios;
  properties.$serverParameters = serverParameters;

  properties.$formatDate = function(date) {
    if (!date) return null;
    return this.$moment(date, "YYYY-MM-DD").format("DD/MM/YYYY");
  };

  properties.$parseDate = function(date) {
    if (!date) return null;
    return this.$moment(date, "DD/MM/YYYY").format("YYYY-MM-DD");
  };

  properties.$formatDatetime = function(datetime) {
    if (!datetime) return null;
    return this.$moment(datetime).format("DD/MM/YYYY HH:mm:ss");
  };

  properties.$fromNow = function(datetime) {
    if (!datetime) return null;
    return this.$moment(datetime).fromNow();
  };

  properties.$minifyUpdatedAt = function(datetime) {
    if (!datetime) return null;

    if (this.$moment().isSame(datetime, "year")) {
      if (this.$moment().isSame(datetime, "day")) {
        return this.$moment(datetime).format("HH:mm");
      }

      return this.$moment(datetime).format("D MMM YYYY");
    }

    return this.$moment(datetime).format("DD/MM/YY");
  };

  properties.$setFileData = async function(
    file,
    object,
    attribute,
    validate = null
  ) {
    if (!file) return;

    let result = { valid: true };

    if (validate) {
      result = await validate(file);
    }

    if (result.valid) {
      const reader = new FileReader();

      reader.onloadend = function(event) {
        object[attribute] = event.target.result;
      };

      reader.readAsDataURL(file);
    }
  };
}
