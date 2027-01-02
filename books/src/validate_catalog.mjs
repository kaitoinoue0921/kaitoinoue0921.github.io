import fs from 'node:fs';
import path from 'node:path';

const target = process.argv[2] || path.join(process.cwd(), 'data', 'books_catalog.json');
if (!fs.existsSync(target)) {
  console.error(`ERROR: Catalog file not found: ${target}`);
  process.exit(1);
}

const data = JSON.parse(fs.readFileSync(target, 'utf8'));
const errors = [];

const requiredTop = ['schemaVersion', 'humanHubLayers', 'roadmaps', 'books', 'affiliateDefaults'];
for (const k of requiredTop) {
  if (!(k in data)) errors.push(`Missing top-level field: ${k}`);
}

const forbiddenKeys = ['notes', 'statuses', 'layerClarity', 'clickLog'];
const rawStr = JSON.stringify(data);
for (const fk of forbiddenKeys) {
  if (rawStr.includes(`"${fk}"`)) {
    errors.push(`PRIVACY LEAK: Forbidden personal key "${fk}" found in public catalog!`);
  }
}

const validLayers = new Set((data.humanHubLayers || []).map(l => l.id));
if (validLayers.size !== 8) {
  errors.push(`Expected 8 humanHubLayers, got ${validLayers.size}`);
}

const ids = new Set();
for (const b of data.books || []) {
  if (!b.id) errors.push('Book missing id');
  if (ids.has(b.id)) errors.push(`Duplicate book id: ${b.id}`);
  ids.add(b.id);

  if (!/^\d{13}$/.test(String(b.isbn13 || ''))) errors.push(`Invalid isbn13 for ${b.id}: ${b.isbn13}`);
  if (!/^\d{9}[\dX]$/.test(String(b.isbn10 || ''))) errors.push(`Invalid isbn10 for ${b.id}: ${b.isbn10}`);
  const d13 = [...String(b.isbn13)].map(Number);
  if (d13.reduce((s, x, i) => s + x * (i % 2 ? 3 : 1), 0) % 10) errors.push(`isbn13 check digit mismatch for ${b.id}`);
  const r10 = (11 - d13.slice(3, 12).reduce((s, x, i) => s + x * (10 - i), 0) % 11) % 11;
  if (b.isbn10 !== String(b.isbn13).slice(3, 12) + (r10 === 10 ? 'X' : r10)) errors.push(`isbn10 does not match isbn13 for ${b.id}`);
  if (!b.affiliateUrls?.amazonTemplate?.includes(`/dp/${b.isbn10}?`)) errors.push(`amazonTemplate does not use isbn10 for ${b.id}`);
  if (!b.affiliateUrls?.rakutenSearchTemplate?.includes(b.isbn13)) errors.push(`rakutenSearchTemplate does not use isbn13 for ${b.id}`);
  if (!Number.isInteger(b.priceYenTaxIncluded) || b.priceYenTaxIncluded <= 0) errors.push(`Invalid price for ${b.id}`);
  if (!Number.isInteger(b.pages) || b.pages <= 0) errors.push(`Invalid pages for ${b.id}`);

  if (!Array.isArray(b.summary3) || b.summary3.length !== 3) {
    errors.push(`summary3 must have 3 items for ${b.id}`);
  }
  if (!Array.isArray(b.principles) || b.principles.length < 3) {
    errors.push(`principles must have >= 3 items for ${b.id}`);
  }
  if (!Array.isArray(b.humanHubLayers) || b.humanHubLayers.length === 0) {
    errors.push(`humanHubLayers empty for ${b.id}`);
  } else {
    for (const lid of b.humanHubLayers) {
      if (!validLayers.has(lid)) errors.push(`Unknown layer ${lid} in ${b.id}`);
    }
  }
  if (!b.seo || !b.seo.metaTitle || !b.seo.metaDescription || !Array.isArray(b.seo.faq) || b.seo.faq.length < 2) {
    errors.push(`Incomplete seo metadata for ${b.id}`);
  }
}

for (const rm of data.roadmaps || []) {
  for (const s of rm.steps || []) {
    if (!ids.has(s.bookId)) errors.push(`Roadmap ${rm.id} references unknown bookId: ${s.bookId}`);
  }
}

if (ids.size !== 24) errors.push(`Expected 24 books, got ${ids.size}`);

if (errors.length > 0) {
  console.error('VALIDATION FAILED:');
  for (const e of errors) console.error(' -', e);
  process.exit(1);
}

console.log(
  `VALIDATION PASSED: v${data.schemaVersion} | ${data.books.length} books | ${validLayers.size} layers | ${data.roadmaps.length} roadmaps | 0 privacy leaks`
);
