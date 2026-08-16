const ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

/**
 * Renders the one piece of Markdown the project copy actually uses: `**bold**`.
 *
 * The input is escaped first, so the only tags that can reach the output are
 * the <strong> pairs this function emits itself. Safe to pass to `set:html`.
 */
export function emphasise(text: string): string {
  return text
    .replace(/[&<>"']/g, (char) => ESCAPES[char] ?? char)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}
