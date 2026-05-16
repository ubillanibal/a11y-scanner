import type { Issue } from "../types"

export function checkMissingAlt(doc: Document): Issue[] {
  return [...doc.querySelectorAll("img")]
    .filter(img => img.getAttribute("alt") === null)
    .map(img => ({
      label: "Missing alt text",
      severity: "error" as const,
      msg: "Image is missing an alt attribute",
      detail: img.outerHTML.slice(0, 80),
      fix: "Add an alt attribute to this image that describes what it shows. Example: <img src=\"photo.jpg\" alt=\"Two people shaking hands at a meeting\">"
    }))
}