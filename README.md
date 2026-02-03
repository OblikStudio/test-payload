# Payload CMS Bug Reproduction: Missing Conflict Detection

This repository reproduces a bug where concurrent edits silently overwrite data
in Payload CMS.

## Quick Start

```bash
pnpm install
pnpm docker:prod
```

Open http://localhost:3000/admin

## Reproduce the Bug

> On first run, create a user when prompted.

1. Create a test page with Field A and Field B
2. Open the page in two browser tabs
3. **Tab 1**: Edit Field A → Publish
4. **Tab 2** (don't refresh): Edit Field B → Publish
5. **Result**: Field A is reverted — Tab 1's change is lost (but preserved in
   Versions)

## The Problem

When saving, the entire document state from the browser is written to the
database without checking if it changed since it was loaded. This causes silent
data loss in multi-user environments.
