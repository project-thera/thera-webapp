import { configure, defineRule, Field, Form } from "vee-validate";
import {
  email,
  integer,
  max_value,
  mimes,
  min_value,
  required,
  size
} from "@vee-validate/rules";

const messages = {
  required: "no puede estar en blanco",
  email: "debe ser un email válido",
  min_value: "valor no permitido",
  max_value: "valor no permitido",
  integer: "debe ser un número entero",
  mimes: "formato no permitido",
  size: "tamañano no permitido",
  numeric: "debe ser un número",
  password: "las contraseñas deben coincidir"
};

export function installVeeValidate(app) {
  app.component("Form", Form);
  app.component("Field", Field);

  defineRule("required", required);
  defineRule("email", email);
  defineRule("min_value", min_value);
  defineRule("max_value", max_value);
  defineRule("integer", integer);
  defineRule("mimes", mimes);
  defineRule("size", size);
  defineRule("numeric", value => {
    if (value === null || value === undefined || value === "") return true;
    return /^-?\d+(\.\d+)?$/.test(String(value));
  });
  defineRule("password", (value, [target]) => value === target);

  configure({
    generateMessage: context => messages[context.rule.name] || "valor no permitido"
  });
}
