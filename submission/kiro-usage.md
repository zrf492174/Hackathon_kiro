# How Kiro was used

Only things that actually happened are listed as done. Anything added later is labelled.

## Surface

**Kiro Web** was the only Kiro surface used. Kiro IDE, Kiro CLI and Kiro Crew were not used. The Kiro Crew App prize does not apply.

## Multi-agent workflow (custom roles)

An orchestrator agent delegated work to three sub-agents:

- **Planner**: explores the repo, writes plans to `.agents/tasks/<task>/` in the Kiro Web workspace (not committed to this repo) (task.json, context.json, features/FEAT-xxx.json) and drives each feature.
- **Coder**: implements one feature at a time and records findings in the feature file.
- **Semantic reviewer**: narrative code review of the diff that ends with APPROVED or NEEDS_CHANGES. Reviews were saved there (for example task-v1-mvp, task-v3-grimoire, task-v5-story). NEEDS_CHANGES sent the coder back to fix issues.

These are built-in sub-agents of the Kiro Web session, not custom agent definitions written by us.

## Plan files versus spec-driven development

Each version (v1 MVP, v2 extended and deploy, v3 grimoire, v4 polish, v5 story) was planned as a task with features, steps, acceptance criteria and verification commands. This is spec-like, and compared with vibe coding it gave: explicit acceptance criteria, a verification command per feature, and a review gate. The plan files are not Kiro IDE spec files (requirements.md, design.md, tasks.md).
**Added during the submission step:** `.kiro/specs/` holds three specs (story chapters, asset licensing pipeline, accessibility and safe mode) in requirements/design/tasks form. They were **written retrospectively** to document existing behaviour.

## Steering

`.kiro/steering/` has product.md, tech.md, structure.md and assets-policy.md. The assets policy carried the most weight: only CC0, public domain and CC-BY style licences, no NC/ND/SA, every asset in the manifest and CREDITS.md. It shaped the licence whitelist in `scripts/collect/license.ts` and the "everything is original SVG/CSS/canvas" decision.

## Hooks

**Added during the submission step:** `.kiro/hooks/` has three hooks (lint on save, unit tests on save, verify assets) that map to real npm scripts. Hooks only run automatically in Kiro IDE. They were not active while the project was built in Kiro Web.

## Property-based testing

**Added during the submission step:** `tests/unit/properties.test.ts` uses fast-check for the licence whitelist (output is null or whitelisted, NC/ND/SA always rejected), dedupe (partition, one item per hash, idempotent, hamming symmetry) and the lab creature (rises only above 70 kV with lever on, never walks without motion).

## MCP

No MCP servers were used.

## Kiro Powers

The **GitHub CLI Power** was used for clone, push, pull requests #1 to #8 and merges.

## Other

- The orchestrator fetched CI logs to diagnose the Node 20 failure; a sub-agent pinned jsdom 26.
- CI (.github/workflows/ci.yml), deploy, and collector workflows were written by the coder.

## What changed in our approach

Writing acceptance criteria and a verification command before coding made each feature easy to check, and the review step caught focus-management and accessibility problems in the story bar before merge.
