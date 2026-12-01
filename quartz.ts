import { componentRegistry } from "./quartz/components/registry"
import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"

// Sidebar menu order. Callback options can't live in quartz.config.yaml,
// so they're set here (must run before loadQuartzConfig).
componentRegistry.setOptionOverrides("@quartz-community/explorer", {
  // Kept as a single expression: the function is serialized and run in the
  // browser, so it can't use named helper functions.
  sortFn: (a, b) =>
    (["lab-environment", "lab-notes", "toolkit", "resume", "contact"].indexOf(a.slugSegment) + 1 || 999) -
    (["lab-environment", "lab-notes", "toolkit", "resume", "contact"].indexOf(b.slugSegment) + 1 || 999),
})

const config = await loadQuartzConfig()
export default config
export const layout = await loadQuartzLayout()
