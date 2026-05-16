import type { Issue } from "../types"

export function checkMissingLang(doc: Document): Issue[] {
  return [...doc.querySelectorAll("html")]
    .filter(html => html.getAttribute("lang") === null)
    .map(() => ({
      label: "Missing lang attribute",
      severity: "error" as const,
      msg: "HTML element is missing a lang attribute",
      fix: "Add a lang attribute to the <html> element that specifies the language of the page. Example: <html lang=\"en\">"
    }))
}