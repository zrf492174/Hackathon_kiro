# Design: Asset licensing pipeline

- scripts/collect/license.ts (normalizeLicense, isAllowedLicense), dedupe.ts (sha256, hamming, dedupe), manifest.ts, credits.ts, sources/*.ts adapters, scripts/verify-assets.ts.
- Offline and dry-run modes for CI. Policy text: .kiro/steering/assets-policy.md.
