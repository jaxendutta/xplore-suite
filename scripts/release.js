#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const ask = (query) => new Promise((resolve) => rl.question(query, resolve));

function run(cmd, silent = false) {
  return execSync(cmd, { stdio: silent ? 'pipe' : 'inherit', encoding: 'utf-8' });
}

function runSilent(cmd) {
  try {
    return execSync(cmd, { stdio: 'pipe', encoding: 'utf-8' }).trim();
  } catch (err) {
    return null;
  }
}

async function main() {
  console.log('\n===========================================');
  console.log('        Xplore Suite Release Helper         ');
  console.log('===========================================\n');

  const pkgPath = path.resolve(__dirname, '../package.json');
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'));
  const currentVersion = pkg.version;

  const [major, minor, patch] = currentVersion.split('.').map(Number);
  const nextPatch = `${major}.${minor}.${patch + 1}`;
  const nextMinor = `${major}.${minor + 1}.0`;
  const nextMajor = `${major + 1}.0.0`;

  let targetVersion = process.argv[2];

  if (!targetVersion) {
    console.log(`Current version: \x1b[36m${currentVersion}\x1b[0m\n`);
    console.log(`  1) Patch  -> \x1b[32m${nextPatch}\x1b[0m (Recommended)`);
    console.log(`  2) Minor  -> \x1b[33m${nextMinor}\x1b[0m`);
    console.log(`  3) Major  -> \x1b[35m${nextMajor}\x1b[0m`);
    console.log(`  4) Current -> ${currentVersion}`);
    console.log(`  5) Custom version\n`);

    const choice = (await ask('Select release target [1]: ')).trim() || '1';

    if (choice === '1' || choice.toLowerCase() === 'patch') {
      targetVersion = nextPatch;
    } else if (choice === '2' || choice.toLowerCase() === 'minor') {
      targetVersion = nextMinor;
    } else if (choice === '3' || choice.toLowerCase() === 'major') {
      targetVersion = nextMajor;
    } else if (choice === '4' || choice.toLowerCase() === 'current') {
      targetVersion = currentVersion;
    } else if (choice === '5' || choice.toLowerCase() === 'custom') {
      targetVersion = (await ask('Enter custom version (e.g. 0.1.0): ')).trim();
    } else if (/^\d+\.\d+\.\d+/.test(choice)) {
      targetVersion = choice;
    } else {
      console.log('\x1b[31mInvalid choice. Release aborted.\x1b[0m');
      rl.close();
      process.exit(1);
    }
  } else if (targetVersion === 'patch') {
    targetVersion = nextPatch;
  } else if (targetVersion === 'minor') {
    targetVersion = nextMinor;
  } else if (targetVersion === 'major') {
    targetVersion = nextMajor;
  }

  if (!targetVersion || !/^\d+\.\d+\.\d+/.test(targetVersion)) {
    console.log(`\x1b[31mError: Invalid version "${targetVersion}". Format must be X.Y.Z\x1b[0m`);
    rl.close();
    process.exit(1);
  }

  const tagName = `v${targetVersion}`;

  // Check if tag already exists locally or remotely
  const existingLocalTag = runSilent(`git tag -l ${tagName}`);
  if (existingLocalTag) {
    console.log(`\x1b[31mError: Tag "${tagName}" already exists locally.\x1b[0m`);
    rl.close();
    process.exit(1);
  }

  const existingRemoteTag = runSilent(`git ls-remote --tags origin ${tagName}`);
  if (existingRemoteTag) {
    console.log(`\x1b[31mError: Tag "${tagName}" already exists on remote origin.\x1b[0m`);
    rl.close();
    process.exit(1);
  }

  // Sanity-check that the packed extensions are present in the manifest
  if (!pkg.extensionPack || pkg.extensionPack.length === 0) {
    console.log('\x1b[31mError: package.json has no "extensionPack" entries. Nothing to pack.\x1b[0m');
    rl.close();
    process.exit(1);
  }

  // Check CHANGELOG.md
  const changelogPath = path.resolve(__dirname, '../CHANGELOG.md');
  if (fs.existsSync(changelogPath)) {
    const changelog = fs.readFileSync(changelogPath, 'utf-8');
    if (!changelog.includes(`## ${targetVersion}`)) {
      console.log(`\x1b[33mWarning: CHANGELOG.md does not have a "## ${targetVersion}" heading.\x1b[0m`);
    }
  } else {
    console.log('\x1b[33mWarning: CHANGELOG.md not found.\x1b[0m');
  }

  // Confirmation prompt - default is NO
  console.log('\n-------------------------------------------');
  console.log(` Target Release: \x1b[1m\x1b[32m${tagName}\x1b[0m`);
  console.log(` Pack Contents:  \x1b[36m${pkg.extensionPack.join(', ')}\x1b[0m`);
  console.log(` Current Branch: \x1b[36m${runSilent('git branch --show-current')}\x1b[0m`);
  console.log('-------------------------------------------\n');

  const answer = (await ask(`Are you sure you want to release ${tagName}? (y/N): `)).trim().toLowerCase();
  rl.close();

  if (answer !== 'y' && answer !== 'yes') {
    console.log('\n\x1b[33mRelease cancelled by user (default is No).\x1b[0m\n');
    process.exit(0);
  }

  console.log('\n\x1b[36m[1/4] Updating package.json...\x1b[0m');
  pkg.version = targetVersion;
  fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n', 'utf-8');

  console.log('\n\x1b[36m[2/4] Committing release changes...\x1b[0m');
  run('git add package.json');
  if (fs.existsSync(changelogPath)) {
    run('git add CHANGELOG.md');
  }
  const status = runSilent('git status -s');
  if (status) {
    run(`git commit -m "Release ${tagName}"`);
  }

  console.log('\n\x1b[36m[3/4] Pushing commits to origin...\x1b[0m');
  run('git push origin main');

  console.log(`\n\x1b[36m[4/4] Creating and pushing tag ${tagName}...\x1b[0m`);
  run(`git tag ${tagName}`);
  run(`git push origin ${tagName}`);

  console.log('\n===========================================');
  console.log(`\x1b[32mRelease ${tagName} triggered successfully!\x1b[0m`);
  console.log('===========================================');
  console.log('\nGitHub Actions is now building and publishing to:');
  console.log('  - Visual Studio Code Marketplace');
  console.log('  - Open VSX Registry');
  console.log('\nTrack live workflow progress at:');
  console.log('\x1b[34mhttps://github.com/jaxendutta/xplore-suite/actions\x1b[0m\n');
}

main().catch((err) => {
  console.error('\x1b[31m\nRelease failed:\x1b[0m', err.message);
  process.exit(1);
});
