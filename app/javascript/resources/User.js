import APILibrary from "@/resources/APILibrary";
import BaseResource, { PAGE_SIZE } from "@/resources/BaseResource";

import "./Group";
import "./Routine";
import "./RoutineIntent";
import "./GameReward";
import "./PatientVideo";

class User extends BaseResource {
  // required by active-resource
  // https://github.com/nicklandgrebe/active-resource.js/issues/47
  static className = "User";
  static queryName = "users";

  // required by @casl/ability
  // https://stackoverflow.com/questions/57677510/casl-is-not-working-properly-in-vue-production-mode
  static modelName = "User";

  static define() {
    this.attributes(
      "username",
      "fullname",
      "file",
      "discarded",
      "lastSignInAt",
      "lastSignInIp",
      "supervisorId",
      "groupIds"
    );

    this.belongsTo("supervisor", { className: "User" });
    this.belongsTo("gameReward");

    this.hasMany("groups");
    this.hasMany("routines");
    this.hasMany("routineIntents");
    this.hasMany("patientVideos");
  }

  toString() {
    return `${this.fullname}`;
  }

  patientToString() {
    return `${this.fullname}`;
  }

  static async listPatients(params) {
    const { page, order, ...filters } = params;
    const sort = order === "name" || order === "reverse"
      ? { fullname: order === "name" ? "asc" : "desc", id: "asc" }
      : { updatedAt: "desc", id: "desc" };

    const res = await this.where(filters)
      .includes("supervisor")
      .where({ patients: true })
      .order(sort)
      .perPage(PAGE_SIZE)
      .page(page)
      .all();

    return res;
  }
}

export default APILibrary.createResource(User);
