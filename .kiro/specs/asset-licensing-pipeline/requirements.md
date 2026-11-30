# Requirements: Asset licensing pipeline

> Retrospective spec. Written during the Kiroween submission step.

1. THE SYSTEM SHALL accept only whitelisted licences (CC0, PDM, CC-BY 3.0 and 4.0, Pixabay, Unsplash).
2. WHEN a licence string contains NC, ND or SA THE SYSTEM SHALL reject it.
3. WHEN two candidates are the same work THE SYSTEM SHALL keep the highest resolution one.
4. THE SYSTEM SHALL record every asset in public/assets/manifest.json and CREDITS.md, and npm run assets:verify SHALL fail on violations.
