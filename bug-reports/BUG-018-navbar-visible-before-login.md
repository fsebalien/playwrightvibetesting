# BUG-018 — Navbar is shown on the login page and opens the shop without logging in

**Environment:** TechShop broken-app (commit 6cb966a) · Playwright Chromium 161.0.8219.4 and Firefox 162.0.1 · macOS 14.5 · http://localhost:3000
**Severity:** Low — nothing stops working and no private data is exposed. **Browse as Guest** on the same page also opens the catalog without a login.
**Caught by:** `tests/login.spec.ts` → "LOGIN-R05: Navbar is hidden until the user logs in"

## Steps to reproduce
1. Open http://localhost:3000 and do not log in
2. Look at the top of the page
3. Click **Products** in the navbar
4. Click **Add to Cart** on the "USB-C Hub 7-in-1" card
5. Click **Cart** in the navbar

## Expected result
The navbar is hidden until the user logs in.

The requirements have no rule for this. The expectation comes from `techshop/fixed-app`, which hides the navbar on the login page. Confirm with the product owner whether people may browse without logging in.

## Actual result
The navbar with **Products** and **Cart** is shown on the login page. **Products** opens the catalog, and the item can be added and seen in the cart, all without logging in.

## Requirement violated
Not in the requirements

## Evidence
- Trace of LOGIN-R05: [BUG-018-trace.zip](evidence/BUG-018-trace.zip). Open it with `npx playwright show-trace bug-reports/evidence/BUG-018-trace.zip`
- Screenshot of the login page: [BUG-018.png](evidence/BUG-018.png)
- Fails every time: LOGIN-R05 failed 6 out of 6 runs on 30 December 2026 (3 in Chromium, 3 in Firefox)

## Cause
`techshop/broken-app/index.html:11`: the navbar is always visible, and `app.js:49`, `showPage()`, opens any page without checking for a login. The app keeps no login state.
