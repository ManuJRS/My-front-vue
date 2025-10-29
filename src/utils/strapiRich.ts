// src/utils/strapiRich.ts
// Tipos simples (ajústalos si tu editor de Strapi usa un esquema distinto)
export type TextNode = { text?: string }
export type Block = {
  type?: string
  level?: number
  url?: string
  children?: TextNode[]
  items?: { children?: TextNode[] }[]
}

function toText(nodes?: TextNode[]) {
  return (nodes ?? []).map(n => n?.text ?? '').join('');
}

function esc(str: string) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

// Serializador a HTML (soporta párrafos, headings, listas y links básicos)
export function serializeBlockToHtml(b: Block): string {
  switch (b?.type) {
    case 'paragraph':
      return `<p>${esc(toText(b.children))}</p>`;
    case 'heading': {
      const level = b.level && b.level >= 1 && b.level <= 6 ? b.level : 2;
      return `<h${level}>${esc(toText(b.children))}</h${level}>`;
    }
    case 'list': {
      const items = (b.items ?? [])
        .map(it => `<li>${esc(toText(it.children))}</li>`)
        .join('');
      return `<ul>${items}</ul>`;
    }
    case 'link': {
      // Algunos editores envían un bloque "link" con children y url
      const text = esc(toText(b.children));
      const url = esc(b.url || '#');
      return `<a href="${url}">${text}</a>`;
    }
    default:
      // Fallback: solo texto
      return esc(toText(b?.children ?? []));
  }
}

export function serializeToHtml(body?: string | Block | Block[]): string {
  if (!body) return '';
  if (typeof body === 'string') return body; // ya es texto/HTML (si confías en tu CMS)
  if (Array.isArray(body)) return body.map(serializeBlockToHtml).join('');
  return serializeBlockToHtml(body);
}

// Versión a texto plano (para meta/SEO/snippets)
export function serializeToText(body?: string | Block | Block[]): string {
  if (!body) return '';
  if (typeof body === 'string') return body;
  if (Array.isArray(body)) return body.map(b => toText(b.children)).join('\n');
  return toText(body.children);
}

// Helper para detectar si parece rich text (bloques)
export function isRich(value: unknown): value is Block | Block[] {
  return !!value && (Array.isArray(value) || typeof value === 'object');
}
