import type { Issue } from "../types"

export function checkHeadingOrder(doc: Document): Issue[] {
  const headings = [...doc.querySelectorAll("h1,h2,h3,h4,h5,h6")]
  const issues: Issue[] = []

  for (let i = 1; i < headings.length; i++) {
    const prev = parseInt(headings[i - 1].tagName[1])
    const curr = parseInt(headings[i].tagName[1])
    if (curr - prev > 1) {
      issues.push({
        label: "Heading order",
        severity: "warning" as const,
        msg: `Heading jumps from h${prev} to h${curr}`,
        detail: headings[i].outerHTML.slice(0, 80),
        fix: `Ensure that heading levels only increase by one at a time. Example: <h${prev + 1}>Subheading</h${prev + 1}>`
      })
    }
  }

  return issues
}