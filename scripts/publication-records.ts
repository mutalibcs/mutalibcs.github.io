import { readdir, readFile } from 'node:fs/promises';
import { parse } from 'yaml';

const publications = new URL('../src/content/publications/', import.meta.url);

export async function readPublicationRecords() {
  const filenames = (await readdir(publications)).filter((name) => name.endsWith('.md'));
  return Promise.all(filenames.map(async (filename) => {
    const markdown = await readFile(new URL(filename, publications), 'utf8');
    const frontmatter = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!frontmatter) throw new Error(`Missing frontmatter in ${filename}`);
    return {
      slug: filename.slice(0, -3),
      data: parse(frontmatter[1]) as {
        doi?: string;
        publisherUrl?: string;
        repositoryUrl?: string;
        localPdf?: string;
        preprintUrl?: string;
        codeArchiveUrl?: string;
      }
    };
  }));
}
