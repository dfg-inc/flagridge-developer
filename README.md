# flagridge-developer

Independent Flagridge Developer Skills plugin. Distribution: **`flagridge-developer.zip`**.

## Clone / develop

```bash
git clone https://github.com/dfg-inc/flagridge-developer.git
cd flagridge-developer
npm ci
export FLAGRIDGE_BA_ROOT=/path/to/flagridge-ba
export FLAGRIDGE_ARCHITECT_ROOT=/path/to/flagridge-architect
export FLAGRIDGE_DEVELOPER_ROOT=$PWD
npm run verify
```

Includes Developer governance + Git Delivery compatibility checks. CI uses public sibling checkouts from `dfg-inc`.

## Install

[Releases](https://github.com/dfg-inc/flagridge-developer/releases): `flagridge-developer.zip` + `release-meta.json`.

## Release

This plugin's version is independent of Core, Runtime, and the other role plugins. `ecosystem.json` records it (`policy: independent`). Core pins change only when this plugin needs a newer Core: `node tools/scripts/set-ecosystem-version.mjs --vendor <core-version>`.

Tag `v$version` on GitLab first. After that tag pipeline passes, GitHub Actions publishes the ZIP.
