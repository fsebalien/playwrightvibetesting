# BUG-002 — Login accepts wrong credentials and empty fields

**Environment:** TechShop broken-app (commit 6cb966a) · Chrome 159.0.8154.113 · macOS 14.5 · http://localhost:3000
**Severity:** High
**Caught by:** Exploratory testing (no automated test yet)
**Reproduced:** 28 December 2026, in a clean browser session

## Steps to reproduce
1. Open http://localhost:3000
2. Enter `wrong@example.com` / `wrongpass`
3. Click **Sign In**
4. Refresh the page, leave both fields empty and click **Sign In**

## Expected result
Both attempts show an error message and stay on the login page.

## Actual result
Both attempts open the "Our Products" page with no error.

## Severity justification
High — Login gives no protection at all. Rated High rather than Critical because the catalog is also open to guests and this version has no account data to expose.

## Requirement violated
"Failed login shows error message, stays on login page" and "Empty fields must be rejected with an error message"

## Evidence
- Screenshot: [BUG-002.png](evidence/BUG-002.png)

## Technical notes
`app.js:78` `buggyLogin()`: the failed-login branch also calls `showPage('products')`.
