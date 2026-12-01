import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import sharp from 'sharp';

export async function getStaticPaths() {
  return (await getCollection('publications')).map(({ id, data }) => ({
    params: { slug: id }, props: { title: data.title, result: data.repro?.result ?? data.summary, year: data.year }
  }));
}

function escapeXml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function wrap(value: string, width: number, maxLines: number) {
  const lines: string[] = [];
  let line = '';
  for (const word of value.split(/\s+/)) {
    if (line && line.length + word.length + 1 > width) {
      lines.push(line);
      line = '';
    }
    line += line ? ' ' + word : word;
  }
  lines.push(line);
  const visible = lines.slice(0, maxLines);
  if (lines.length > maxLines) visible[maxLines - 1] += '…';
  return visible;
}

export const GET: APIRoute = async ({ props }) => {
  const title = wrap(props.title, 40, 5);
  const result = wrap(props.result, 65, 2);
  const titleLines = title.map((line, index) => `<text x="76" y="${176 + 57 * index}">${escapeXml(line)}</text>`);
  const resultLines = result.map((line, index) => `<text x="76" y="${520 + 38 * index}">${escapeXml(line)}</text>`);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#112b2a"/>
    <rect x="0" y="0" width="16" height="630" fill="#8bdfcd"/>
    <g font-family="sans-serif" fill="#8bdfcd" font-size="24">
      <text x="76" y="85">MD ABDUL MUTALIB · ${props.year}</text>
      <path d="M76 108H1124" stroke="#8bdfcd"/>
    </g>
    <g fill="#ffffff" font-family="sans-serif" font-weight="bold" font-size="48">${titleLines.join('')}</g>
    <g fill="#8bdfcd" font-family="sans-serif" font-size="28">${resultLines.join('')}</g>
  </svg>`;
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(Uint8Array.from(png), { headers: { 'Content-Type': 'image/png' } });
};
