const NAMED_ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: '\u00a0',
  ensp: '\u2002',
  emsp: '\u2003',
  thinsp: '\u2009',
  zwnj: '\u200c',
  zwj: '\u200d',
  lrm: '\u200e',
  rlm: '\u200f',
  hellip: '\u2026',
  mdash: '\u2014',
  ndash: '\u2013',
  lsquo: '\u2018',
  rsquo: '\u2019',
  ldquo: '\u201c',
  rdquo: '\u201d',
  lsaquo: '\u2039',
  rsaquo: '\u203a',
  bull: '\u2022',
  middot: '\u00b7',
  dagger: '\u2020',
  Dagger: '\u2021',
  permil: '\u2030',
  copy: '\u00a9',
  reg: '\u00ae',
  trade: '\u2122',
  times: '\u00d7',
  divide: '\u00f7',
  plusmn: '\u00b1',
  laquo: '\u00ab',
  raquo: '\u00bb',
  deg: '\u00b0',
  micro: '\u00b5',
  para: '\u00b6',
  sect: '\u00a7',
  shy: '\u00ad',
  frac12: '\u00bd',
  frac14: '\u00bc',
  frac34: '\u00be',
  sup2: '\u00b2',
  sup3: '\u00b3',
  euro: '\u20ac',
  pound: '\u00a3',
  yen: '\u00a5',
  cent: '\u00a2',
  curren: '\u00a4',
  aacute: '\u00e1',
  Aacute: '\u00c1',
  eacute: '\u00e9',
  Eacute: '\u00c9',
  iacute: '\u00ed',
  Iacute: '\u00cd',
  oacute: '\u00f3',
  Oacute: '\u00d3',
  uacute: '\u00fa',
  Uacute: '\u00da',
  agrave: '\u00e0',
  Agrave: '\u00c0',
  egrave: '\u00e8',
  Egrave: '\u00c8',
  igrave: '\u00ec',
  Igrave: '\u00cc',
  ograve: '\u00f2',
  Ograve: '\u00d2',
  ugrave: '\u00f9',
  Ugrave: '\u00d9',
  atilde: '\u00e3',
  Atilde: '\u00c3',
  otilde: '\u00f5',
  Otilde: '\u00d5',
  ntilde: '\u00f1',
  Ntilde: '\u00d1',
  ccedil: '\u00e7',
  Ccedil: '\u00c7',
  auml: '\u00e4',
  Auml: '\u00c4',
  euml: '\u00eb',
  Euml: '\u00cb',
  iuml: '\u00ef',
  Iuml: '\u00cf',
  ouml: '\u00f6',
  Ouml: '\u00d6',
  uuml: '\u00fc',
  Uuml: '\u00dc',
  yuml: '\u00ff',
  Yuml: '\u0178',
  aring: '\u00e5',
  Aring: '\u00c5',
  aelig: '\u00e6',
  AElig: '\u00c6',
  szlig: '\u00df',
  oslash: '\u00f8',
  Oslash: '\u00d8',
  eth: '\u00f0',
  ETH: '\u00d0',
  thorn: '\u00fe',
  THORN: '\u00de',
};

