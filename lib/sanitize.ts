const ALLOWED_TAGS = new Set([
  'p', 'br', 'hr', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'ul', 'ol', 'li', 'dl', 'dt', 'dd',
  'strong', 'b', 'em', 'i', 'u', 's', 'mark', 'small', 'sub', 'sup',
  'blockquote', 'code', 'pre', 'a', 'img',
  'figure', 'figcaption', 'span', 'div',
  'table', 'thead', 'tbody', 'tr', 'th', 'td',
]);

const ALLOWED_GLOBAL_ATTRS = new Set(['class', 'title', 'lang', 'dir']);

const ALLOWED_TAG_ATTRS: Record<string, Set<string>> = {
  a: new Set(['href', 'target', 'rel']),
  img: new Set(['src', 'alt', 'width', 'height', 'loading']),
  td: new Set(['colspan', 'rowspan']),
  th: new Set(['colspan', 'rowspan', 'scope']),
  table: new Set(['summary']),
};

function isSafeUrl(value: string): boolean {
  const lower = value.trim().toLowerCase();
  if (lower.startsWith('javascript:') || lower.startsWith('vbscript:') || lower.startsWith('data:')) {
    return false;
  }
  return true;
}

function sanitizeAttrs(tag: string, raw: string): string {
  const attrRe = /([a-zA-Z-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
  const tagAttrs = ALLOWED_TAG_ATTRS[tag] ?? new Set<string>();
  const kept: string[] = [];
  let m: RegExpExecArray | null;

  while ((m = attrRe.exec(raw)) !== null) {
    const name = m[1].toLowerCase();
    if (name.startsWith('on')) continue;
    if (name === 'style') continue;
    if (!ALLOWED_GLOBAL_ATTRS.has(name) && !tagAttrs.has(name)) continue;

    const value = m[2] ?? m[3] ?? m[4];
    if (value === undefined) {
      kept.push(` ${name}`);
      continue;
    }
    if ((name === 'href' || name === 'src') && !isSafeUrl(value)) continue;
    kept.push(` ${name}="${value.replace(/"/g, '&quot;')}"`);
  }

  return kept.join('');
}

export function sanitizeHtml(input: string): string {
  const tagRe = /<!--[\s\S]*?-->|<\/?[A-Za-z][^>]*>|[^<]+/g;
  const parts = input.match(tagRe);
  if (!parts) return input;

  const out: string[] = [];

  for (const part of parts) {
    if (part.startsWith('<!--')) {
      continue;
    }
    if (part.startsWith('</')) {
      const name = part.slice(2).split(/[\s>]/)[0].toLowerCase();
      if (ALLOWED_TAGS.has(name)) {
        out.push(`</${name}>`);
      }
      continue;
    }
    if (part.startsWith('<')) {
      const m = /^<\/?([A-Za-z][A-Za-z0-9]*)([^>]*)\/?>$/.exec(part);
      if (!m) continue;
      const name = m[1].toLowerCase();
      if (!ALLOWED_TAGS.has(name)) continue;
      const selfClosing = /\/>$/.test(part);
      out.push(`<${name}${sanitizeAttrs(name, m[2])}${selfClosing ? ' /' : ''}>`);
      continue;
    }
    out.push(part);
  }

  return out.join('');
}
