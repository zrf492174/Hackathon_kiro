# Design: Story chapters

- State: src/story/state.ts. Chapter data: src/story/chapters.ts. Events: src/story/events.ts. DOM: src/story/ui.ts.
- Lab creature logic is pure functions in src/interactions/labMonster.ts (monsterShouldRise, nextPhase, pickTarget, stepToward).
- Narration goes through a polite aria-live region.
