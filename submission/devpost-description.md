# Devpost description

## Tagline

A haunted, five-chapter horror story in your browser, built from fog, light and sound that are all drawn and synthesized in code.

## Inspiration

Halloween sites are usually a static page with a pumpkin. We wanted a place you walk through: a gate, a pumpkin patch, a foggy graveyard, an attic, a castle with a lab, and an archive of real science and news about the things that frighten us.

## What it does

- **Five chapters with a story bar.** The Gate; the Grounds (pumpkin patch, foggy gas-lamp graveyard, foggy town); the Attic; the Castle and Frankenstein lab; the Archive.
- **Lab.** Pull the lever and raise the voltage. Above 70 kV the creature sits up and wanders the room.
- **Archive.** A grimoire of scientific papers and an aged newspaper gazette of news headlines, loaded from public datasets (OpenAlex, Crossref, Europe PMC, arXiv, GDELT, Wikinews). Only metadata, links and licence text are shown.
- **Atmosphere.** Procedural fog, lighting, film grain and synthesized Web Audio (wind, rain, drone, owl, bell, thunder). No audio or image files are needed for the core experience.
- **Safe to play.** Safe mode, reduced motion, a scare toggle that is off by default, and no flashing above 3 Hz. Keyboard and screen reader friendly.

## Why Costume Contest

The spooky design is the interface. Fog density is a slider, the lantern is the pointer, the lever is the control, and the story bar is the navigation.

## How we built it

Vite and TypeScript, inline SVG, CSS and canvas. Everything was built in Kiro Web by an orchestrator agent that delegated to planner, coder and semantic reviewer sub-agents. See kiro-usage.md.

An asset pipeline (scripts/collect) can fetch openly licensed images and sounds with a licence whitelist, dedupe, manifest and CREDITS.md, and `npm run assets:verify` checks it in CI. The shipped art is original.

## Quality checks

176 unit tests (including fast-check property tests), 26 Playwright end-to-end tests with axe accessibility checks, lint, asset verification, and CI on Node 20 and 22.

## Challenges

- Node 20 CI failed because of a jsdom/undici incompatibility. CI logs were fetched and jsdom was pinned to 26.x.
- Keeping horror from becoming harmful: no flashing, scares opt-in, motion honours OS settings.
- Keeping every asset legally clean: a licence whitelist and manifest instead of trust.

## What's next

More chapters, more archive sources, a sound-design pass with CC0 recordings.

## Built with

Kiro, TypeScript, Vite, Vitest, fast-check, Playwright, axe-core, sharp, GitHub Actions, GitHub Pages.

## Links

Live: https://zrf492174.github.io/Hackathon_kiro/
Code: https://github.com/zrf492174/Hackathon_kiro (MIT)
