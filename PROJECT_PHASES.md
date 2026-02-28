# Children's Book App — Implementation Phases

## Phase 0 — Project Foundation
- Initialize monorepo structure with `backend/` as Electron main process and `frontend/` as Svelte renderer.
- Add shared package/contracts folder (types, constants, schema enums).
- Define canonical constants:
  - default page target: `8.2 in × 12 in` (2400 × 3508 px at 300 DPI) and `8.2 × 8.2 in` options if desired
  - support orientation swap
  - `KEY_COLOR` and mask/tolerance defaults
  - KDP trim preset limits (print presets)
- Create secure IPC contract for all privileged operations.
- Add initial migration runner bootstrap.

## Phase 1 — Core Data & Settings
- Implement SQLite + Drizzle with migration pipeline in backend.
- Add tables: `projects`, `project_settings`, `assets`, `backgrounds`, `characters`, `text_backgrounds`, `character_variants`, `scenes`, `scene_layers`, `texts`, `masks`, `ai_runs`, `exported_renders`.
- Create local project folder model (`project.db`, `assets/`, `renders/`, `exports/`).
- Add Settings page schema in app:
  - OpenRouter key management (encrypted)
  - default model settings
  - resolution presets
  - font cache controls
- Implement OpenRouter key encryption via `safeStorage.encryptString / decryptString` in backend.
- Add model/versioned JSON profile schema (v1) persistence layer.

## Phase 2 — AI Generation Core
- Implement OpenRouter client in backend with strict routing:
  - Vision/Profile model
  - Image generation model
  - Patch edit/inpaint model
- Support structured outputs using `response_format` + JSON schema validation.
- Add image generation endpoint supporting multi-image inputs.
- Add profile extraction endpoint returning canonical shape:
  - `schemaVersion`, `image`, `objects`, `people`, `environment`, `composition`, `symbolism_and_story`, `metadata`
- Persist raw profile JSON per asset and project-wide canonical character summary.
- Implement key-color generation mode:
  - request background on exact `KEY_COLOR`
  - enforce “do not use this color in subject” prompt constraint

## Phase 3 — Compositor MVP (Editor)
- Replace placeholder frontend with core app shell (Settings, Background, Character, Storyboard, Text Background, Compositor, Exports).
- Implement layered scene canvas (Konva):
  - background, character, text background, text, props layers
  - selection, transform, order, basic alignment tools
- Add scene schema bindings to Drizzle-backed scene model.
- Implement real text layer using local font faces.
- Add basic prompt-edit-per-layer workflow:
  - edit character, outfit, facial correction actions

## Phase 4 — Image Processing & Masked Edits
- Implement local chroma-key background removal pipeline:
  - RGBA conversion
  - color-distance alpha removal
  - edge feather + optional despill
- Implement true brush mask editor in UI and export mask metadata.
- Implement crop-and-stitch OpenRouter patch editing:
  - crop patch + mask
  - replace masked area with magenta hole
  - send patch prompt to model
  - composite only masked pixels back with feathered alpha
- Add working/export render mode split:
  - preview render (2K/4K)
  - export render target (`8.2 in × 12 in`/equivalent orientation)

## Phase 5 — Composition Outputs
- Background + character + text-background generation and library persistence.
- Text background generator (parchment, speech bubble, caption, comic panel) with chroma-key removal.
- Final render pipeline:
  - render combined art without text
  - overlay real text with Google Font faces
- Export paths:
  - fixed-layout EPUB with one XHTML/page and pixel-positioned overlays
  - reflowable EPUB with inserted picture pages
  - PDF export for proof and print

## Phase 6 — Print & Font Strategy / KDP Compliance
- Add dedicated KDP print preset export flow:
  - reframe/reflow into legal trim sizes
  - apply bleed/padding rules
- Implement Google Fonts manager:
  - online discovery + download to local cache as `.woff2`
  - local fallback to bundled fonts when offline
- Add warning when legacy canvas is non-KDP: 820px-based custom canvas is editorial/EPUB-friendly but not valid KDP paperback trim.

## Phase 7 — QA, Packaging, and Stability
- Add schema/version guards and migration checks.
- Add audit logs for `ai_runs`, errors, and retries.
- Add Electron packaging targets for macOS + Windows.
- Add startup recovery: restore last project, verify DB migration version, show compatibility banner for missing assets.

## Suggested Delivery Order (MVP)
1. Project foundation + secure backend services
2. Settings + OpenRouter key handling
3. Scene compositor + asset import
4. AI image generation + profile extraction
5. Background removal + true brush masking
6. Export (fixed EPUB + PDF proof)
7. Reflowable EPUB + KDP preset export