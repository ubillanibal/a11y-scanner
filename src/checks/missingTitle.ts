import type { Issue } from "../types"

export function checkMissingTitle(doc: Document): Issue[] {
    const title = doc.querySelector("title")
    if (title === null) {
        return [{
            label: "Missing title",
            severity: "error" as const,
            msg: "Document is missing a title element",
            fix: "Add a title element to the head of the document that describes the page. Example: <head><title>Home - My Website</title></head>"
        }]
    }
    else if (title.textContent.trim() === "") {
        return [{
            label: "Empty title",
            severity: "error" as const,
            msg: "Title element has no text content",
            fix: "Add text content to the title element that describes the page. Example: <title>Home - My Website</title>"
        }]
    }
    return []
}