function decodeEntities(input: string): string {
  return input.replace(
    /&(#[xX][0-9a-fA-F]+|#\d+|[a-zA-Z][a-zA-Z0-9]*);/g,
    (match, body: string) => {
      if (body[0] === '#') {
        const isHex = body[1] === 'x' || body[1] === 'X';
        const code = Number.parseInt(body.slice(isHex ? 2 : 1), isHex ? 16 : 10);
        if (!Number.isFinite(code) || code <= 0 || code > 0x10ffff) {
          return match;
        }
        return String.fromCodePoint(code);
      }
      return NAMED_ENTITIES[body] ?? match;
    },
  );
}

const VOID_TAGS: ReadonlySet<string> = new Set(['br', 'hr', 'img', 'wbr', 'area', 'base', 'col', 'embed', 'param', 'track', 'source']);

const DANGEROUS_TAGS: ReadonlySet<string> = new Set([
  'script', 'style', 'iframe', 'object', 'embed', 'form', 'link', 'meta', 'base',
  'svg', 'math', 'template', 'noscript', 'canvas', 'video', 'audio', 'textarea',
  'select', 'option', 'button', 'input', 'label', 'applet', 'frameset', 'frame',
  'html', 'head', 'title', 'body',
]);

const HEADING_LEVELS: ReadonlySet<string> = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']);

const INLINE_EMPHASIS: Record<string, (inner: string) => string> = {
  strong: (inner) => `**${inner.trim()}**`,
  b: (inner) => `**${inner.trim()}**`,
  em: (inner) => `*${inner.trim()}*`,
  i: (inner) => `*${inner.trim()}*`,
  del: (inner) => `~~${inner.trim()}~~`,
  s: (inner) => `~~${inner.trim()}~~`,
  code: (inner) => inlineCode(inner),
};

function inlineCode(inner: string): string {
  const code = inner.trim();
  if (!code) {
    return '';
  }
  const runs = code.match(/`+/g);
  if (runs) {
    const longest = runs.reduce((max, run) => Math.max(max, run.length), 0);
    const ticks = '`'.repeat(longest + 1);
    return `${ticks} ${code} ${ticks}`;
  }
  return `\`${code}\``;
}

const DANGEROUS_URL_RE = /^\s*(?:javascript|vbscript|data|file|cid|blob|about|chrome|filesystem|ftp):/i;
const SCHEME_RE = /^[a-z][a-z0-9+.-]*:/i;

function isSafeLinkUrl(value: string): boolean {
  const url = value.trim();
  if (!url) {
    return false;
  }
  if (url.startsWith('#')) {
    return true;
  }
  const lower = url.toLowerCase();
  if (lower.startsWith('mailto:') || lower.startsWith('tel:')) {
    return true;
  }
  if (SCHEME_RE.test(url)) {
    return !DANGEROUS_URL_RE.test(url);
  }
  return true;
}

function isSafeImageUrl(value: string): boolean {
  const url = value.trim();
  if (!url) {
    return false;
  }
  if (DANGEROUS_URL_RE.test(url)) {
    return false;
  }
  if (SCHEME_RE.test(url)) {
    return /^https?:\/\//i.test(url);
  }
  return true;
}

function getAttr(attrsRaw: string, name: string): string | undefined {
  const re = new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i');
  const m = re.exec(attrsRaw);
  if (!m) {
    return undefined;
  }
  return m[1] ?? m[2] ?? m[3];
}

function escapeMarkdownUrl(url: string): string {
  if (/[\s()<>]/.test(url)) {
    return `<${url}>`;
  }
  return url;
}

interface ParseContext {
  listType: 'ul' | 'ol' | undefined;
  olIndex: number;
}

interface ParseResult {
  text: string;
  next: number;
}

function convertHtml(input: string): string {
  return parseNode(input, 0, null, { listType: undefined, olIndex: 1 }).text;
}

function parseNode(input: string, start: number, endTag: string | null, ctx: ParseContext): ParseResult {
  const len = input.length;
  let text = '';
  let i = start;

  while (i < len) {
    const lt = input.indexOf('<', i);
    if (lt === -1) {
      text += input.slice(i);
      break;
    }
    text += input.slice(i, lt);

    if (input.startsWith('<!--', lt)) {
      const end = input.indexOf('-->', lt + 4);
      i = end === -1 ? len : end + 3;
      continue;
    }
    if (input.startsWith('<!', lt) || input.startsWith('<?', lt)) {
      const end = input.indexOf('>', lt);
      i = end === -1 ? len : end + 1;
      continue;
    }

    if (input[lt + 1] === '/') {
      const closeMatch = /^<\/([a-zA-Z][a-zA-Z0-9]*)\s*>/.exec(input.slice(lt, lt + 60));
      if (closeMatch) {
        const tag = closeMatch[1].toLowerCase();
        i = lt + closeMatch[0].length;
        if (endTag && tag === endTag) {
          return { text, next: i };
        }
        continue;
      }
      text += '<';
      i = lt + 1;
      continue;
    }

    const openMatch = /^<([a-zA-Z][a-zA-Z0-9]*)([^>]*)>/.exec(input.slice(lt, lt + 300));
    if (!openMatch) {
      text += '<';
      i = lt + 1;
      continue;
    }

    const tag = openMatch[1].toLowerCase();
    const attrsRaw = openMatch[2];
    const selfClosing = /\/\s*$/.test(attrsRaw);
    i = lt + openMatch[0].length;

    if (DANGEROUS_TAGS.has(tag)) {
      if (!selfClosing) {
        const inner = parseNode(input, i, tag, ctx);
        i = inner.next;
      }
      continue;
    }

    if (selfClosing || VOID_TAGS.has(tag)) {
      text += voidTagMarkdown(tag, attrsRaw);
      continue;
    }

    if (tag === 'pre') {
      const closeIdx = input.toLowerCase().indexOf('</pre>', i);
      const rawEnd = closeIdx === -1 ? len : closeIdx;
      let raw = input.slice(i, rawEnd);
      i = closeIdx === -1 ? len : closeIdx + 6;
      raw = raw.replace(/^\s*<code[^>]*>\s*/i, '').replace(/\s*<\/code>\s*$/i, '');
      text += '\n\n```\n' + raw.trim() + '\n```\n\n';
      continue;
    }

    if (tag === 'table') {
      const closeIdx = input.toLowerCase().indexOf('</table>', i);
      const rawEnd = closeIdx === -1 ? len : closeIdx;
      const raw = input.slice(i, rawEnd);
      i = closeIdx === -1 ? len : closeIdx + 8;
      const table = convertHtmlTable(raw);
      text += '\n\n' + (table ?? stripTagsForText(raw).trim()) + '\n\n';
      continue;
    }

    if (tag === 'ul' || tag === 'ol') {
      const inner = parseNode(input, i, tag, { listType: tag, olIndex: 1 });
      i = inner.next;
      text += '\n\n' + inner.text.trim() + '\n\n';
      continue;
    }

    if (tag === 'li') {
      const inner = parseNode(input, i, tag, ctx);
      i = inner.next;
      const prefix = ctx.listType === 'ol' ? `${ctx.olIndex}. ` : '- ';
      if (ctx.listType === 'ol') {
        ctx.olIndex += 1;
      }
      text += '\n' + prefix + inner.text.trim();
      continue;
    }

    if (tag === 'blockquote') {
      const inner = parseNode(input, i, tag, ctx);
      i = inner.next;
      const lines = inner.text.trim().split('\n').map((line) => `> ${line}`);
      text += '\n\n' + lines.join('\n') + '\n\n';
      continue;
    }

    if (HEADING_LEVELS.has(tag)) {
      const inner = parseNode(input, i, tag, ctx);
      i = inner.next;
      const level = Number(tag[1]);
      text += '\n\n' + '#'.repeat(level) + ' ' + inner.text.trim() + '\n\n';
      continue;
    }

    const emphasis = INLINE_EMPHASIS[tag];
    if (emphasis) {
      const inner = parseNode(input, i, tag, ctx);
      i = inner.next;
      text += emphasis(inner.text);
      continue;
    }

    if (tag === 'a') {
      const inner = parseNode(input, i, tag, ctx);
      i = inner.next;
      const href = getAttr(attrsRaw, 'href');
      if (!href || !isSafeLinkUrl(href)) {
        text += inner.text;
        continue;
      }
      const label = inner.text.trim();
      text += `[${label}](${escapeMarkdownUrl(href)})`;
      continue;
    }

    if (tag === 'img') {
      const src = getAttr(attrsRaw, 'src');
      const alt = (getAttr(attrsRaw, 'alt') ?? '').replace(/[\[\]\\]/g, '');
      if (!src || !isSafeImageUrl(src)) {
        text += alt;
        continue;
      }
      text += `![${alt}](${escapeMarkdownUrl(src)})`;
      continue;
    }

    // Generic container (div, span, section, p, figure, details, ...): keep text.
    const inner = parseNode(input, i, tag, ctx);
    i = inner.next;
    if (tag === 'p') {
      text += '\n\n' + inner.text.trim() + '\n\n';
    } else {
      text += inner.text;
    }
  }

  return { text, next: i };
}

function voidTagMarkdown(tag: string, attrsRaw: string): string {
  if (tag === 'br') {
    return '\n';
  }
  if (tag === 'hr') {
    return '\n\n---\n\n';
  }
  if (tag === 'img') {
    const src = getAttr(attrsRaw, 'src');
    const alt = (getAttr(attrsRaw, 'alt') ?? '').replace(/[\[\]\\]/g, '');
    if (!src || !isSafeImageUrl(src)) {
      return alt;
    }
    return `![${alt}](${escapeMarkdownUrl(src)})`;
  }
  return '';
}

function stripTagsForText(raw: string): string {
  return raw.replace(/<\/?[a-zA-Z][^>]*>/g, '').trim();
}

function convertHtmlTable(raw: string): string | null {
  const rows: { cells: string[]; header: boolean }[] = [];
  const rowRe = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
  let rowMatch: RegExpExecArray | null;
  while ((rowMatch = rowRe.exec(raw)) !== null) {
    const rowHtml = rowMatch[1];
    const cells: string[] = [];
    let header = false;
    const cellRe = /<(td|th)([^>]*)>([\s\S]*?)<\/\1>/gi;
    let cellMatch: RegExpExecArray | null;
    while ((cellMatch = cellRe.exec(rowHtml)) !== null) {
      if (cellMatch[1].toLowerCase() === 'th') {
        header = true;
      }
      const cellText = parseNode(cellMatch[3], 0, null, { listType: undefined, olIndex: 1 }).text
        .replace(/\s*\n\s*/g, ' ')
        .trim()
        .replace(/\|/g, '\\|');
      cells.push(cellText);
    }
    if (cells.length > 0) {
      rows.push({ cells, header });
    }
  }

  if (rows.length === 0) {
    return null;
  }

  const columnCount = Math.max(...rows.map((row) => row.cells.length));
  const firstRowHeader = rows[0]?.header ?? false;

  const headerCells: string[] = [];
  for (let c = 0; c < columnCount; c += 1) {
    headerCells.push(rows[0]?.cells[c] ?? '');
  }

  const lines = [
    `| ${headerCells.join(' | ')} |`,
    `| ${new Array(columnCount).fill('---').join(' | ')} |`,
  ];

  for (const row of rows.slice(1)) {
    const cells: string[] = [];
    for (let c = 0; c < columnCount; c += 1) {
      cells.push(row.cells[c] ?? '');
    }
    lines.push(`| ${cells.join(' | ')} |`);
  }

  // A single-row table (no header row) still renders as one GFM header row.
  if (rows.length === 1 && !firstRowHeader) {
    return lines.slice(0, 2).join('\n');
  }

  return lines.join('\n');
}

const MARKDOWN_LINK_RE = /(!?\[[^\]]*\])\(([^()\s]*)([^)]*)\)/g;

