import { createVuetify } from "vuetify";
import * as components from "vuetify/components";
import * as directives from "vuetify/directives";
import { aliases, mdi } from "vuetify/iconsets/mdi-svg";
import { es } from "vuetify/locale";
import "vuetify/styles";

import { icons } from "@/plugins/icons";

export default createVuetify({
  components,
  directives,
  locale: {
    locale: "es",
    fallback: "es",
    messages: { es }
  },
  icons: {
    defaultSet: "mdi",
    aliases: {
      ...aliases,
      ...icons
    },
    sets: { mdi }
  },
  defaults: {
    VBtn: {
      rounded: true,
      class: "text-none"
    },
    VTextField: { variant: "outlined" },
    VTextarea: { variant: "outlined" },
    VSelect: { variant: "outlined" }
  },
  theme: {
    themes: {
      light: {
        colors: {
          primary: "#00b1c7"
        }
      }
    }
  }
});
