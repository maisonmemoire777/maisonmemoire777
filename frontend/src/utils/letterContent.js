const ALLOWED_TAGS = new Set([
  'B',
  'STRONG',
  'I',
  'EM',
  'U',
  'S',
  'BR',
  'P',
  'DIV',
  'SPAN',
  'BLOCKQUOTE',
  'UL',
  'OL',
  'LI',
]);

const ALLOWED_STYLE_PROPERTIES = [
  'color',
  'background-color',
  'font-family',
  'font-size',
  'font-style',
  'font-weight',
  'text-align',
  'text-decoration',
  'text-decoration-line',
  'line-height',
];

const DANGEROUS_URL = /^(?:javascript|data|vbscript):/i;

function sanitizeStyle(value) {
  if (!value) return '';
  return value
    .split(';')
    .map((rule) => {
      const [property, ...rest] = rule.split(':');
      if (!rest.length) return '';
      const name = property.trim().toLowerCase();
      if (!ALLOWED_STYLE_PROPERTIES.includes(name)) return '';
      const raw = rest.join(':').trim();
      if (!raw) return '';
      if (DANGEROUS_URL.test(raw)) return '';
      return `${name}: ${raw}`;
    })
    .filter(Boolean)
    .join('; ');
}

const DROP_WITH_CONTENT = new Set([
  'SCRIPT',
  'STYLE',
  'IFRAME',
  'OBJECT',
  'EMBED',
  'NOSCRIPT',
  'SVG',
  'MATH',
  'TEMPLATE',
  'LINK',
  'META',
]);

function sanitizeNode(node, output) {
  node.childNodes.forEach((child) => {
    if (child.nodeType === 3) {
      output.push(child.textContent);
      return;
    }

    if (child.nodeType !== 1) return;

    const tag = child.tagName.toUpperCase();

    if (DROP_WITH_CONTENT.has(tag)) return;

    if (!ALLOWED_TAGS.has(tag)) {
      sanitizeNode(child, output);
      return;
    }

    const style = sanitizeStyle(child.getAttribute('style'));
    const attrs = style ? ` style="${style}"` : '';

    if (tag === 'BR') {
      output.push('<br />');
      sanitizeNode(child, output);
      return;
    }

    output.push(`<${tag.toLowerCase()}${attrs}>`);
    sanitizeNode(child, output);
    output.push(`</${tag.toLowerCase()}>`);
  });
}

/**
 * Letters are written in a contenteditable surface. Everything is reduced to a
 * small allowlist of inline formatting before it is stored or rendered so the
 * reader never has to trust raw markup.
 */
export function sanitizeLetterHtml(html) {
  if (!html) return '';
  if (typeof document === 'undefined') {
    return String(html).replace(/<[^>]*>/g, '');
  }

  const parsed = new DOMParser().parseFromString(`<div>${html}</div>`, 'text/html');
  const output = [];
  sanitizeNode(parsed.body.firstElementChild || parsed.body, output);
  return output.join('').trim();
}

/** Plain text of a letter, used for search and previews. */
export function toPlainText(html) {
  if (!html) return '';
  if (typeof document === 'undefined') {
    return String(html).replace(/<[^>]*>/g, ' ');
  }
  const parsed = new DOMParser().parseFromString(`<div>${html}</div>`, 'text/html');
  return (parsed.body.textContent || '').replace(/\s+/g, ' ').trim();
}

export function excerpt(html, length = 130) {
  const text = toPlainText(html);
  if (text.length <= length) return text;
  return `${text.slice(0, length).trimEnd()}…`;
}

/** Turns contenteditable output into predictable paragraph markup. */
export function toParagraphHtml(html) {
  const safe = sanitizeLetterHtml(html);
  if (!safe) return '';
  if (!/<(p|div|blockquote|ul|ol)\b/i.test(safe)) {
    return safe
      .split(/\n{2,}/)
      .map((block) => `<p>${block.replace(/\n/g, '<br />')}</p>`)
      .join('');
  }
  return safe;
}
