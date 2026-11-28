// Prints every invite's card page (/invite/<slug>/card/) to public/invites/<slug>.pdf.
// Run with `npm run invite-pdf` after adding or changing an invite, then commit the PDFs.
// Uses the Google Chrome installed on this computer.
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { preview } from 'astro';
import { chromium } from 'playwright-core';

const root = process.cwd();
const outDir = path.join(root, 'public', 'invites');
const build = () => execSync('npx astro build', { stdio: 'inherit' });

build();
const inviteDir = path.join(root, 'dist', 'invite');
const slugs = fs.readdirSync(inviteDir).filter((s) => fs.existsSync(path.join(inviteDir, s, 'card', 'index.html')));
fs.mkdirSync(outDir, { recursive: true });

const port = 4399;
const server = await preview({ root, logLevel: 'error', server: { host: '127.0.0.1', port } });
const browser = await chromium.launch({ channel: 'chrome' });
try {
  for (const slug of slugs) {
    const page = await browser.newPage();
    await page.goto(`http://127.0.0.1:${port}/invite/${slug}/card/`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForFunction(() => [...document.images].every((img) => img.complete && img.naturalWidth > 0), null, { timeout: 30000 });
    const file = path.join(outDir, `${slug}.pdf`);
    await page.pdf({ path: file, preferCSSPageSize: true, printBackground: true });
    console.log(`✓ ${path.relative(root, file)}`);
    await page.close();
  }
} finally {
  await browser.close();
  await server.stop();
}

// Build again so each invite shows its "Download as PDF" link.
build();
