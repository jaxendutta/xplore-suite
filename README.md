# Xplore Suite

The lightest viewers for your data files, in one install. This is an
[extension pack](https://code.visualstudio.com/api/working-with-extensions/packaging-extension#extension-packs)
that bundles the Xplore family of extensions:

- [Parquet Xplore](https://marketplace.visualstudio.com/items?itemName=jxn.parquet-xplore) — the lightest Apache Parquet viewer for VS Code.
- [SQLite Xplore](https://marketplace.visualstudio.com/items?itemName=jxn.sqlite-xplore) — the lightest SQLite database viewer for VS Code.

Each extension is also available individually, and they are developed and
released independently. The pack exists purely so that installing one thing
gets you both viewers.

## Good to know

Uninstalling Xplore Suite does **not** uninstall the individual extensions.
This is standard VS Code extension pack behavior. Remove Parquet Xplore and
SQLite Xplore separately if you only want to drop part of the suite, or both
if you want to remove everything.

## Development

This repository contains no executable code. The whole extension is the
manifest in `package.json`; the `extensionPack` entries reference the
published extensions by `publisher.name`, so the pack never needs rebuilding
when the individual extensions update.

```bash
npm run package    # build xplore-suite-<version>.vsix
npm run release    # interactive version bump, commit, and tag
```

## Publishing

Releases follow the same flow as the individual extensions: `npm run release`
bumps the version, commits, and pushes a `v*` tag. A GitHub Actions workflow
then publishes the pack to both the VS Code Marketplace and Open VSX.

Both target extensions must already be published on a registry before the
pack can be published there.
