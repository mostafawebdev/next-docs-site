import { describe, expect, it } from 'vitest';
import {
  addHeadingIds,
  buildSearchIndex,
  getDoc,
  getDocs,
  getNavigation,
  getPrevNext,
  parseFrontmatter,
  renderMarkdown,
  slugify,
  stripMarkdown,
} from '../lib/content.js';

describe('parseFrontmatter', () => {
  it('reads keys and keeps the body', () => {
    const { data, body } = parseFrontmatter('---\ntitle: Invoices\norder: 11\n---\n\n# Invoices\n\nText.');

    expect(data.title).toBe('Invoices');
    expect(data.order).toBe('11');
    expect(body.trim().startsWith('# Invoices')).toBe(true);
  });

  it('strips quotes around a value', () => {
    const { data } = parseFrontmatter('---\ntitle: "Getting started"\n---\nbody');

    expect(data.title).toBe('Getting started');
  });

  it('handles a file with no frontmatter', () => {
    const { data, body } = parseFrontmatter('# Just a heading');

    expect(data).toEqual({});
    expect(body).toBe('# Just a heading');
  });
});

describe('slugify', () => {
  it('makes anchor ids out of headings', () => {
    expect(slugify('Verifying a signature')).toBe('verifying-a-signature');
    expect(slugify('1. Get a key')).toBe('1-get-a-key');
    expect(slugify('  Rate limits!  ')).toBe('rate-limits');
  });
});

describe('addHeadingIds', () => {
  it('adds ids and collects the table of contents', () => {
    const { html, headings } = addHeadingIds('<h2>States</h2><p>x</p><h3>Totals</h3>');

    expect(html).toContain('<h2 id="states">States</h2>');
    expect(html).toContain('<h3 id="totals">Totals</h3>');
    expect(headings).toEqual([
      { level: 2, text: 'States', id: 'states' },
      { level: 3, text: 'Totals', id: 'totals' },
    ]);
  });

  it('ignores h1 and h4', () => {
    const { headings } = addHeadingIds('<h1>Title</h1><h4>Small</h4>');

    expect(headings).toEqual([]);
  });

  it('strips inline markup from the collected text', () => {
    const { headings } = addHeadingIds('<h2>Use <code>POST</code> here</h2>');

    expect(headings[0].text).toBe('Use POST here');
    expect(headings[0].id).toBe('use-post-here');
  });
});

describe('renderMarkdown', () => {
  it('renders code fences and tables', () => {
    const { html } = renderMarkdown('```bash\ncurl x\n```\n\n| a | b |\n| --- | --- |\n| 1 | 2 |');

    expect(html).toContain('<pre><code class="language-bash">');
    expect(html).toContain('<table>');
    expect(html).toContain('<td>1</td>');
  });
});

describe('getDocs', () => {
  const docs = getDocs();

  it('finds every markdown file in order', () => {
    expect(docs.length).toBe(10);
    expect(docs[0].slug).toBe('index');
    expect(docs[1].slug).toBe('getting-started');
  });

  it('gives the index a root href and the rest a docs href', () => {
    expect(docs[0].href).toBe('/');
    expect(docs[1].href).toBe('/docs/getting-started/');
  });

  it('carries the section and description from the front matter', () => {
    const invoices = getDoc('invoices');

    expect(invoices.section).toBe('Core resources');
    expect(invoices.description.length).toBeGreaterThan(10);
    expect(invoices.html).toContain('id="states"');
  });
});

describe('getNavigation', () => {
  it('groups pages into sections in reading order', () => {
    const navigation = getNavigation();

    expect(navigation[0].title).toBe('Start here');
    expect(navigation[0].items.map((item) => item.slug)).toEqual(['index', 'getting-started', 'authentication']);
    expect(navigation.map((section) => section.title)).toEqual([
      'Start here',
      'Core resources',
      'Operations',
      'Reference',
    ]);
  });
});

describe('getPrevNext', () => {
  it('has no previous on the first page', () => {
    expect(getPrevNext('index').previous).toBeNull();
  });

  it('walks the reading order', () => {
    const middle = getPrevNext('invoices');

    expect(middle.previous.slug ?? middle.previous.href).toBe('/docs/customers/');
    expect(middle.next.href).toBe('/docs/webhooks/');
  });

  it('has no next on the last page', () => {
    expect(getPrevNext('faq').next).toBeNull();
  });

  it('returns nothing for an unknown slug', () => {
    expect(getPrevNext('nope')).toEqual({ previous: null, next: null });
  });
});

describe('stripMarkdown', () => {
  it('drops fences, links and punctuation noise', () => {
    const text = stripMarkdown('# Title\n\nSee [Invoices](/docs/invoices/) and `code`.\n\n```js\nx()\n```');

    expect(text).not.toContain('```');
    expect(text).not.toContain('](');
    expect(text).toContain('Invoices');
  });
});

describe('buildSearchIndex', () => {
  const index = buildSearchIndex();

  it('has one entry per page with the fields search needs', () => {
    expect(index.length).toBe(10);

    for (const entry of index) {
      expect(entry.slug).toBeTruthy();
      expect(entry.href).toBeTruthy();
      expect(entry.title).toBeTruthy();
      expect(Array.isArray(entry.headings)).toBe(true);
      expect(entry.text.length).toBeGreaterThan(50);
    }
  });

  it('keeps the text free of markdown syntax', () => {
    const invoices = index.find((entry) => entry.slug === 'invoices');

    expect(invoices.text).not.toContain('```');
    expect(invoices.text).not.toContain('|---');
  });
});
