/**
 * Decodes HTML entities to their actual characters.
 * Converts &#xHEX; and &#DEC; to actual unicode characters.
 * Example: "Hello &#x1f602;" → "Hello 😂"
 */
export function decodeHtmlEntities(text: string): string {
  const textarea = document && document.createElement("textarea");
  textarea.innerHTML = text;
  return textarea.value;
}
