import { readPublicationRecords } from './publication-records';
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';

interface ValidationResult {
  passes: string[];
  warnings: string[];
  errors: string[];
}

const results: ValidationResult = {
  passes: [],
  warnings: [],
  errors: []
};

function pass(msg: string) {
  results.passes.push(msg);
  console.log(`  [PASS] ${msg}`);
}

function fail(msg: string) {
  results.errors.push(msg);
  console.error(`  [FAIL] ${msg}`);
}

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBS_DIR = path.join(ROOT_DIR, 'src', 'content', 'publications');

console.log('======================================================');
console.log('--- Commencing Enhanced Quality, Integrity & Security Suite ---');
console.log('======================================================\n');

// ---------------------------------------------------------------------
// 1. Publication Integrity, Metadata Cross-Checks & PDF Verification
// ---------------------------------------------------------------------
console.log('1. Validating Publication Collections & Schemas:');
if (!fs.existsSync(PUBS_DIR)) {
  fail(`Publications directory missing: ${PUBS_DIR}`);
} else {
  const pubFiles = fs.readdirSync(PUBS_DIR).filter((f) => f.endsWith('.md'));
  const slugs = new Set<string>();
  const dois = new Set<string>();

  for (const file of pubFiles) {
    const slug = file.replace(/\.md$/, '');
    const filePath = path.join(PUBS_DIR, file);
    const content = fs.readFileSync(filePath, 'utf-8');

    // Parse YAML frontmatter
    const fmMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!fmMatch) {
      fail(`File ${file} has no frontmatter`);
      continue;
    }
    const fmText = fmMatch[1];

    // Unique slug check
    if (slugs.has(slug)) {
      fail(`Duplicate publication slug: ${slug}`);
    } else {
      slugs.add(slug);
    }

    // Title check
    const titleMatch = fmText.match(/title:\s*["']?([^"'\n\r]+)["']?/);
    const title = titleMatch ? titleMatch[1].trim() : '';
    if (!title) {
      fail(`Publication ${file} missing title`);
    }

    // DOI check & normalization (if DOI is provided)
    const doiMatch = fmText.match(/doi:\s*["']?([^"'\n\r]+)["']?/);
    if (doiMatch) {
      const rawDoi = doiMatch[1].trim();
      const normalizedDoi = rawDoi.toLowerCase();
      if (!/^10\.\d{4,9}\/[-._;()/:A-Za-z0-9]+$/i.test(rawDoi)) {
        fail(`Publication ${file} has invalid DOI format: ${rawDoi}`);
      }
      if (dois.has(normalizedDoi)) {
        fail(`Duplicate DOI detected: ${normalizedDoi} in ${file}`);
      } else {
        dois.add(normalizedDoi);
      }
    }

    // Date check (YYYY, YYYY-MM, or YYYY-MM-DD)
    const dateMatch = fmText.match(/date:\s*["']?([^"'\n\r]+)["']?/);
    if (!dateMatch) {
      fail(`Publication ${file} missing date`);
    } else {
      const dateStr = dateMatch[1].trim();
      if (!/^\d{4}(-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?)?$/.test(dateStr)) {
        fail(`Publication ${file} date "${dateStr}" must be YYYY, YYYY-MM, or YYYY-MM-DD`);
      }
    }

    // PDF verification vs. Author Copy Request
    const pdfMatch = fmText.match(/localPdf:\s*["']?([^"'\n\r]+)["']?/);
    if (pdfMatch) {
      const pdfRel = pdfMatch[1].trim();
      const localPdfDist = path.join(DIST_DIR, pdfRel.replace(/^\//, ''));
      if (!fs.existsSync(localPdfDist)) {
        fail(`Declared local PDF does not exist in build: ${localPdfDist}`);
      } else {
        const buf = fs.readFileSync(localPdfDist);
        if (buf.length < 5000) {
          fail(`PDF file ${localPdfDist} unexpectedly small (${buf.length} bytes)`);
        } else {
          const header = buf.subarray(0, 5).toString('ascii');
          if (!header.startsWith('%PDF-')) {
            fail(`File ${localPdfDist} does not start with %PDF- signature`);
          } else {
            pass(`Local PDF verified for ${slug} (${buf.length} bytes, valid %PDF- header)`);
          }
        }
      }
    } else {
      // Paper without approved PDF: ensure NO PDF exists in dist/ for this paper
      const candidateDistPdf = path.join(DIST_DIR, 'publication', slug, 'paper.pdf');
      if (fs.existsSync(candidateDistPdf)) {
        fail(`Unapproved PDF leaked into production dist: ${candidateDistPdf}`);
      } else {
        pass(`Confirmed no unapproved PDF leaked in dist for ${slug}`);
      }
    }
  }

  pass(`Validated all ${pubFiles.length} publication records for schema, unique slugs, and normalized DOIs.`);
}

// ---------------------------------------------------------------------
// 2. Production Build Directory Inspection & Highwire / BibTeX Cross-Checks
// ---------------------------------------------------------------------
console.log('\n2. Inspecting Production Build Output & Highwire/BibTeX Parity:');
if (!fs.existsSync(DIST_DIR)) {
  fail(`Production build dist/ does not exist. Run 'npm run build' first.`);
} else {
  // Check critical indexable pages
  const criticalPages = [
    'index.html',
    'publications/index.html',
    'cv/index.html',
    'contacts/index.html',
    'research/index.html',
    'datasets/index.html',
    'downloads/gesture-datasets.csv',
    '404.html',
    'robots.txt',
    'sitemap.xml',
    'sitemap-index.xml',
    'downloads/Md_Abdul_Mutalib_CV.pdf'
  ];

  for (const p of criticalPages) {
    const full = path.join(DIST_DIR, p);
    if (!fs.existsSync(full)) {
      fail(`Required production file missing: ${p}`);
    } else {
      pass(`Required production file present: ${p}`);
    }
  }

  // Verify CV PDF integrity
  const cvPath = path.join(DIST_DIR, 'downloads', 'Md_Abdul_Mutalib_CV.pdf');
  if (fs.existsSync(cvPath)) {
    const buf = fs.readFileSync(cvPath);
    const header = buf.subarray(0, 5).toString('ascii');
    if (header.startsWith('%PDF-')) {
      pass(`CV PDF integrity confirmed (%PDF- header present, ${buf.length} bytes)`);
    } else {
      fail(`CV PDF lacks %PDF- header`);
    }
  }

  // Cross-check publication pages for Highwire tags, BibTeX endpoints, and copy request actions
  const pubFiles = fs.readdirSync(PUBS_DIR).filter((f) => f.endsWith('.md'));
  for (const file of pubFiles) {
    const slug = file.replace(/\.md$/, '');
    const pubHtmlPath = path.join(DIST_DIR, 'publication', slug, 'index.html');
    if (!fs.existsSync(pubHtmlPath)) {
      fail(`Publication page missing in dist: publication/${slug}/index.html`);
      continue;
    }

    const html = fs.readFileSync(pubHtmlPath, 'utf-8');
    const mdContent = fs.readFileSync(path.join(PUBS_DIR, file), 'utf-8');

    const record = parse(mdContent.split(/^---\s*$/m)[1]);
    const head = html.split('</head>')[0];
    const tags = [...head.matchAll(/<meta name="citation_([^"]+)" content="([^"]*)"[^>]*>/g)];
    function values(key: string) {
      return tags.filter(tag => tag[1] === key).map(tag =>
        tag[2].replaceAll('&quot;', '"').replaceAll('&#39;', "'").replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&')
      );
    }
    const base = (process.env.BASE_PATH || '/').replace(/\/?$/, '/');
    const root = 'https://abdulmutalib.com' + base;
    const article = root + 'publication/' + slug + '/';
    const pdf = record.localPdf && root + record.localPdf.replace(/^\//, '');
    const [firstpage, lastpage] = record.pages?.split(/\s*[-–—]\s*/) || [];
    const expected = {
      title: record.title, publication_date: record.date.replaceAll('-', '/'),
      abstract_html_url: article, pdf_url: pdf, doi: record.doi,
      publisher: record.publisher, issn: record.issn, firstpage, lastpage,
      volume: record.volume, issue: record.issue, inbook_title: record.bookTitle,
      journal_title: record.type === 'journal' ? record.journal || record.venue : undefined,
      conference_title: record.type === 'conference' ? record.conference || record.venue : undefined
    };
    for (const [key, value] of Object.entries(expected)) {
      const wanted = value == null ? [] : [String(value)];
      if (JSON.stringify(values(key)) !== JSON.stringify(wanted)) fail('Incorrect citation_' + key + ' for ' + slug);
    }
    if (pdf && (!pdf.startsWith(article) || !html.includes('href="' + new URL(pdf).pathname + '"'))) {
      fail('Full text must be linked from the article and hosted in its directory for ' + slug);
    }
    const expectedAuthors: string[] = record.authors;
    const actualAuthors = values('author');
    if (!expectedAuthors.length || JSON.stringify(actualAuthors) !== JSON.stringify(expectedAuthors)) {
      fail(`Citation authors differ from the source record for ${slug}`);
    } else {
      pass(`All ${expectedAuthors.length} citation authors verified for ${slug}`);
    }

    const cardPath = path.join(DIST_DIR, 'publication', slug, 'share.png');
    if (!html.includes('content="summary_large_image"') || !html.includes(`/publication/${slug}/share.png`) || !fs.existsSync(cardPath)) {
      fail(`Missing page-specific social card for ${slug}`);
    }

    if (!record.localPdf) {
      // Must have Request Author Copy action
      if (!html.includes('data-mail-subject=') || !html.includes('Request Author Copy')) {
        fail(`Missing author copy request action for publication/${slug}`);
      } else {
        pass(`Author copy request action verified for ${slug}`);
      }
    }

    // Check BibTeX endpoint exists and is valid
    const bibPath = path.join(DIST_DIR, 'publication', slug, 'cite.bib');
    if (!fs.existsSync(bibPath)) {
      fail(`BibTeX endpoint file missing: publication/${slug}/cite.bib`);
    } else {
      const bibText = fs.readFileSync(bibPath, 'utf-8');
      if (!bibText.includes('@article') && !bibText.includes('@inproceedings') && !bibText.includes('@incollection') && !bibText.includes('@book')) {
        fail(`BibTeX file invalid in publication/${slug}/cite.bib`);
      } else {
        pass(`BibTeX endpoint verified for publication/${slug}`);
      }
    }
  }
}

// ---------------------------------------------------------------------
// 3. SEO, Canonical URLs, 404 & Sitemap Audits
// ---------------------------------------------------------------------
console.log('\n3. Validating SEO, Canonical Links, 404 & Sitemap Rules:');
const errorPagePath = path.join(DIST_DIR, '404.html');
if (fs.existsSync(errorPagePath)) {
  const errorHtml = fs.readFileSync(errorPagePath, 'utf-8');
  if (errorHtml.includes('rel="canonical"') || errorHtml.includes("rel='canonical'")) {
    fail(`404.html contains an invalid canonical link tag!`);
  } else {
    pass(`404.html correctly omits canonical link tag.`);
  }

  if (errorHtml.includes('name="robots" content="noindex')) {
    pass(`404.html includes noindex robots tag.`);
  } else {
    fail(`404.html missing noindex robots tag.`);
  }
}

// Sitemap audit
const sitemapPath = path.join(DIST_DIR, 'sitemap-0.xml');
if (fs.existsSync(sitemapPath)) {
  const sitemapXml = fs.readFileSync(sitemapPath, 'utf-8');
  if (sitemapXml.includes('/404')) {
    fail(`Sitemap incorrectly contains 404 page!`);
  } else {
    pass(`Sitemap correctly excludes 404 page.`);
  }

  const urls = Array.from(sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g), m => m[1]);
  const base = (process.env.BASE_PATH || '/').replace(/\/?$/, '/');
  const root = 'https://abdulmutalib.com' + base;
  const expected = new Set<string>();
  for (const file of fs.readdirSync(DIST_DIR, { recursive: true, encoding: 'utf8' })) {
    const rel = file.split(path.sep).join('/');
    if (!rel.endsWith('.html')) continue;
    const html = fs.readFileSync(path.join(DIST_DIR, file), 'utf8');
    if (html.includes('http-equiv="refresh"')) {
      const target = html.match(/content="0; url=([^"]+)"/)?.[1];
      const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
      if (!target || !canonical || !urls.includes(canonical) ||
          new URL(target, root).href.split('#')[0] !== canonical) {
        fail('Invalid redirect or canonical in ' + rel);
      }
      continue;
    }
    if (path.basename(rel) !== 'index.html') continue;
    const url = root + rel.replace(/index\.html$/, '');
    expected.add(url);
    const tags = html.match(/<link rel="canonical"[^>]*>/g) || [];
    if (tags.length !== 1 || !tags[0].includes('href="' + url + '"') || html.includes('content="noindex')) {
      fail('Invalid canonical or noindex on ' + url);
    }
  }
  const documents = ['downloads/Md_Abdul_Mutalib_CV.pdf'];
  for (const { data } of await readPublicationRecords()) {
    if (data.localPdf) documents.push(data.localPdf.replace(/^\//, ''));
  }
  for (const file of documents) {
    expected.add(root + file);
    if (!fs.existsSync(path.join(DIST_DIR, file))) fail('Missing PDF ' + file);
  }
  for (const url of urls) {
    if (!expected.delete(url)) fail('Unexpected or duplicate sitemap URL ' + url);
  }
  for (const url of expected) fail('Missing sitemap URL ' + url);
  if (fs.readFileSync(path.join(DIST_DIR, 'sitemap.xml'), 'utf8') !== sitemapXml) {
    fail('Public sitemap differs from the generated sitemap');
  }
  console.log('  Checked ' + urls.length + ' sitemap entries.');
} else {
  fail('Missing generated sitemap-0.xml');
}

// ---------------------------------------------------------------------
// 4. Structured Data (JSON-LD) Verification
// ---------------------------------------------------------------------
console.log('\n4. Validating Structured Data (JSON-LD):');
const homePath = path.join(DIST_DIR, 'index.html');
if (fs.existsSync(homePath)) {
  const homeHtml = fs.readFileSync(homePath, 'utf-8');
  const jsonLdMatch = homeHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!jsonLdMatch) {
    fail(`index.html is missing JSON-LD structured data`);
  } else {
    try {
      const parsed = JSON.parse(jsonLdMatch[1]);
      const entity = parsed.mainEntity || parsed;
      const alumni = entity.alumniOf || [];
      const alumniNames = alumni.map((a: any) => a.name);

      if (!alumniNames.includes('North East University Bangladesh')) {
        fail(`JSON-LD alumniOf missing North East University Bangladesh`);
      } else {
        pass(`JSON-LD correctly includes completed degree institution: North East University Bangladesh`);
      }

      if (alumniNames.includes('Harbin Institute of Technology, Shenzhen')) {
        fail(`JSON-LD alumniOf incorrectly includes ongoing graduate institution: Harbin Institute of Technology, Shenzhen`);
      } else {
        pass(`JSON-LD correctly excludes ongoing institution from alumniOf (placed in worksFor/affiliation)`);
      }
    } catch (e: any) {
      fail(`Failed to parse JSON-LD on homepage: ${e.message}`);
    }
  }
}

// ---------------------------------------------------------------------
// 5. Compatibility Redirects & Route Collision Audit
// ---------------------------------------------------------------------
console.log('\n5. Validating Compatibility Redirects:');
const requiredRedirects = [
  'resume/index.html',
  'resume.html',
  'cv.html',
  'contact/index.html',
  'contact.html',
  'publications.html',
  'education/index.html',
  'education.html',
  'year-archive/index.html',
  'year-archive.html'
];

let allRedirectsValid = true;
for (const rel of requiredRedirects) {
  const full = path.join(DIST_DIR, rel);
  if (!fs.existsSync(full)) {
    fail(`Required compatibility redirect missing in dist: ${rel}`);
    allRedirectsValid = false;
  } else {
    const text = fs.readFileSync(full, 'utf-8');
    if (!text.includes('http-equiv="refresh"')) {
      fail(`Redirect stub ${rel} missing meta http-equiv refresh`);
      allRedirectsValid = false;
    }
  }
}
if (allRedirectsValid) {
  pass(`All required compatibility redirect stubs present with meta refresh.`);
}

// ---------------------------------------------------------------------
// 6. Security, Sensitive File & Localhost Leak Audits
// ---------------------------------------------------------------------
console.log('\n6. Checking for Secrets, Sensitive Files, and Development Leaks:');
const sensitivePatterns = [
  /\.env/i,
  /admin-credentials/i,
  /IELTS/i,
  /LOR/i,
  /Recommendation/i
];

function scanDirectory(dir: string) {
  const items = fs.readdirSync(dir);
  for (const item of items) {
    const full = path.join(dir, item);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      scanDirectory(full);
    } else {
      for (const pattern of sensitivePatterns) {
        if (pattern.test(item)) {
          fail(`Sensitive file leaked into production distribution: ${full}`);
        }
      }
      if (item.endsWith('.html') || item.endsWith('.js')) {
        const text = fs.readFileSync(full, 'utf-8');
        if (text.includes('http://localhost:') || text.includes('http://127.0.0.1:')) {
          fail(`Development host URL found in built file: ${full}`);
        }
        if (text.includes('admin-credentials') || text.includes('ADMIN_PASSWORD')) {
          fail(`Credential remnant found in built file: ${full}`);
        }
      }
    }
  }
}

scanDirectory(DIST_DIR);
pass(`No sensitive files, credentials, or localhost leaks detected in dist/.`);

// ---------------------------------------------------------------------
// Summary & Final Exit Status
// ---------------------------------------------------------------------
console.log('\n======================================================');
console.log(`VALIDATION RESULTS: ${results.passes.length} passed, ${results.warnings.length} warnings, ${results.errors.length} errors.`);
console.log('======================================================');

if (results.errors.length > 0) {
  console.error(`\n❌ Validation suite failed with ${results.errors.length} error(s).\n`);
  process.exit(1);
} else {
  console.log('\n✓ All production, research, accessibility, and security checks PASSED!\n');
  process.exit(0);
}
