# BUG-001 — Login password is shown in plain text while typing

**Environment:** TechShop broken-app (commit 6cb966a) · Chrome 159.0.8154.113 · macOS 14.5 · http://localhost:3000
**Severity:** High
**Caught by:** Exploratory testing (no automated test yet)
**Reproduced:** 28 December 2026, in a clean browser session

## Steps to reproduce
1. Open http://localhost:3000
2. Type `password123` in the Password field

## Expected result
The characters are masked.

## Actual result
The password is readable on screen: `password123`.

## Severity justification
High — Anyone who can see the screen or a recording can read the password. It affects every login.

## Requirement violated
"Password field must mask input characters"

## Evidence
- Screenshot: [BUG-001.png](evidence/BUG-001.png)

## Technical notes
`index.html:34`: the field is `type="text"` instead of `type="password"`.
