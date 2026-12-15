import upperFirst from "lodash/upperFirst";
import camelCase from "lodash/camelCase";

export function registerComponents(app, requireComponent) {
  requireComponent.keys().forEach(fileName => {
    const componentConfig = requireComponent(fileName);
    const componentName = upperFirst(
      camelCase(
        fileName
          .split("/")
          .pop()
          .replace(/\.\w+$/, "")
      )
    );

    app.component(componentName, componentConfig.default || componentConfig);
  });
}

export function registerSharedComponents(app) {
  const requireComponent = require.context(
    "@/components/base",
    false,
    /\.vue$/
  );

  registerComponents(app, requireComponent);
}
