import { writeFile } from 'node:fs/promises';
import { readPublicationRecords } from './publication-records';

const headers: HeadersInit = { Accept: 'application/json' };
if (process.env.OPENALEX_API_KEY) {
  headers.Authorization = `Bearer ${process.env.OPENALEX_API_KEY}`;
}

const counts: Record<string, { count: number; url: string }> = {};
for (const { slug, data } of await readPublicationRecords()) {
  if (!data.doi) continue;
  try {
    const url = new URL(`https://api.openalex.org/works/https://doi.org/${data.doi}`);
    url.searchParams.set('select', 'id,doi,cited_by_count');
    const response = await fetch(url, { headers, signal: AbortSignal.timeout(10_000) });
    if (response.status === 404) {
      console.log(`No OpenAlex record for ${slug}`);
      continue;
    }
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const work = await response.json();
    const id = /^https:\/\/openalex\.org\/W\d+$/.test(work.id);
    const matches = work.doi?.toLowerCase() === `https://doi.org/${data.doi.toLowerCase()}`;
    if (!id || !matches || !Number.isSafeInteger(work.cited_by_count) || work.cited_by_count < 0) {
      throw new Error('Missing or mismatched OpenAlex data');
    }
    counts[slug] = { count: work.cited_by_count, url: work.id };
    console.log(`Updated OpenAlex count for ${slug}`);
  } catch (error) {
    console.warn(`OpenAlex unavailable for ${slug}: ${error instanceof Error ? error.message : error}`);
  }
}

await writeFile('dist/citations.json', JSON.stringify({
  updated: new Date().toISOString().slice(0, 10),
  counts
}) + '\n');
