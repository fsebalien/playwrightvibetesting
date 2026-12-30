# BUG-002 — Login accepts wrong credentials and empty fields

**Environment:** TechShop broken-app (commit 6cb966a) · Chrome 159.0.8154.113, also Playwright Chromium 161 and Firefox 162 · macOS 14.5 · http://localhost:3000
**Severity:** High — login gives no protection at all, but the shop is also open to guests and has no account data to expose.
**Caught by:** `tests/login.spec.ts` → "LOGIN-N04: Login rejects a wrong password", plus 14 more tests listed below

## Steps to reproduce
1. Open http://localhost:3000
2. Enter `demo@techshop.com` in the Username field
3. Enter `wrongpassword` in the Password field
4. Click **Sign In** and note which page opens
5. Refresh the page to return to the login form
6. Leave both fields empty
7. Click **Sign In**

## Expected result
After steps 4 and 7, an error message is shown and the login page stays open.

## Actual result
After steps 4 and 7, the "Our Products" page opens. No error message is shown.

## Requirement violated
- "Failed login shows error message, stays on login page"
- "Empty fields must be rejected with an error message"
- "Email must be valid format (contains @ and domain)"

## Evidence
- Trace of LOGIN-N04: [BUG-002-trace.zip](evidence/BUG-002-trace.zip). Open it with `npx playwright show-trace bug-reports/evidence/BUG-002-trace.zip`
- Screenshot of the page after a wrong login: [BUG-002.png](evidence/BUG-002.png)
- Fails every time: 12 of the tests failed 3 out of 3 runs on 28 December 2026. LOGIN-N08, E09 and P04, added later, failed 6 out of 6 runs on 30 December 2026 (3 in Chromium, 3 in Firefox)

| What the login accepts | Tests |
|---|---|
| One or both fields empty | LOGIN-N01, N02, N03 |
| Wrong password | LOGIN-N04, N08, E01, E02, E05, E09 |
| Unknown or badly formatted email | LOGIN-N05, N06, N07, E04 |
| Only spaces in both fields | LOGIN-E03 |
| Wrong password, before logging in correctly | LOGIN-P04 |

## Cause
`techshop/broken-app/app.js:78`, `buggyLogin()`: when the login is wrong, the code calls `showPage('products')`, the same as for a correct login. There is no code to show an error.