function forEachMarkdownLink(markdown: string, fn: (full: string, label: string, dest: string, rest: string) => string): string {
  const lines = markdown.split('\n');
  let fenceChar: string | null = null;
  const out: string[] = [];

  for (const line of lines) {
    if (fenceChar === null) {
      const fenceMatch = /^\s*(`{3,}|~{3,})/.exec(line);
      if (fenceMatch) {
        fenceChar = fenceMatch[1][0];
        out.push(line);
        continue;
      }
    } else {
      const closeRe = new RegExp(`^\\s*${fenceChar}{3,}`);
      if (closeRe.test(line)) {
        fenceChar = null;
      }
      out.push(line);
      continue;
    }

    out.push(line.replace(MARKDOWN_LINK_RE, (full, label, dest, rest) => fn(full, label, dest, rest)));
  }

  return out.join('\n');
}

export function sanitizeMarkdownUrls(markdown: string): string {
  return forEachMarkdownLink(markdown, (full, label, dest) => {
    if (!isDangerousUrl(dest)) {
      return full;
    }
    return label.replace(/^!?\[|\]$/g, '');
  });
}

function isDangerousUrl(value: string): boolean {
  return DANGEROUS_URL_RE.test(value.trim());
}

export function transformArticleLinks(markdown: string): string {
  return forEachMarkdownLink(markdown, (full, label, dest, rest) => {
    if (label.startsWith('!')) {
      return full;
    }
    if (!dest.startsWith('/') || dest.startsWith('//')) {
      return full;
    }
    if (dest === '/' || dest.startsWith('/#') || dest === '/articles' || dest.startsWith('/articles')) {
      return full;
    }
    return `${label}(/articles${dest}${rest})`;
  });
}

export function prepareArticleContent(input: string): string {
  const decoded = decodeEntities(input ?? '');
  const noHtml = convertHtml(decoded);
  const noUnsafeUrls = sanitizeMarkdownUrls(noHtml);
  return transformArticleLinks(noUnsafeUrls);
}
