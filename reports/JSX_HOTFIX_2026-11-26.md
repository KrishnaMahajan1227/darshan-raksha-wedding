# App.tsx JSX transform fix — 26 November 2026

## Problem
The original `src/App.tsx`, in function `Bg`, contained a stray `}` after the current background `<picture>` element. Vite/esbuild reported `The character "}" is not valid inside a JSX element`.

## Fix
Removed exactly the stray `}` after `</picture>` in the current scene layer; no design, photographs, content, CSS, or config changes.

## Checks completed
- TypeScript TSX parser: zero parse diagnostics.
- TypeScript transpileModule: zero diagnostics.
- `node scripts/check.mjs`: pass.
- `node scripts/compile-offline.cjs`: pass.
- Static preview JavaScript syntax validation: pass.

## Unverified
The standard Vite production build is not run in this environment because the project's Vite/node_modules installation is not available here. On your Windows machine run `npm run build` and `npm run dev` to verify normal Vite tooling.
