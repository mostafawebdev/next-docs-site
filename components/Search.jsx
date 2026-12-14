'use client';

import { useEffect, useRef, useState } from 'react';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

function score(page, terms) {
  const title = page.title.toLowerCase();
  const headings = page.headings.join(' ').toLowerCase();
  const text = page.text.toLowerCase();
  let total = 0;

  for (const term of terms) {
    if (title.includes(term)) total += 10;
    if (headings.includes(term)) total += 4;
    if (text.includes(term)) total += 1;
  }

  return total;
}

export default function Search() {
  const [index, setIndex] = useState([]);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const box = useRef(null);

  async function loadIndex() {
    if (loaded) return;
    try {
      const response = await fetch(`${BASE}/search-index.json`);
      if (response.ok) {
        setIndex(await response.json());
        setLoaded(true);
      }
    } catch {
      // A docs site that cannot search still reads fine.
    }
  }

  useEffect(() => {
    function onClick(event) {
      if (box.current && !box.current.contains(event.target)) setOpen(false);
    }
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const terms = query.toLowerCase().split(/\s+/).filter((term) => term.length > 1);
  const results = terms.length === 0
    ? []
    : index
        .map((page) => ({ page, score: score(page, terms) }))
        .filter((entry) => entry.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 6);

  return (
    <div className="search" ref={box}>
      <label className="visually-hidden" htmlFor="docs-search">Search the docs</label>
      <input
        id="docs-search"
        type="search"
        placeholder="Search the docs"
        value={query}
        onFocus={() => { loadIndex(); setOpen(true); }}
        onChange={(event) => { setQuery(event.target.value); setOpen(true); }}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && results.length > 0) {
            window.location.href = results[0].page.href;
          }
          if (event.key === 'Escape') setOpen(false);
        }}
        autoComplete="off"
      />

      {open && terms.length > 0 && (
        <ul className="results">
          {results.length === 0 && <li className="empty">No page matches that.</li>}
          {results.map(({ page }) => (
            <li key={page.slug}>
              <a href={page.href}>
                <strong>{page.title}</strong>
                <span>{page.section}</span>
                <p>{page.description}</p>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
