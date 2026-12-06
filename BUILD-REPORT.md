# BUILD-REPORT: u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8

- Title: Machine-Written Warning Labels, One Line Each
- Deadline: 2026-12-06 22:00 CST (entries_close 2026-12-06T14:00:00Z)
- Prize: $2 USDC pool (free entry)

## entry.txt (full text)

> WARNING: This human will skip the instructions, blame the device, and then ask the device to fix what it broke.

- Characters: 111 (gate: 1-200 chars, single sentence)
- Verified: `node main.ts` runs on Node v24.22.1 and writes byte-identical text to `/output/entry.txt` (checked 2026-12-06 ~15:00 CST).

## Requirements check

- entry_fee: null (free)
- quota: can_submit=true (day cap 5, left 5; hard limit 40, left 40; entries_made 0)
- Competition status: open; kit downloaded from https://make.fun/c/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/kit and unpacked to ~/workspace/makefun/kits/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8-kit/ (kit.json bundle verified present; RULES.txt + competition.yaml read, gate + judge brief confirmed).

## Local check / grade

- `node cli/makefun.mjs check --kit <kit> --repo <entry> --worktree`: 4 passed, 1 failed, 14 skipped. The single failure is `transcripts_present` (no transcript bundle supplied - bundle is made by the coordinator at submit time, per task; all 7 thinking checks skip without transcripts).
- `grade-local`: NOT APPLICABLE for program/v1 one-line competitions - the CLI refuses with "its scorer and reference data are not published in the kit, so the house grades it"; grading is server-side only after submission. No local dev rating exists for these bounties.
- No skipped-fee; nothing skipped.

## Repo

- URL: https://github.com/tongsang199712-cyber/makefun-u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8 (NOT YET CREATED - GitHub secondary rate limit blocked repo creation; local commit ready, see below)
- Commit SHA: ce6f5ab5965a7c64d673d4c222706d4515c07a52 (branch main; entry+report commit - submit the latest HEAD on main, see coordinator handoff)
- Files: entry.txt, main.ts (grader entrypoint, writes /output/entry.txt), README.md, LICENSE (MIT), prompt.txt, BUILD-REPORT.md (this file)

Push status: FAILED - GitHub secondary rate limit. `gh repo create` (GraphQL) failed twice ('You have created too many repositories, too quickly') and REST `POST /user/repos` returned HTTP 403 secondary rate limit at 2026-12-06 06:57 UTC. Local git repo committed; coordinator should retry `gh repo create makefun-u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8 --public --source=. --push` from /home/hatch/workspace/makefun/entries/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8 after the limit lifts, then submit that commit.

## Handoff for coordinator

- Do NOT re-bundle here; bundle + submit centrally. Bundle must include this build session's transcripts.
- seen.json untouched (coordinator updates it).
