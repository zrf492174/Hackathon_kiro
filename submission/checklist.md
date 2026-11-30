# Requirement checklist

| Requirement                                                        | Status                                                              | Where                                       |
| ------------------------------------------------------------------ | ------------------------------------------------------------------- | ------------------------------------------- |
| Public GitHub repo with source, assets, run instructions           | Done                                                                | README "Run locally"                        |
| Open source licence, detectable                                    | Done in repo (MIT `LICENSE`). Confirm it shows in About after merge | `LICENSE`                                   |
| `/.kiro` at root, not gitignored, with specs, hooks, steering      | Done                                                                | `.kiro/`                                    |
| Working app URL                                                    | Check after deploy                                                  | https://zrf492174.github.io/Hackathon_kiro/ |
| Text description                                                   | Draft ready                                                         | devpost-description.md                      |
| Demo video under 3 min, public on YouTube, no copyrighted material | You must record                                                     | video-script.md                             |
| Kiro usage write-up                                                | Draft ready                                                         | kiro-usage.md                               |
| Category                                                           | Costume Contest                                                     |                                             |
| Built during Oct 30 to Dec 4 2026                                  | First commit 2026-11-09                                             | git log                                     |

## Screenshots to take (Devpost gallery, 1280x720 or larger)

1. Gate with fog and title
2. Story bar showing chapter and objective
3. Pumpkin patch with lit pumpkins
4. Foggy graveyard with lamp
5. Foggy town with density slider
6. Lab with creature sitting above 70 kV
7. Grimoire open
8. Aged gazette
9. Settings with safe mode and scare toggle
10. GitHub page showing `.kiro` folder and MIT licence

## Kiro questions the judges may ask: short answers

- IDE/CLI/Web/Crew: only Web was used.
- Custom agents: built-in planner, coder, reviewer sub-agents; no custom agent files.
- Hooks: 3 added in `.kiro/hooks`, run in Kiro IDE only.
- Specs: 3 retrospective specs in `.kiro/specs`; plan files in the Kiro Web workspace (`.agents/tasks`, not committed) drove the original work.
- Steering: 4 files in `.kiro/steering`.
- MCP: none.
- Property-based testing: fast-check, `tests/unit/properties.test.ts`.
- Powers: GitHub CLI Power.
