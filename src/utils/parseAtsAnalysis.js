/**
 * The backend (prompts/ats_prompt.py) now returns ats_analysis as
 * structured JSON: { match_score, matching_skills, missing_keywords,
 * strengths, weaknesses, recommendation }. This is the primary path —
 * genuine structure from the source, not a guess.
 *
 * If that JSON is ever malformed (a bad LLM response slipping through),
 * this falls back to the older heuristic prose parser so the page still
 * renders something reasonable instead of breaking.
 */

function tryParseJson(rawText) {
  let text = rawText.trim();
  const fenceMatch = text.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
  if (fenceMatch) text = fenceMatch[1];

  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function buildSectionsFromStructuredData(data) {
  const sections = [];

  const strengthItems = [
    ...(data.strengths || []),
    ...(data.matching_skills || []),
  ];
  if (strengthItems.length > 0) {
    sections.push({
      key: "strengths",
      label: "Strengths & Matching Skills",
      tone: "positive",
      icon: "✓",
      items: strengthItems,
    });
  }

  const gapItems = [
    ...(data.weaknesses || []),
    ...(data.missing_keywords || []),
  ];
  if (gapItems.length > 0) {
    sections.push({
      key: "gaps",
      label: "Gaps, Weaknesses & Missing Keywords",
      tone: "negative",
      icon: "✕",
      items: gapItems,
    });
  }

  if (data.recommendation) {
    sections.push({
      key: "recommendation",
      label: "Recommendation",
      tone: "neutral",
      icon: "→",
      items: [data.recommendation],
    });
  }

  return { sections, hasStructure: sections.length > 0, raw: JSON.stringify(data) };
}

// ---- Fallback heuristic parser (for malformed/legacy prose responses) ----

const SECTION_DEFS = [
  {
    key: "strengths",
    label: "Strengths & Matching Skills",
    tone: "positive",
    icon: "✓",
    match: /^(strengths?|strong matches?|matching skills?|what (you|the candidate) does? well|matching (qualifications))\s*:?\s*$/i,
  },
  {
    key: "gaps",
    label: "Gaps, Weaknesses & Missing Keywords",
    tone: "negative",
    icon: "✕",
    match: /^(gaps?|weaknesses|missing keywords?|areas? for improvement|what'?s missing|missing (skills|qualifications))\s*:?\s*$/i,
  },
  {
    key: "recommendations",
    label: "Recommendation",
    tone: "neutral",
    icon: "→",
    match: /^(recommendations?|suggestions?|next steps?|how to improve)\s*:?\s*$/i,
  },
  {
    key: "summary",
    label: "Summary",
    tone: "neutral",
    icon: "•",
    match: /^(overall|summary|verdict|conclusion)\s*:?\s*$/i,
  },
];

const SKIP_LINE = /^(match analysis|match score\b.*)$/i;

function cleanLine(line) {
  return line
    .replace(/^#{1,6}\s*/, "")
    .replace(/^\*\*(.+)\*\*$/, "$1")
    .replace(/^\d+[.)]\s*/, "")
    .trim();
}

function stripBulletMarker(line) {
  return line
    .replace(/^[\s]*[-*•]\s*|^\s*\d+[.)]\s*/, "")
    .replace(/\*\*/g, "")
    .trim();
}

function parseHeuristic(rawText) {
  const lines = rawText
    .split("\n")
    .map((l) => cleanLine(l.trim()))
    .filter(Boolean)
    .filter((l) => !SKIP_LINE.test(l));

  const sections = [];
  let current = null;

  for (const line of lines) {
    const headerDef = SECTION_DEFS.find((def) => def.match.test(line));
    if (headerDef) {
      const existing = sections.find((s) => s.key === headerDef.key);
      current = existing || { ...headerDef, items: [] };
      if (!existing) sections.push(current);
      continue;
    }

    const item = stripBulletMarker(line);
    if (!item) continue;

    if (!current) {
      current = { ...SECTION_DEFS.find((d) => d.key === "summary"), items: [] };
      sections.push(current);
    }
    current.items.push(item);
  }

  const hasStructure = sections.some((s) => s.key !== "summary") && sections.length > 0;
  return { sections, hasStructure, raw: rawText };
}

export function parseAtsAnalysis(rawText) {
  if (!rawText || !rawText.trim()) {
    return { sections: [], hasStructure: false, raw: rawText };
  }

  const structured = tryParseJson(rawText);
  if (structured && typeof structured === "object") {
    return buildSectionsFromStructuredData(structured);
  }

  return parseHeuristic(rawText);
}
