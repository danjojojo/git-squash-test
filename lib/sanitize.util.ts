import sanitizeHtml from "sanitize-html";

/**
 * Sanitizes CKEditor HTML and demotes h1 to h2, since each page already
 * renders its own h1 in the hero.
 */
export function sanitizeCkeditorHtml(html: string): string {
  return sanitizeHtml(html, {
    transformTags: { h1: "h2" },
  });
}
