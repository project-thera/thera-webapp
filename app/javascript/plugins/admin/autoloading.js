import {
  registerComponents,
  registerSharedComponents
} from "@/plugins/autoloading";

export function registerAdminComponents(app) {
  registerSharedComponents(app);

  const requireComponent = require.context(
    "@/components/admin/base",
    false,
    /\.vue$/
  );

  registerComponents(app, requireComponent);
}
