# BUG-017 — "Browse as Guest" text is too pale to read comfortably

**Environment:** TechShop broken-app (commit 6cb966a) · Chrome 159.0.8154.113 · macOS 14.5 · http://localhost:3000
**Severity:** Low
**Caught by:** Exploratory testing (no automated test yet)
**Reproduced:** 28 December 2026, in a clean browser session

## Steps to reproduce
1. Open http://localhost:3000
2. Look at the **Browse as Guest** button

## Expected result
The text is easy to read, with a contrast ratio of at least 4.5:1 (WCAG AA).

## Actual result
Pale grey text (`#d1d5db`) on white, a contrast ratio of about 1.5:1. The button looks disabled.

## Severity justification
Low — The button works, but it is hard to read and easy to mistake for a disabled one.

## Requirement violated
None. The requirements do not cover this.

## Evidence
- Screenshot: [BUG-017.png](evidence/BUG-017.png)

## Technical notes
`style.css:138`.
