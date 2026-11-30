import fs from "fs"
import { parseDocument } from "yaml"

// EDIT THIS LINE to change the menu order (use the file names, without .md)
const ORDER = ["lab-environment", "field-notes", "resume", "toolkit", "contact"]

const f = "quartz.config.yaml"
const doc = parseDocument(fs.readFileSync(f, "utf8"))
for (const p of doc.get("plugins").items) {
  if (p.get("source") === "@quartz-community/explorer") {
    const opts = p.get("options")
    opts.delete("sort")
    opts.set("sortFn", `(a, b) => { const o = ${JSON.stringify(ORDER)}; const r = (n) => { const i = o.indexOf(n.slugSegment); return i < 0 ? 999 : i }; return r(a) - r(b) }`)
    console.log("Menu order set: " + ORDER.join(" > "))
  }
}
fs.writeFileSync(f, doc.toString())
