# BUG-001 — Login password is shown in plain text while typing

**Environment:** TechShop broken-app (commit 6cb966a) · Chrome 159.0.8154.113, also Playwright Chromium 161.0.8219.4 and Firefox 162.0.1 · macOS 14.5 · http://localhost:3000
**Severity:** High — anyone who can see the screen or a recording can read the password, and it affects every login.
**Caught by:** `tests/login.spec.ts` → "LOGIN-P02 / LOGIN-R02: Password field masks the characters typed"

## Steps to reproduce
1. Open http://localhost:3000
2. Type the demo password shown on the login page (`TEST_PASSWORD`) in the Password field

## Expected result
The characters are masked.

## Actual result
The password is readable on screen.

## Requirement violated
"Password field must mask input characters"

## Evidence
- Trace of LOGIN-P02: [BUG-001-trace.zip](evidence/BUG-001-trace.zip). Open it with `npx playwright show-trace bug-reports/evidence/BUG-001-trace.zip`
- Screenshot: [BUG-001.png](evidence/BUG-001.png)
- Fails every time: LOGIN-P02 failed 6 out of 6 runs on 30 December 2026 (3 in Chromium, 3 in Firefox)

## Cause
`techshop/broken-app/index.html:34`: the field is `type="text"` instead of `type="password"`.
