# BUG-011 — "Proceed to Checkout" does nothing, so no order can be placed

**Environment:** TechShop broken-app (commit 6cb966a) · Chrome 159.0.8154.113, also Playwright Chromium 161.0.8219.4 and Firefox 162.0.1 · macOS 14.5 · http://localhost:3000
**Severity:** Critical — the main purpose of the shop is impossible, and users have no workaround.
**Caught by:** `tests/checkout.spec.ts` → "CHECKOUT-P01 / CHECKOUT-R03: Proceed to Checkout opens the checkout form". It also blocks the other 38 tests in that file.

## Steps to reproduce
1. Open http://localhost:3000
2. Enter `demo@techshop.com` in the Username field
3. Enter the demo password shown on the login page (`TEST_PASSWORD`) in the Password field
4. Click **Sign In**
5. Click **Add to Cart** on the "USB-C Hub 7-in-1" card
6. Click **Cart** in the navbar
7. Click **Proceed to Checkout**

## Expected result
The checkout form opens.

## Actual result
Nothing happens. The cart stays open, with no message and no JavaScript error.

## Requirement violated
"Accessible via "Proceed to Checkout" button in cart"

## Evidence
- Trace of CHECKOUT-P01: [BUG-011-trace.zip](evidence/BUG-011-trace.zip). Open it with `npx playwright show-trace bug-reports/evidence/BUG-011-trace.zip`
- Screenshot: [BUG-011.png](evidence/BUG-011.png)
- Fails every time: CHECKOUT-P01 failed 6 out of 6 runs on 30 December 2026 (3 in Chromium, 3 in Firefox)
- Clicking again, pressing Enter on the button and waiting 15 seconds made no difference

## Fixing this exposes other bugs
Fix this together with [BUG-012](BUG-012-checkout-accepts-invalid-data.md). With only the button repaired in a test copy, the checkout accepted an empty form, and 35 of the 39 checkout tests still failed because of BUG-012 to BUG-015.

## Cause
`techshop/broken-app/app.js:236`, `proceedToCheckoutBuggy()`: the function only returns `false`.
