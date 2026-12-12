#!/usr/bin/env node
// Stamps the release version into app/release.json before a CI build.
// app.config.ts reads it, so the EAS cloud build sees the stamped version.
// Run it only in a CI checkout: the change is meant to be built, not committed.
//
// Usage: node scripts/set-app-version.mjs <X.Y.Z | X.Y.Z-dev.N>

import { writeFileSync } from 'node:fs';

// Stable X.Y.Z, or a dev build X.Y.Z-dev.N. Nothing else is accepted.
const VERSION = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(-dev\.(0|[1-9]\d*))?$/;

const version = process.argv[2] ?? '';
if (!VERSION.test(version)) {
  console.error(`Expected X.Y.Z or X.Y.Z-dev.N, received: ${version || '(none)'}`);
  process.exit(1);
}

writeFileSync(new URL('../release.json', import.meta.url), `${JSON.stringify({ version })}\n`);
console.log(`release.json version set to ${version}`);
