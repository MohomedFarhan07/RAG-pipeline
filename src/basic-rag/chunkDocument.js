export function chunkDocument(text) {
  if (typeof text !== "string") {
    throw new Error("chunkDocument expects a string");
  }

  const chunks = text
    .trim()
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter((paragraph) => paragraph.length > 0);

  return chunks;
}