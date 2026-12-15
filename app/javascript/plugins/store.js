import { createStore } from "vuex";
import filters from "@/store/filters";
import user from "@/store/UserStore";

export default createStore({
  modules: {
    user,
    filters
  }
});
