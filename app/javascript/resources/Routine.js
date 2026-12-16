import APILibrary from "@/resources/APILibrary";
import BaseResource from "@/resources/BaseResource";

import "./Exercise";
import "./RoutineExercise";

class Routine extends BaseResource {
  // required by active-resource
  // https://github.com/nicklandgrebe/active-resource.js/issues/47
  static className = "Routine";
  static queryName = "routines";

  // required by @casl/ability
  // https://stackoverflow.com/questions/57677510/casl-is-not-working-properly-in-vue-production-mode
  static modelName = "Routine";

  static define() {
    this.attributes("id", "name", "daily_limit", "supervisorId", "patientId");

    // this.belongsTo("patient", { className: "User" });
    // this.belongsTo("supervisor", { className: "User" });

    this.hasMany("exercises");
    this.hasMany("routineExercises");
  }

  toString() {
    return `Rutina ${this.name}`;
  }

  static forPatient(patientId, { discarded, page, perPage }) {
    // The nested user endpoint applies the discarded filter to the user.
    return this.where({ patientId, discarded })
      .includes({ routineExercises: ["exercise"] })
      .order({ updatedAt: "desc", id: "desc" })
      .page(page)
      .perPage(perPage)
      .all();
  }
}

export default APILibrary.createResource(Routine);
