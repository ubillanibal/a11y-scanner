import type { Issue } from "../types"

export function checkMissingLabel(doc: Document): Issue[] {
  const selector = "input:not([type='hidden']):not([type='submit']):not([type='button']):not([type='reset']), select, textarea"

  return [...doc.querySelectorAll(selector)]
    .filter(el => {
      const id = el.getAttribute("id")
      const hasLabel = id && doc.querySelector(`label[for="${id}"]`)
      const hasAriaLabel = el.getAttribute("aria-label") || el.getAttribute("aria-labelledby")
      const wrappedInLabel = el.closest("label")
      return !hasLabel && !hasAriaLabel && !wrappedInLabel
    })
    .map(el => ({
      label: "Missing label",
      severity: "error" as const,
      msg: `<${el.tagName.toLowerCase()}> has no associated label`,
      detail: el.outerHTML.slice(0, 80),
      fix: `Add a label for this form control. Example: <label for="name">Name</label><input id="name" type="text">`
    }))
}