import { countWords, type LocalArticle } from '@/lib/local-articles';

export interface SeoCheck {
  id: string;
  points: number;
  ok: boolean;
  /** Text for the panel, in Portuguese. */
  title: string;
  help: string;
}

export interface SeoResult {
  score: number;
  checks: SeoCheck[];
}

export const READY_SCORE = 85;

const BRITISH =
  /^(?:\w+isations?|(?:organ|summar|optim|priorit|personal|special|categor|standard|author|recogn|emphas|minim|maxim)is(?:e|ed|es|er|ers|ing)|analys(?:e|ed|ing)|colour\w*|favou\w+|licences?|centres?|programmes?|judgements?|behaviou\w+)$/i;

const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

function hasKeyword(text: string, keyword: string): boolean {
  const words = new Set(normalize(text).split(' '));
  const wanted = normalize(keyword).split(' ').filter(Boolean);
  return wanted.length > 0 && wanted.every((w) => words.has(w));
}

function findBritish(text: string): string | null {
  for (const word of text.match(/[A-Za-z]+/g) ?? []) {
    if (BRITISH.test(word)) return word;
  }
  return null;
}

export function scoreArticle(a: LocalArticle): SeoResult {
  const title = a.metaTitle || a.title;
  const words = countWords(a.body);
  const intro = a.body.split(/\s+/).slice(0, 200).join(' ');
  const h2 = (a.body.match(/^##\s+\S/gm) ?? []).length;
  const images = [...a.body.matchAll(/!\[([^\]]*)\]\([^)]+\)/g)];
  const links = [...a.body.matchAll(/(?<!!)\[[^\]]+\]\(([^)\s]+)\)/g)].map((m) => m[1]);
  const internal = new Set(links.filter((l) => l.startsWith('/'))).size;
  const external = new Set(links.filter((l) => /^https?:\/\//.test(l))).size;
  const hasImage = Boolean(a.image) || images.length > 0;
  const altOk = hasImage && images.every((m) => m[1].trim().length > 5) && (!a.image || Boolean(a.imageAlt?.trim()));
  const hasPrices = /[$€£]\s?\d/.test(a.body);
  const priceDate = /\b(checked|verified|reviewed)\b[^.\n]{0,40}\b[A-Z][a-z]+ \d{1,2}, \d{4}/.test(a.body);
  const british = findBritish(`${a.title} ${a.description} ${a.body}`);
  const keyword = a.keyword ?? '';

  const checks: SeoCheck[] = [
    {
      id: 'title', points: 10, ok: title.length >= 30 && title.length <= 65,
      title: 'Título com bom tamanho', help: `Tem ${title.length} letras. O ideal é de 30 a 65.`,
    },
    {
      id: 'description', points: 10, ok: a.description.length >= 110 && a.description.length <= 165,
      title: 'Descrição com bom tamanho', help: `Tem ${a.description.length} letras. O ideal é de 110 a 165.`,
    },
    {
      id: 'keyword-title', points: 10, ok: hasKeyword(title, keyword) || hasKeyword(a.title, keyword),
      title: 'Palavra-chave no título', help: keyword ? `Use "${keyword}" no título.` : 'Escolha uma palavra-chave.',
    },
    {
      id: 'keyword-intro', points: 8, ok: hasKeyword(intro, keyword),
      title: 'Palavra-chave no começo do texto', help: 'Ela deve aparecer nos primeiros parágrafos.',
    },
    { id: 'headings', points: 8, ok: h2 >= 3, title: 'Subtítulos bem divididos', help: `Tem ${h2}. O ideal é 3 ou mais.` },
    {
      id: 'words', points: 10, ok: words >= 900,
      title: 'Texto com tamanho suficiente', help: `Tem ${words} palavras. Mire em pelo menos 900 quando o assunto pedir.`,
    },
    {
      id: 'internal', points: 8, ok: internal >= 2,
      title: 'Links para outras páginas do site', help: `Tem ${internal}. Coloque pelo menos 2.`,
    },
    {
      id: 'external', points: 12, ok: external >= 2,
      title: 'Fontes externas', help: `Tem ${external}. Coloque pelo menos 2, como a página oficial de preços.`,
    },
    { id: 'image', points: 8, ok: hasImage, title: 'Imagem no artigo', help: 'Coloque pelo menos uma imagem útil.' },
    {
      id: 'alt', points: 6, ok: altOk,
      title: 'Imagem com descrição', help: 'Ajuda o Google e quem não enxerga.',
    },
    {
      id: 'price-date', points: 5, ok: words > 0 && (!hasPrices || priceDate),
      title: 'Data dos preços', help: 'Escreva, por exemplo: Prices checked December 30, 2026.',
    },
    {
      id: 'spelling', points: 5, ok: words > 0 && !british,
      title: 'Grafia americana', help: british ? `Troque "${british}" pela grafia dos EUA.` : 'Tudo certo.',
    },
  ];
  return { score: checks.reduce((n, c) => n + (c.ok ? c.points : 0), 0), checks };
}
