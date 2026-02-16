# PLANS

## Step 0 - Bootstrap monorepo skeleton
- [x] Create base folder structure (`docs/`, `prompts/`, `configs/`, `apps/`, `packages/`, `tooling/`).
- [x] Add root reproducibility files (`README.md`, `package.json`, `.gitignore`, `.editorconfig`, `tsconfig.base.json`).
- [x] Add initial docs templates (`DECISIONS`, `ARCHITECTURE`, `CONTRIBUTING`, `CHANGELOG`).
- [x] Add prompts set (`00`..`10`) with initial scope and expected outputs.
- [x] Keep implementation out: no UI components yet.

## Next steps (not executed in this step)
- [ ] Initialize workspace tooling (pnpm workspace, optionally turbo) and validate scripts.
- [ ] Create first app and shared package shells.
- [ ] Add quality gates (lint, format, typecheck) with CI pipeline.
