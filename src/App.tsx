import {useState} from "react";
import {checkMissingAlt} from "./checks/missingAlt";
import {checkMissingLang} from "./checks/missingLang";
import {checkMissingTitle} from "./checks/missingTitle";
import {checkEmptyButtons} from "./checks/emptyButtons";
import {checkEmptyLinks} from "./checks/emptyLinks";
import {checkHeadingOrder} from "./checks/headingOrder";
import {checkMissingLabel} from "./checks/missingLabel";
import type {Issue} from "./types";

const parser = new DOMParser();

function runChecks(html: string): Issue[] {
  const doc = parser.parseFromString(html, "text/html");
  return [
    ...checkMissingAlt(doc),
    ...checkMissingLang(doc),
    ...checkMissingTitle(doc),
    ...checkEmptyButtons(doc),
    ...checkEmptyLinks(doc),
    ...checkHeadingOrder(doc),
    ...checkMissingLabel(doc),
  ];
}

function groupByLabel(issues: Issue[]): Record<string, Issue[]> {
  return issues.reduce(
    (acc, issue) => {
      if (!acc[issue.label]) acc[issue.label] = [];
      acc[issue.label].push(issue);
      return acc;
    },
    {} as Record<string, Issue[]>,
  );
}

function App() {
  const [html, setHtml] = useState("");
  const [issues, setIssues] = useState<Issue[] | null>(null);

  const errors = issues?.filter((i) => i.severity === "error").length ?? 0;
  const warnings = issues?.filter((i) => i.severity === "warning").length ?? 0;
  const grouped = issues ? groupByLabel(issues) : {};

  function handleScan() {
    if (!html.trim()) return;
    setIssues(runChecks(html));
  }

  return (
    <div style={{maxWidth: 720, margin: "0 auto", padding: "2rem 1rem"}}>
      <h1>a11y scanner</h1>
      <p style={{color: "var(--text-secondary)", marginBottom: "1rem"}}>
        Open your page, hit Ctrl+U, select all, paste below.
      </p>

      <textarea
        value={html}
        onChange={(e) => setHtml(e.target.value)}
        placeholder="<html>...</html>"
        rows={8}
      />

      <button onClick={handleScan}>Scan</button>

      {issues !== null && (
        <div style={{marginTop: "2rem"}}>
          {/* Summary */}
          <div style={{display: "flex", gap: 12, marginBottom: "1.5rem"}}>
            <div
              style={{
                flex: 1,
                padding: "12px 16px",
                borderRadius: 8,
                background: "var(--bg-secondary)",
                border: "1px solid var(--border)",
              }}
            >
              <div style={{fontSize: 13, color: "var(--text-secondary)"}}>
                Total
              </div>
              <div style={{fontSize: 28, fontWeight: 600}}>{issues.length}</div>
            </div>
            <div
              style={{
                flex: 1,
                padding: "12px 16px",
                borderRadius: 8,
                background: "var(--error-bg)",
                border: `1px solid var(--error-border)`,
              }}
            >
              <div style={{fontSize: 13, color: "var(--error-text)"}}>
                Errors
              </div>
              <div
                style={{
                  fontSize: 28,
                  fontWeight: 600,
                  color: "var(--error-text)",
                }}
              >
                {errors}
              </div>
            </div>
            <div
              style={{
                flex: 1,
                padding: "12px 16px",
                borderRadius: 8,
                background: "var(--warning-bg)",
                border: `1px solid var(--warning-border)`,
              }}
            >
              <div style={{fontSize: 13, color: "var(--warning-text)"}}>
                Warnings
              </div>
              <div
                style={{
                  fontSize: 28,
                  fontWeight: 600,
                  color: "var(--warning-text)",
                }}
              >
                {warnings}
              </div>
            </div>
          </div>

          {/* All clear */}
          {issues.length === 0 && (
            <div
              style={{
                padding: "16px",
                borderRadius: 8,
                background: "var(--success-bg)",
                border: "1px solid var(--success-border)",
                color: "var(--success-text)",
                fontWeight: 500,
              }}
            >
              ✅ No issues found — looking good!
            </div>
          )}

          {/* Grouped issues */}
          {Object.entries(grouped).map(([label, groupIssues]) => {
            const severity = groupIssues[0].severity;
            const borderColor =
              severity === "error"
                ? "var(--error-border)"
                : "var(--warning-border)";
            const headerBg =
              severity === "error" ? "var(--error-bg)" : "var(--warning-bg)";
            const textColor =
              severity === "error"
                ? "var(--error-text)"
                : "var(--warning-text)";

            return (
              <div
                key={label}
                style={{
                  border: `1px solid ${borderColor}`,
                  borderRadius: 8,
                  marginBottom: 12,
                  overflow: "hidden",
                }}
              >
                {/* Group header */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "10px 14px",
                    background: headerBg,
                  }}
                >
                  <strong style={{color: textColor}}>{label}</strong>
                  <span
                    style={{
                      fontSize: 12,
                      padding: "2px 8px",
                      borderRadius: 4,
                      background: "white",
                      color: textColor,
                      border: `1px solid ${borderColor}`,
                    }}
                  >
                    {groupIssues.length} {severity}
                    {groupIssues.length > 1 ? "s" : ""}
                  </span>
                </div>

                {/* Fix hint — shown once per group */}
                <div
                  style={{
                    padding: "8px 14px",
                    fontSize: 13,
                    color: "var(--text-secondary)",
                    borderBottom: `1px solid var(--border)`,
                  }}
                >
                  💡 {groupIssues[0].fix}
                </div>

                {/* Individual instances */}
                {groupIssues.map((issue, i) => (
                  <div
                    key={i}
                    style={{
                      padding: "8px 14px",
                      borderBottom:
                        i < groupIssues.length - 1
                          ? `1px solid var(--border)`
                          : "none",
                      fontSize: 13,
                    }}
                  >
                    <div style={{color: "var(--text)"}}>{issue.msg}</div>
                    {issue.detail && (
                      <code
                        style={{
                          display: "block",
                          marginTop: 4,
                          fontSize: 11,
                          color: "var(--text-secondary)",
                          wordBreak: "break-all",
                        }}
                      >
                        {issue.detail}
                      </code>
                    )}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default App;
