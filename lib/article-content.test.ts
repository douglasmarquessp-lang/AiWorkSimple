import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { prepareArticleContent, sanitizeMarkdownUrls, transformArticleLinks } from '../lib/article-content';

const componentsDir = fileURLToPath(new URL('../components', import.meta.url));

describe('prepareArticleContent', () => {
  it('A: mantém texto simples sem alteração', () => {
    expect(prepareArticleContent('apenas um texto simples')).toBe('apenas um texto simples');
  });

  it('A: preserva Markdown do pipeline (títulos, fontes, leia também)', () => {
    const markdown = `## Introdução

Texto do artigo.

## Fontes

- [Título da fonte](https://example.com/fonte)

### Leia também

- [Outro artigo](/outro-slug)`;
    const out = prepareArticleContent(markdown);
    expect(out).toContain('## Introdução');
    expect(out).toContain('- [Título da fonte](https://example.com/fonte)');
    expect(out).toContain('- [Outro artigo](/articles/outro-slug)');
  });

  it('B: tags seguras são convertidas para Markdown equivalente', () => {
    const out = prepareArticleContent(
      '<h2>Subtítulo</h2><p>Texto com <strong>negrito</strong> e <em>itálico</em> e <del>riscado</del>.</p><p><code>const x = 1;</code></p>',
    );
    expect(out).toContain('## Subtítulo');
    expect(out).toContain('**negrito**');
    expect(out).toContain('*itálico*');
    expect(out).toContain('~~riscado~~');
    expect(out).toContain('`const x = 1;`');
  });

  it('B: listas ul/ol e blockquote são convertidas', () => {
    const out = prepareArticleContent(
      '<ul><li>item um</li><li>item dois</li></ul><ol><li>primeiro</li><li>segundo</li></ol><blockquote>citação</blockquote>',
    );
    expect(out).toContain('- item um');
    expect(out).toContain('- item dois');
    expect(out).toContain('1. primeiro');
    expect(out).toContain('2. segundo');
    expect(out).toContain('> citação');
  });

  it('B: links e imagens são convertidos', () => {
    const out = prepareArticleContent(
      '<p>Veja <a href="https://example.com/x">este link</a> e <img src="/imagem.png" alt="foto" />.</p>',
    );
    expect(out).toContain('[este link](https://example.com/x)');
    expect(out).toContain('![foto](/imagem.png)');
  });

  it('C: código em bloco é preservado dentro de fences', () => {
    const out = prepareArticleContent('<pre><code>const a = 1;</code></pre>');
    expect(out).toContain('```');
    expect(out).toContain('const a = 1;');
  });

  it('D: tags perigosas são removidas por inteiro', () => {
    const out = prepareArticleContent(
      '<p>seguro</p><script>alert(1)</script><iframe src="https://evil.com"></iframe><style>body{display:none}</style>',
    );
    expect(out).toContain('seguro');
    expect(out).not.toContain('<script');
    expect(out).not.toContain('<iframe');
    expect(out).not.toContain('<style');
    expect(out).not.toContain('alert(1)');
  });

  it('E: atributos on* e style são descartados', () => {
    const out = prepareArticleContent(
      '<p onclick="alert(1)" style="color:red">texto</p><a href="https://ok.com" onmouseover="alert(1)">ok</a>',
    );
    expect(out).not.toContain('onclick');
    expect(out).not.toContain('onmouseover');
    expect(out).not.toContain('style=');
    expect(out).toContain('texto');
    expect(out).toContain('[ok](https://ok.com)');
  });

  it('F: javascript:/data:/vbscript: são bloqueados em links, mantendo o texto', () => {
    const out = prepareArticleContent(
      '<p><a href="javascript:alert(1)">clique aqui</a> <a href="vbscript:msgbox(1)">oi</a></p>',
    );
    expect(out).not.toContain('javascript:');
    expect(out).not.toContain('vbscript:');
    expect(out).toContain('clique aqui');
  });

  it('F: imagens com URLs perigosas são bloqueadas, mantendo o alt', () => {
    const out = prepareArticleContent('<img src="javascript:alert(1)" alt="perigo" /><img src="data:image/svg+xml,x" alt="dados" />');
    expect(out).not.toContain('javascript:');
    expect(out).not.toContain('data:');
    expect(out).toContain('perigo');
    expect(out).toContain('dados');
  });

  it('G: links internos /slug viram /articles/slug', () => {
    expect(transformArticleLinks('[a](/foo-bar)')).toBe('[a](/articles/foo-bar)');
    expect(transformArticleLinks('[a](/foo) [b](/bar)')).toBe('[a](/articles/foo) [b](/articles/bar)');
  });

  it('G: links já com /articles, raiz, âncoras e imagens não são transformados', () => {
    expect(transformArticleLinks('[a](/articles/foo)')).toBe('[a](/articles/foo)');
    expect(transformArticleLinks('[a](/)')).toBe('[a](/)');
    expect(transformArticleLinks('[a](/#topo)')).toBe('[a](/#topo)');
    expect(transformArticleLinks('![img](/foto.png)')).toBe('![img](/foto.png)');
  });

  it('H: links externos e especiais não são alterados', () => {
    expect(transformArticleLinks('[a](https://example.com/x)')).toBe('[a](https://example.com/x)');
    expect(transformArticleLinks('[a](http://example.com/x)')).toBe('[a](http://example.com/x)');
    expect(transformArticleLinks('[a](mailto:x@y.com)')).toBe('[a](mailto:x@y.com)');
    expect(transformArticleLinks('[a](//cdn.example.com/x)')).toBe('[a](//cdn.example.com/x)');
    expect(transformArticleLinks('[a](#ancora)')).toBe('[a](#ancora)');
  });

  it('I: código-fence não é alterado por sanitização nem transformação', () => {
    const md = '```\nconst url = "[x](/interno)" && "javascript:evil";\n```';
    expect(sanitizeMarkdownUrls(md)).toBe(md);
    expect(transformArticleLinks(md)).toBe(md);
    const md2 = '```\ntexto antes\n```\n\n[link](/slug)';
    expect(transformArticleLinks(md2)).toContain('[link](/articles/slug)');
  });

  it('J: componente de conteúdo não usa dangerouslySetInnerHTML nem rehype-raw', () => {
    const component = fs.readFileSync(path.join(componentsDir, 'article-content.tsx'), 'utf-8');
    expect(component).not.toContain('dangerouslySetInnerHTML');
    expect(component).not.toContain('rehype-raw');
  });

  it('J: o renderizador usa react-markdown com remark-gfm', () => {
    const component = fs.readFileSync(path.join(componentsDir, 'article-content.tsx'), 'utf-8');
    expect(component).toContain('react-markdown');
    expect(component).toContain('remarkGfm');
  });
});

