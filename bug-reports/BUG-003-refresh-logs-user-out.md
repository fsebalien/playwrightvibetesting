# BUG-003 — Refreshing the page logs the user out and empties the cart

**Environment:** TechShop broken-app (commit 6cb966a) · Chrome 159.0.8154.113 · macOS 14.5 · http://localhost:3000
**Severity:** Medium
**Caught by:** Exploratory testing (no automated test yet)
**Reproduced:** 28 December 2026, in a clean browser session

## Steps to reproduce
1. Open http://localhost:3000
2. Log in with `demo@techshop.com` / `password123`
3. Add "USB-C Hub 7-in-1" to the cart (cart count shows 1)
4. Refresh the page

## Expected result
The user is still logged in.

## Actual result
The login page is shown and the cart count is back to 0.

## Severity justification
Medium — Users lose their login and cart after a routine refresh, but can log in and add the items again.

## Requirement violated
"Session persists for the browser session"

## Evidence
- Screenshot: [BUG-003.png](evidence/BUG-003.png)

## Technical notes
`app.js` stores no login state and always ends by calling `showPage('login')`. The cart is also lost. The spec says cart state is "not persisted", so confirm whether that part is intended.
