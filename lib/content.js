import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';

const CONTENT_DIR = path.join(process.cwd(), 'content');

export function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function parseFrontmatter(raw) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw);

  if (!match) {
    return { data: {}, body: raw };
  }

  const data = {};

  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith('#')) continue;

    const separator = line.indexOf(':');
    if (separator === -1) continue;

    const key = line.slice(0, separator).trim();
    let value = line.slice(separator + 1).trim();

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    data[key] = value;
  }

  return { data, body: raw.slice(match[0].length) };
}

/**
 * Marked leaves headings without ids, so anchor links do not work. This adds
 * them and collects the table of contents in the same pass.
 */
export function addHeadingIds(html) {
  const headings = [];

  const withIds = html.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (whole, level, inner) => {
    const text = inner.replace(/<[^>]+>/g, '').trim();
    const id = slugify(text);
    headings.push({ level: Number(level), text, id });
    return `<h${level} id="${id}">${inner}</h${level}>`;
  });

  return { html: withIds, headings };
}

export function renderMarkdown(markdown) {
  const html = marked.parse(markdown);
  return addHeadingIds(html);
}

export function stripMarkdown(markdown) {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/^---[\s\S]*?---/m, ' ')
    .replace(/[#>*_|-]+/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function readDocFile(fileName) {
  const raw = fs.readFileSync(path.join(CONTENT_DIR, fileName), 'utf8');
  const { data, body } = parseFrontmatter(raw);
  const { html, headings } = renderMarkdown(body);
  const slug = fileName.replace(/\.md$/, '');

  return {
    slug,
    href: slug === 'index' ? '/' : `/docs/${slug}/`,
    title: data.title || slug,
    section: data.section || 'Docs',
    description: data.description || '',
    order: Number(data.order || 100),
    html,
    headings,
    text: stripMarkdown(body),
  };
}

export function getDocs() {
  const files = fs.readdirSync(CONTENT_DIR).filter((file) => file.endsWith('.md'));

  return files
    .map(readDocFile)
    .sort((a, b) => (a.order === b.order ? a.title.localeCompare(b.title) : a.order - b.order));
}

export function getDoc(slug) {
  return getDocs().find((doc) => doc.slug === slug) || null;
}

export function getNavigation() {
  const docs = getDocs();
  const sections = [];

  for (const doc of docs) {
    let section = sections.find((entry) => entry.title === doc.section);

    if (!section) {
      section = { title: doc.section, items: [] };
      sections.push(section);
    }

    section.items.push({ title: doc.title, href: doc.href, slug: doc.slug });
  }

  return sections;
}

export function getPrevNext(slug) {
  const docs = getDocs();
  const index = docs.findIndex((doc) => doc.slug === slug);

  if (index === -1) {
    return { previous: null, next: null };
  }

  return {
    previous: index > 0 ? { title: docs[index - 1].title, href: docs[index - 1].href } : null,
    next: index < docs.length - 1 ? { title: docs[index + 1].title, href: docs[index + 1].href } : null,
  };
}

export function buildSearchIndex() {
  return getDocs().map((doc) => ({
    slug: doc.slug,
    href: doc.href,
    title: doc.title,
    section: doc.section,
    description: doc.description,
    headings: doc.headings.map((heading) => heading.text),
    text: doc.text.slice(0, 1200),
  }));
}
