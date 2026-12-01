import { open } from 'node:fs/promises';
import { join } from 'node:path';
import { profile } from '../src/data/profile';
import { readPublicationRecords } from './publication-records';

const externalUrls = new Set(profile.profiles.map(({ url }) => url));
const pdfPaths = new Set(['/downloads/Md_Abdul_Mutalib_CV.pdf']);

for (const { data } of await readPublicationRecords()) {
  if (data.doi) externalUrls.add(`https://doi.org/${data.doi}`);
  for (const url of [data.publisherUrl, data.repositoryUrl, data.preprintUrl, data.codeArchiveUrl]) {
    if (url) externalUrls.add(url);
  }
  if (data.localPdf) pdfPaths.add(data.localPdf);
}

let failures = 0;
for (const path of pdfPaths) {
  try {
    const file = await open(join('dist', path));
    const signature = Buffer.alloc(5);
    try {
      await file.read(signature, 0, signature.length, 0);
    } finally {
      await file.close();
    }
    if (signature.toString() !== '%PDF-') throw new Error('Missing PDF signature');
    console.log(`OK ${path}`);
  } catch (error) {
    failures++;
    console.error(`FAIL ${path}: ${error instanceof Error ? error.message : error}`);
  }
}

async function checkUrl(url: string) {
  try {
    const options = { signal: AbortSignal.timeout(12_000) };
    let result = await fetch(url, { ...options, method: 'HEAD' });
    if (!result.ok) {
      result = await fetch(url, { ...options, headers: { Range: 'bytes=0-0' } });
      await result.body?.cancel();
    }
    if (result.ok) {
      console.log(`OK ${url}`);
    } else if (result.status === 404 || result.status === 410) {
      failures++;
      console.error(`FAIL ${result.status} ${url}`);
    } else {
      console.warn(`REVIEW ${result.status} ${url}`);
    }
  } catch (error) {
    console.warn(`REVIEW ${url}: ${error instanceof Error ? error.message : error}`);
  }
}

const urls = [...externalUrls];
for (let index = 0; index < urls.length; index += 4) {
  await Promise.all(urls.slice(index, index + 4).map(checkUrl));
}
if (failures) process.exitCode = 1;
