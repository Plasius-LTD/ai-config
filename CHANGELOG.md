# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.2.0] - 2027-01-02

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - Make the existing package dry-run verifier use a fixed working directory-relative cache argument instead of interpolating checkout paths into shell input. Preserve archive and code checks, including paths containing spaces and quotes (#65).

- **Security**
  - (placeholder)

## [0.1.18] - 2026-12-27

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - `defineAiProviderConfig` snapshots optional binding and default maps. Create a new definition to change a binding. Environment values still resolve on each call.

- **Security**
  - (placeholder)

## [0.1.17] - 2026-12-13

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-12-13).

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.16] - 2026-12-06

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-12-06).

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-11-29).

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.15] - 2026-11-22

- Refresh supported npm dependency and security tooling baselines; preserve runtime API contracts (weekly maintenance, 2026-11-22).

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.14] - 2026-10-25

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-10-25).

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.13] - 2026-10-18

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-10-18).

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.12] - 2026-10-11

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-10-11).

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.11] - 2026-10-04

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-10-04).

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.10] - 2026-09-28

- Keep remote npm cache export on disposable GitHub-hosted jobs only, preventing persistent runner cleanup from delaying validated releases.

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-09-28).

- **Added**
  - (placeholder)

- **Changed**
  - Restored exact-main npm publication on a GitHub-hosted runner through
    short-lived OIDC, with an enforced Node/npm runtime and no long-lived
    write-token fallback.
  - Routed pull-request validation to isolated GitHub-hosted capacity while
    retaining exact-main push validation on fixed self-hosted Linux runners.
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.9] - 2026-08-30

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.8] - 2026-07-12

- **Added**
  - (placeholder)

- **Changed**
  - Refreshed development dependency baselines to `@types/node@26.1.1`, `@typescript-eslint/*@8.63.0`, `eslint@10.7.0`, and `vitest@4.1.10`.

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.7] - 2026-06-28

- **Added**
  - (placeholder)

- **Changed**
  - Refreshed development dependency baselines to `@types/node@26.0.1`, `@typescript-eslint/*@8.62.0`, `eslint@10.6.0`, and `globals@17.7.0`.

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.6] - 2026-06-22

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.5] - 2026-06-22

- **Added**
  - (placeholder)

- **Changed**
  - Refreshed direct development dependency baselines to the latest stable published `eslint`, `vitest`, `@typescript-eslint/*`, and `@types/node` releases.

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.3] - 2026-05-13

- **Added**
  - (placeholder)

- **Changed**
  - Refreshed dependencies to the latest stable published versions.
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.2] - 2026-05-13

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.1] - 2026-05-13

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.0] - 2026-05-06

- Added initial public package scaffold with governance, legal, docs, build, test, and pack-check baselines.
- Added provider environment configuration contracts with redacted secret resolution, diagnostics, data policy metadata, and audited break-glass overrides.


[0.1.0]: https://github.com/Plasius-LTD/ai-config/releases/tag/v0.1.0
[0.1.1]: https://github.com/Plasius-LTD/ai-config/releases/tag/v0.1.1
[0.1.2]: https://github.com/Plasius-LTD/ai-config/releases/tag/v0.1.2
[0.1.3]: https://github.com/Plasius-LTD/ai-config/releases/tag/v0.1.3
[0.1.5]: https://github.com/Plasius-LTD/ai-config/releases/tag/v0.1.5
[0.1.6]: https://github.com/Plasius-LTD/ai-config/releases/tag/v0.1.6
[0.1.7]: https://github.com/Plasius-LTD/ai-config/releases/tag/v0.1.7
[0.1.8]: https://github.com/Plasius-LTD/ai-config/releases/tag/v0.1.8
[0.1.9]: https://github.com/Plasius-LTD/ai-config/releases/tag/v0.1.9
[0.1.10]: https://github.com/Plasius-LTD/ai-config/releases/tag/v0.1.10
[0.1.11]: https://github.com/Plasius-LTD/ai-config/releases/tag/v0.1.11
[0.1.12]: https://github.com/Plasius-LTD/ai-config/releases/tag/v0.1.12
[0.1.13]: https://github.com/Plasius-LTD/ai-config/releases/tag/v0.1.13
[0.1.14]: https://github.com/Plasius-LTD/ai-config/releases/tag/v0.1.14
[0.1.15]: https://github.com/Plasius-LTD/ai-config/releases/tag/v0.1.15
[0.1.16]: https://github.com/Plasius-LTD/ai-config/releases/tag/v0.1.16
[0.1.17]: https://github.com/Plasius-LTD/ai-config/releases/tag/v0.1.17
[0.1.18]: https://github.com/Plasius-LTD/ai-config/releases/tag/v0.1.18
[0.2.0]: https://github.com/Plasius-LTD/ai-config/releases/tag/v0.2.0
