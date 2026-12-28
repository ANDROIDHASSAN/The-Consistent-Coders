export function normalizeSkillTags(tags = [], maxTags = 10) {
  if (!Array.isArray(tags)) return [];

  const seen = new Set();
  const result = [];

  for (const raw of tags) {
    if (typeof raw !== "string") continue;
    const cleaned = raw.trim().replace(/\s+/g, " ");
    if (!cleaned || cleaned.length > 30) continue;

    const key = cleaned.toLowerCase();
    if (seen.has(key)) continue;

    seen.add(key);
    result.push(cleaned);
    if (result.length >= maxTags) break;
  }

  return result;
}
