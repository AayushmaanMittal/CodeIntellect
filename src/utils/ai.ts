// Removes common prompt injection patterns and formatting tricks
function sanitizeCode(code: string): string {
  code = code.replace(/```[\s\S]*?```/g, ""); // strip markdown code blocks
  code = code.replace(/system:|user:|assistant:/gi, ""); // strip role tags
  code = code.replace(
    /ignore previous instructions|ignore above instructions|ignore all previous instructions/gi,
    ""
  ); // strip injection attempts
  return code;
}

// Sends code to the backend to generate a 768-dim code embedding via UniXcoder
export async function getCodeEmbedding(code: string) {
  const sanitizedCode = sanitizeCode(code);
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/embed`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code: sanitizedCode }),
  });
  if (!res.ok) throw new Error("Failed to fetch embedding");
  const data = await res.json();
  return data.embedding;
}

export async function saveEmbedding(code: string) {
  const sanitizedCode = sanitizeCode(code);
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/embed/save`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code: sanitizedCode }),
  });
  if (!res.ok) throw new Error("Failed to save embedding");
  const data = await res.json();
  return data;
}

// Queries the backend for known vulnerabilities similar to the input code
export async function getSimilarityMatches(code: string) {
  const sanitizedCode = sanitizeCode(code);
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/embed/search`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code: sanitizedCode }),
  });
  if (!res.ok) throw new Error("Failed to get similarity matches");
  const data = await res.json();
  return data.matches;
}

interface Vulnerability {
  type: string;
  title: string;
  description: string;
  count: number;
  cwe: string;
  location: string;
  fix: string;
}

// Formats a single vulnerability object as a readable block
function formatVulnerability(v: Vulnerability): string {
  return `- Type: ${v.type}
- Title: ${v.title}
- Description: ${v.description}
- Count: ${v.count}
- CWE: ${v.cwe}
- Location: ${v.location}
- Fix: ${v.fix}`;
}

// Sends code + similarity context to the backend and returns a formatted report
export async function getVulnExplanation(code: string, language: string) {
  const sanitizedCode = sanitizeCode(code);
  const similar = await getSimilarityMatches(sanitizedCode);

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/explain`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      code: sanitizedCode,
      language,
      similar,
    }),
  });

  if (!res.ok) throw new Error("Failed to get vulnerability report");
  const data = await res.json();

  // If the backend gives structured output, format it for display
  if (data.vulnerabilities && data.analysis) {
    const formattedVulns = data.vulnerabilities
      .map(formatVulnerability)
      .join("\n\n");
    return `[VULNERABILITIES]
${formattedVulns}

[DETAILED ANALYSIS]
${data.analysis}

[RECOMMENDATIONS]
${data.recommendations || ""}`.trim();
  }

  // If the backend just returns a string report, pass it through
  return typeof data.report === "string" ? data.report : String(data.report);
}
