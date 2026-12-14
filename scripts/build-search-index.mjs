import fs from 'node:fs';
import path from 'node:path';
import { buildSearchIndex } from '../lib/content.js';

const index = buildSearchIndex();
const target = path.join(process.cwd(), 'public', 'search-index.json');

fs.mkdirSync(path.dirname(target), { recursive: true });
fs.writeFileSync(target, JSON.stringify(index, null, 2));

console.log(`search index: ${index.length} pages -> public/search-index.json`);
