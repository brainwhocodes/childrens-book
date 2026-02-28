# Development setup (Windows + Electron + better-sqlite3)

## Current requirement
- Use Node.js in the `>=20 <23` range (this project is set up for Node 22).
- Keep environment package manager at pnpm (workspace currently uses Corepack).

## Why better-sqlite3 failed to install
`better-sqlite3` is a native module and needs either:
- a matching prebuilt binary for your Node version, or
- a working C++ build toolchain for source compilation.

Your logs show no suitable prebuilt package for Node 24, and no VC++ toolset.

## Required steps
1. Use Node 22
   - `nvm install 22.14.0`
   - `nvm use 22.14.0`
   - restart terminal
2. Set toolchain version for node-gyp (optional safety)
   - PowerShell (current session): `$env:npm_config_msvs_version = "2022"`
   - Persisted: `setx npm_config_msvs_version 2022`
3. Install Visual Studio C++ build tools
   - Install "Desktop development with C++" (includes MSVC toolset + Windows SDK).
4. Reinstall dependencies
   - from repo root:
   - `pnpm install`

## Fast path after setup
- `pnpm install`
- `pnpm run typecheck:backend`
- `pnpm run build:backend`
