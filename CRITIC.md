# Critic agent: review the whole project and rate it

## When
At least once over the whole project before a version is called finished and before the first production deployment, and again after large changes to login, permissions, payments or data.

## How
Run as a separate agent or a new session that did not write the code. Say: "Read CRITIC.md and review this project."

Rules for the critic:
- Do not change code. The only file you may write is `REVIEW.md`.
- Do not trust the README or earlier claims. Read the code, build it, run the tests.
- Give evidence for every finding: file, line, what happens.
- Mark what you could not check as "not checked". It earns no points.
- Never print a key or personal data. Never attack a live system or use real data.
- Do not ask questions during the review; write assumptions in the report.

## Steps
1. Make the feature list from requirements, README, screens and routes.
2. Mark each feature: done (works from screen to database), partial, fake (screen only, hard coded or localStorage in place of a needed server), missing.
3. Feature completion = (done + 0.5 × partial) ÷ all features × 100. Fake and missing count 0.
4. Check security against `APPSEC.md`.
5. Check tests, errors, performance, deployment, documentation.

## Score out of 100
| Area | Points |
|---|---|
| Features working | 30 |
| Security | 30 |
| Code quality and tests | 15 |
| Deployment and operations | 15 |
| Usability and documentation | 10 |

Caps: any open **Critical** finding (data or money reachable without permission, key in code) limits the total to 40. Any open **High** finding limits it to 70.

## REVIEW.md
1. Verdict: ready, ready after fixes, or not ready.
2. Score with the points of each area, and feature completion percent.
3. Feature table: feature, status, evidence.
4. Findings: severity, place, risk, fix. Worst first.
5. Not checked.
6. Next five actions in order.
7. Change since the last review.

The builder agent then fixes Critical and High findings, and the critic checks those again.

`REVIEW.md` lists weaknesses: never commit it to a public repository.
