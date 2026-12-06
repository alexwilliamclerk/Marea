// Knowledge loader + indexer. Single source of truth: data/*.json
// (sheets.json built from the 底表 by tools/build_data.py; the rest curated from the research reports).
// The service never hardcodes numbers — every fact is looked up from the packs at call time.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const DATA = path.join(ROOT, 'data');
const readJson = (name) => JSON.parse(readFileSync(path.join(DATA, name), 'utf8'));

const raw = readJson('sheets.json');
export const vnCompliance = readJson('vn_compliance.json');
export const vnRegionPolicy = readJson('vn_region_policy.json');
export const myCases = readJson('my_cases.json');

// Stable domain aliases → sheet id prefix. Survives quarter renames like "01 经济总览(2027Q1)".
export const DOMAINS = {
  overview: '01', industries: '02', regions: '03', engines: '04', provinces: '05',
  investment: '06', land: '07', tightness: '08', costs: '09', policy: '10', sources: '11',
};

export const meta = raw.meta;
export const sheets = raw.sheets;
const byId = new Map(sheets.map((s) => [String(s.id).padStart(2, '0'), s]));

/** Resolve a domain alias or sheet id ("overview" | "07" | 7) to the sheet pack. */
export function sheet(idOrDomain) {
  if (idOrDomain == null) return null;
  const id = DOMAINS[String(idOrDomain).toLowerCase()] ?? String(idOrDomain).padStart(2, '0');
  return byId.get(id) ?? null;
}

export function records(idOrDomain) {
  return sheet(idOrDomain)?.records ?? [];
}

const norm = (s) => String(s ?? '').toLowerCase();

/** AND-match all whitespace-separated terms against every field of every record. */
export function search(query, { limit = 30 } = {}) {
  const terms = norm(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  const hits = [];
  for (const s of sheets) {
    for (const record of s.records) {
      const hay = norm(Object.values(record).join(' | '));
      if (terms.every((t) => hay.includes(t))) {
        hits.push({ sheetId: s.id, sheetTitle: s.title, record });
        if (hits.length >= limit) return hits;
      }
    }
    for (const note of s.notes) {
      if (terms.every((t) => norm(note).includes(t))) {
        hits.push({ sheetId: s.id, sheetTitle: s.title, record: { 注: note } });
        if (hits.length >= limit) return hits;
      }
    }
  }
  return hits;
}

/** Filter one domain's records by an AND-of-substrings query. */
export function filterRecords(idOrDomain, query) {
  const terms = norm(query).split(/\s+/).filter(Boolean);
  const rows = records(idOrDomain);
  if (!terms.length) return rows;
  return rows.filter((r) => {
    const hay = norm(Object.values(r).join(' | '));
    return terms.every((t) => hay.includes(t));
  });
}

/** Pick the first record whose key or value contains any of the keywords. */
export function findRecord(idOrDomain, keywords) {
  for (const kw of keywords) {
    const k = norm(kw);
    const hit = records(idOrDomain).find((r) =>
      Object.entries(r).some(([col, val]) => norm(col).includes(k) || norm(val).includes(k)));
    if (hit) return hit;
  }
  return null;
}
