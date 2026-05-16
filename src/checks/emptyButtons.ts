import type { Issue } from "../types"

export function checkEmptyButtons(doc: Document): Issue[] {
  return [...doc.querySelectorAll("button")]
    .filter(button => button.textContent.trim() === "")
    .map(button => ({
      label: "Empty button",
      severity: "error" as const,
      msg: "Button element has no text content",
      detail: button.outerHTML.slice(0, 160),
      fix: "Add text content to this button that describes its action. Example: <button>Submit</button>"
    }))
}