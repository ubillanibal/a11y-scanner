export type Severity = "error" | "warning"

export interface Issue {
  msg: string
  detail?: string
  severity: Severity
  label: string
  fix: string
}