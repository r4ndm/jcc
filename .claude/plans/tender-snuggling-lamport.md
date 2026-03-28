# Plan: Add jcc-server folder and update CLAUDE.md

## Context
The project currently has only the Angular front-end (`jcc-app/`). A backend server (`jcc-server/`) will be added to provide APIs for the application. This plan covers scaffolding the empty folder and documenting the new structure — no server code is implemented yet.

## Changes

### 1. Create `jcc-server/` folder
- Path: `D:\dev\prod\dev\claude-test\jcc-server\`
- Create a `.gitkeep` file inside so the empty folder can be tracked (empty folders are ignored by git)

### 2. Update `CLAUDE.md`
File: `D:\dev\prod\dev\claude-test\CLAUDE.md`

**Project Structure section** — add `jcc-server/` alongside `jcc-app/`:
```
./
├── artifacts/
│   ├── jcc-wireframe-4.html
│   └── files/
│       ├── catalog.json
│       └── *.svg
├── jcc-app/                     ← Angular front-end
│   └── src/
│       └── ...
└── jcc-server/                  ← API server (to be implemented)
```

**Commands section** — note that `jcc-server/` is a separate workspace, commands TBD.

## Files to modify
- `CLAUDE.md` — Project Structure section, Commands section
- New file: `jcc-server/.gitkeep`

## Verification
- `jcc-server/` folder exists at the project root
- CLAUDE.md project structure tree shows both `jcc-app/` and `jcc-server/`
- `pnpm start` from `jcc-app/` still works (no regressions)
