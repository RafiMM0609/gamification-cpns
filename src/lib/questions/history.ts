// Keep the existing progress JSON format. Shorten known IDs only on GET requests.
export const HISTORY_LIMIT = 800;
const prefixes = ["twk-", "tkp-", "tiu-verb-"];
const letters = "wpv";

export function encodeHistory(ids: string[]): string {
  return ids.slice(-HISTORY_LIMIT).flatMap(id => {
    const i = prefixes.findIndex(p => id.startsWith(p));
    if (i < 0) return [];
    const suffix = id.slice(prefixes[i].length);
    return /^\d{1,4}$/.test(suffix) ? [letters[i]+suffix] : [];
  }).join(".");
}

export function readHistory(params: URLSearchParams): string[] {
  const history = params.get("seen");
  if (!history) {
    return (params.get("excludeIds") ?? "").split(",").map(id => id.trim()).filter(Boolean).slice(-HISTORY_LIMIT);
  }
  return history.split(".").slice(-HISTORY_LIMIT).flatMap(token => {
    if (!/^[wpv]\d{1,4}$/.test(token)) return [];
    return [prefixes[letters.indexOf(token[0])] + token.slice(1)];
  });
}