describe('normalização de HTML', () => {
  it('converte tabela para tabela GFM', () => {
    const out = prepareArticleContent(
      '<table><thead><tr><th>Nome</th><th>Valor</th></tr></thead><tbody><tr><td>a</td><td>1</td></tr></tbody></table>',
    );
    expect(out).toContain('| Nome | Valor |');
    expect(out).toContain('| --- | --- |');
    expect(out).toContain('| a | 1 |');
  });

  it('decodifica entidades nomeadas e numéricas', () => {
    const out = prepareArticleContent('<p>A &amp; B &mdash; C &#8212; D &#x27;</p>');
    expect(out).toContain('A & B');
    expect(out).toContain('—');
    expect(out).toContain("'");
    expect(out).not.toContain('&amp;');
  });

  it('br e hr são convertidos', () => {
    const out = prepareArticleContent('<p>linha um<br />linha dois</p><hr />');
    expect(out).toContain('linha um');
    expect(out).toContain('linha dois');
    expect(out).toContain('---');
  });

  it('href com espaços usa URL entre < >', () => {
    const out = prepareArticleContent('<a href="/meu link com espacos">x</a>');
    expect(out).toContain('[x](</meu link com espacos>)');
  });

  it('imagem relativa é mantida', () => {
    const out = prepareArticleContent('<img src="/assets/fig1.png" alt="figura" />');
    expect(out).toContain('![figura](/assets/fig1.png)');
  });

  it('pre com tags removidas fica legível', () => {
    const out = prepareArticleContent('<pre><code>linha1<br/>linha2</code></pre>');
    expect(out).toContain('```');
    expect(out).toContain('linha1');
  });

  it('div/section genéricos preservam o texto', () => {
    const out = prepareArticleContent('<section><div>conteúdo <span>aninhado</span></div></section>');
    expect(out).toContain('conteúdo aninhado');
  });
});
