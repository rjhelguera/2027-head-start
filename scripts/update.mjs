// Runs before every Cloudflare build (see "deploy" in package.json).
// It fetches the newest 2027 Head Start code from the original repository and copies it over this copy's code,
// so "updating" is just: Cloudflare dashboard -> your Worker -> Deployments -> open the latest build -> Retry build.
// Your data, your password and your settings live in the database, not in these files, so they are untouched.
// It never touches wrangler.toml (that file holds YOUR database id). If anything goes wrong it changes
// nothing and the build carries on with the code already here.
// Skip it by setting the build variable HEAD_START_SKIP_UPDATE=1. It only runs inside a build (CI), never on a laptop.
import { execSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const UPSTREAM = process.env.HEAD_START_UPSTREAM || 'https://codeload.github.com/rjhelguera/2027-head-start/tar.gz/refs/heads/main';
const COPY = ['src', 'migrations', 'scripts', 'README.md', 'AI-SETUP.md', 'PROMPT.md', 'LICENSE', 'package.json'];
const ver = f => { try { return (readFileSync(f, 'utf8').match(/VERSION = '([0-9.]+)'/) || [])[1] || 'unknown'; } catch { return 'unknown'; } };

try {
  if (process.env.HEAD_START_SKIP_UPDATE) { console.log('[head-start] update skipped (HEAD_START_SKIP_UPDATE is set)'); process.exit(0); }
  if (!process.env.WORKERS_CI && !process.env.CI) { console.log('[head-start] not in a build, leaving the code as it is'); process.exit(0); }
  const before = ver('src/version.js');
  const res = await fetch(UPSTREAM, { redirect: 'follow' });
  if (!res.ok) throw new Error('download failed: HTTP ' + res.status);
  const tmp = mkdtempSync(join(tmpdir(), 'receipts-'));
  writeFileSync(join(tmp, 'latest.tgz'), Buffer.from(await res.arrayBuffer()));
  execSync('tar -xzf latest.tgz', { cwd: tmp, stdio: 'ignore' });
  const dir = readdirSync(tmp).find(n => n !== 'latest.tgz');
  const root = join(tmp, dir || '');
  // only accept something that really is 2027 Head Start (never a plain Receipts copy)
  if (!dir || !existsSync(join(root, 'src', 'worker.js')) || !existsSync(join(root, 'src', 'version.js')) || !existsSync(join(root, 'src', 'briefs.js'))) throw new Error('the download does not look like 2027 Head Start');
  for (const item of COPY) if (existsSync(join(root, item))) cpSync(join(root, item), item, { recursive: true, force: true });
  rmSync(tmp, { recursive: true, force: true });
  const after = ver('src/version.js');
  console.log(before === after ? `[head-start] already on the latest version (v${after})` : `[head-start] updated v${before} -> v${after}`);
} catch (e) {
  console.log('[head-start] could not check for updates, building the code already here. Reason: ' + (e && e.message || e));
}
