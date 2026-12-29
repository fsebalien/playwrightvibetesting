# BUG-003 — Refreshing the page logs the user out and empties the cart

**Environment:** TechShop broken-app and fixed-app (both affected) · Chrome 159.0.8154.113 and Playwright Chromium 161 · macOS 14.5 · http://localhost:3000 (broken app), http://localhost:3001 (fixed app)
**Severity:** Medium — users lose their login and cart after a routine refresh, but can log in and add the items again.
**Caught by:** `tests/login.spec.ts` → "LOGIN-P03: Login is kept after a page refresh"

## Steps to reproduce
1. Open http://localhost:3000
2. Enter `demo@techshop.com` in the Username field
3. Enter the demo password (`TEST_PASSWORD`, also shown under the login form) in the Password field
4. Click **Sign In**. The "Our Products" page opens
5. Click **Add to Cart** on "USB-C Hub 7-in-1". The cart count shows 1
6. Refresh the page

## Expected result
The user is still logged in.

## Actual result
The "Welcome back" login form is shown. After logging in again, the cart is empty (checked on the broken app only).

## Requirement violated
"Session persists for the browser session"

The lost cart may be intended: the requirements also say "Cart state in JavaScript variables — not persisted". Confirm this with the product owner.

## Evidence
- Trace, broken app: [BUG-003-trace-broken-app.zip](evidence/BUG-003-trace-broken-app.zip)
- Trace, fixed app: [BUG-003-trace-fixed-app.zip](evidence/BUG-003-trace-fixed-app.zip)
- Screenshot after the refresh, broken app: [BUG-003.png](evidence/BUG-003.png)
- Screenshot after the refresh, fixed app: [BUG-003-fixed-app.png](evidence/BUG-003-fixed-app.png)
- Fails every time: 5 out of 5 runs on each app on 29 December 2026

Open a trace with `npx playwright show-trace <path>`. The traces cover the login and refresh, not the cart.

## Cause
Neither app stores the login anywhere that survives a refresh, and both open the login page on every page load:
- `techshop/broken-app/app.js:253`: `showPage('login')` always runs, and no login state is kept.
- `techshop/fixed-app/app.js:49` and `:415`: the login is kept in the variable `isLoggedIn`, which a refresh resets to `false`.
