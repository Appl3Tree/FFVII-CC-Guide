import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');
const fallbackHtmlPath = path.join(distDir, '404.html');

if (!fs.existsSync(indexHtmlPath)) {
  console.error('[postbuild] dist/index.html not found.');
  process.exit(1);
}

const html = fs.readFileSync(indexHtmlPath, 'utf8');

if (html.includes('fonts.googleapis.com') || html.includes('fonts.gstatic.com')) {
  console.error('[postbuild] FAIL — external Google Fonts leaked into dist/index.html.');
  process.exit(1);
}
if (/<style[\s>]/i.test(html)) {
  console.error('[postbuild] FAIL — inline <style> tag leaked into dist/index.html.');
  process.exit(1);
}
if (html.includes('__CSP__')) {
  console.error('[postbuild] FAIL — __CSP__ placeholder not substituted.');
  process.exit(1);
}
if (html.includes("'unsafe-inline'") || html.includes("'unsafe-eval'") || html.includes('*.firebaseapp.com')) {
  console.error('[postbuild] FAIL — forbidden unsafe-inline/unsafe-eval or wildcard *.firebaseapp.com in dist/index.html.');
  process.exit(1);
}
if (
  !html.includes("style-src 'self'") ||
  !html.includes("font-src 'self'") ||
  !html.includes("object-src 'none'")
) {
  console.error('[postbuild] FAIL — strict CSP directives missing in dist/index.html.');
  process.exit(1);
}

fs.copyFileSync(indexHtmlPath, fallbackHtmlPath);
console.log('[postbuild] PASS — dist/404.html generated and strict CSP/font invariants verified.');
