/**
 * Dependency direction: apps -> adapters -> core. Core holds the rules and the
 * ports; it imports nothing of ours, so a provider can be swapped without
 * touching a rule. An adapter implements ports and imports only core.
 */
/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: "core-imports-nothing-of-ours",
      severity: "error",
      from: { path: "^packages/core/src" },
      to: { path: ["^packages/adapters/", "^apps/"] },
    },
    {
      name: "adapters-import-only-core",
      severity: "error",
      from: { path: "^packages/adapters/([^/]+)/src" },
      to: { path: ["^apps/", "^packages/adapters/(?!$1/)"] },
    },
    {
      name: "apps-do-not-import-each-other",
      severity: "error",
      from: { path: "^apps/([^/]+)/" },
      to: { path: "^apps/(?!$1/)" },
    },
    { name: "no-circular", severity: "error", from: {}, to: { circular: true } },
  ],
  options: {
    doNotFollow: { path: "node_modules" },
    exclude: { path: "(^|/)(dist|node_modules)/" },
    tsConfig: { fileName: "tsconfig.json" },
    enhancedResolveOptions: { exportsFields: ["exports"], conditionNames: ["import", "types"] },
  },
};
