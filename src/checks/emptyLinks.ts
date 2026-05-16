import type { Issue } from "../types"

export function checkEmptyLinks(doc: Document): Issue[] {
  return [...doc.querySelectorAll("a")]
    .filter(a => {
      const text = a.textContent.trim()
      const ariaLabel = a.getAttribute("aria-label")
      const imgWithAlt = a.querySelector("img[alt]")
      return !text && !ariaLabel && !imgWithAlt
    })
    .map(a => ({
      label: "Empty link",
      severity: "error" as const,
      msg: "Link has no accessible text",
      detail: a.outerHTML,
      fix: "Add text content, an aria-label, or an image with alt text inside this link. Example: <a href=\"/home\">Home</a>"
    }))
}