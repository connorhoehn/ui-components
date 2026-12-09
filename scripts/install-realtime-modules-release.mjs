#!/usr/bin/env node
//
// Installs the pinned realtime-modules release into node_modules for CI.
//
// realtime-modules is an optional peer of this library. For local development
// package.json keeps `"@connorhoehn/realtime-modules": "file:../realtime-modules"`,
// a link to a sibling checkout, so a change on both sides can be tried together.
// A CI runner has no sibling checkout: `npm ci` leaves a dangling link, and the
// typecheck and every test that imports the peer fail ("Cannot find module").
//
// The release is not on a registry (its consumers vendor its packed tarball),
// so this script fetches the public source archive of the pinned release commit
// from GitHub (realtime-modules tracks its built dist/), copies what a consumer
// gets (package.json, dist, assets) plus src (the demo and Storybook configs
// alias the peer's TypeScript source) into node_modules/@connorhoehn/realtime-modules,
// and installs the release's own runtime dependencies there from its lockfile
// (`npm ci --omit=dev --omit=peer`, install scripts off), as a consumer's
// install would. Its client entry imports distributed-core, a github:
// dependency in a private repository, so that step needs git credentials for
// github.com (CI: .github/actions/realtime-modules). Peers (react, yjs,
// y-protocols, tiptap) are left out so they resolve from this package's
// node_modules: one React, one Yjs.
//
// The pin is package.json "realtimeModulesRelease": { version, commit }. Bump
// it, with the full 40-character commit of the release tag, when the library
// starts to need a newer realtime-modules.
//
// Usage:
//   node scripts/install-realtime-modules-release.mjs           (CI; keeps a working local link)
//   node scripts/install-realtime-modules-release.mjs --force   (replace a local link too)
//   ... --skip-deps   (only the release itself: enough for the typecheck, not
//                      for the tests that load its client entry)

import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, lstatSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const TARGET = join(ROOT, 'node_modules/@connorhoehn/realtime-modules');
const REPO = 'connorhoehn/realtime-modules';
const COPY = ['package.json', 'package-lock.json', 'dist', 'assets', 'src', 'LICENSE', 'README.md'];
const DELAYS_MS = [0, 15_000, 60_000];

const log = (msg) => console.log(`install-realtime-modules-release: ${msg}`);
const force = process.argv.includes('--force');
const skipDeps = process.argv.includes('--skip-deps');
const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
const pin = pkg.realtimeModulesRelease ?? {};
if (!/^\d+\.\d+\.\d+$/.test(pin.version ?? '') || !/^[0-9a-f]{40}$/.test(pin.commit ?? '')) {
  console.error('install-realtime-modules-release: package.json "realtimeModulesRelease" needs { version: "x.y.z", commit: <40-hex sha> }');
  process.exit(1);
}

const readOr = (file, fallback) => {
  try { return readFileSync(file, 'utf8'); } catch { return fallback; }
};

let link = false;
try { link = lstatSync(TARGET).isSymbolicLink(); } catch { /* absent */ }
if (!force) {
  // A link that resolves is a developer's sibling checkout: leave it alone.
  if (link && existsSync(join(TARGET, 'package.json'))) {
    const version = JSON.parse(readOr(join(TARGET, 'package.json'), '{}')).version;
    log(`keeping the local link (realtime-modules ${version}); pass --force to replace it with ${pin.version}`);
    process.exit(0);
  }
  if (!link && readOr(join(TARGET, '.release-commit'), '').trim() === pin.commit) {
    log(`realtime-modules ${pin.version} already installed`);
    process.exit(0);
  }
}

/** Runs `attempt` until it succeeds, waiting longer after each failure. */
async function withRetries(what, attempt) {
  let last;
  for (const [i, delay] of DELAYS_MS.entries()) {
    if (delay) {
      log(`${what}: retrying in ${delay / 1000}s`);
      await new Promise((r) => setTimeout(r, delay));
    }
    try {
      return await attempt();
    } catch (err) {
      last = err;
      console.warn(`install-realtime-modules-release: ${what}: attempt ${i + 1} failed: ${err.message}`);
    }
  }
  throw last;
}

const work = mkdtempSync(join(tmpdir(), 'rm-release-'));
try {
  const archive = join(work, 'release.tar.gz');
  await withRetries('download', async () => {
    const res = await fetch(`https://codeload.github.com/${REPO}/tar.gz/${pin.commit}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    writeFileSync(archive, Buffer.from(await res.arrayBuffer()));
  });
  execFileSync('tar', ['-xzf', archive, '-C', work]);
  const src = join(work, `realtime-modules-${pin.commit}`);
  const got = JSON.parse(readFileSync(join(src, 'package.json'), 'utf8'));
  if (got.name !== '@connorhoehn/realtime-modules' || got.version !== pin.version) {
    throw new Error(`commit ${pin.commit} is ${got.name}@${got.version}, not @connorhoehn/realtime-modules@${pin.version}`);
  }
  // Every entrypoint the release declares must be in its tracked dist.
  const missing = [];
  for (const [sub, entry] of Object.entries(got.exports ?? {})) {
    const file = typeof entry === 'string' ? entry : entry?.import ?? entry?.default ?? entry?.require;
    if (typeof file === 'string' && !file.includes('*') && !existsSync(join(src, file))) missing.push(`${sub} -> ${file}`);
  }
  if (missing.length) throw new Error(`the release archive lacks built entrypoints:\n  ${missing.join('\n  ')}`);

  rmSync(TARGET, { recursive: true, force: true });
  for (const part of COPY) {
    if (existsSync(join(src, part))) cpSync(join(src, part), join(TARGET, part), { recursive: true });
  }

  if (!skipDeps) await withRetries('npm ci of its runtime dependencies', async () => {
    rmSync(join(TARGET, 'node_modules'), { recursive: true, force: true });
    execFileSync('npm', ['ci', '--omit=dev', '--omit=peer', '--no-audit', '--no-fund'], {
      cwd: TARGET,
      stdio: 'inherit',
      env: { ...process.env, npm_config_ignore_scripts: 'true' },
    });
  });

  if (!skipDeps) writeFileSync(join(TARGET, '.release-commit'), `${pin.commit}\n`);
  log(`realtime-modules ${pin.version} (${pin.commit.slice(0, 12)}) installed from the release archive`);
} finally {
  rmSync(work, { recursive: true, force: true });
}
