# BUG-008 — Cart line price and totals do not update when the quantity changes

**Environment:** TechShop broken-app (commit 6cb966a) · Chrome 159.0.8154.113, also Playwright Chromium 161.0.8219.4 and Firefox 162.0.1 · macOS 14.5 · http://localhost:3000
**Severity:** High — customers see the wrong amount to pay, but leaving and reopening the cart corrects it.
**Caught by:** `tests/cart.spec.ts` → "CART-P06 / CART-R03: Line total, subtotal and order total update when the quantity changes"

## Steps to reproduce
1. Open http://localhost:3000
2. Enter `demo@techshop.com` in the Username field
3. Enter the demo password shown on the login page (`TEST_PASSWORD`) in the Password field
4. Click **Sign In**
5. Click **Add to Cart** on the "Wireless Headphones" card
6. Click **Cart** in the navbar. The line total is $88.19 and the total is $93.18
7. Change the quantity to `3` and press Tab

## Expected result
The line total, subtotal and order total update straight away. At the unit price shown ($88.19), the line total and subtotal are **$264.57** and the total is **$269.56**.

The unit price itself is wrong because of [BUG-004](BUG-004-discount-divides-by-1000.md). At the correct price of $71.99, which the test uses, the line total and subtotal are $215.97.

## Actual result
The line total and subtotal stay at **$88.19** and the total stays at **$93.18**. Only the cart count changes, to 3.

## Requirement violated
"Cart shows: name, unit price, quantity, line total, order total". The totals are shown, but they are out of date.

## Evidence
- Trace of CART-P06: [BUG-008-trace.zip](evidence/BUG-008-trace.zip). Open it with `npx playwright show-trace bug-reports/evidence/BUG-008-trace.zip`
- Screenshot: [BUG-008.png](evidence/BUG-008.png)
- Fails every time: CART-P06 failed 6 out of 6 runs on 30 December 2026 (3 in Chromium, 3 in Firefox)
- The total was still wrong 20 seconds after the change, so it is not a delay

CART-P06 passes only when BUG-004 is fixed too.

## Cause
`techshop/broken-app/app.js:230`, `updateCartItemQty()`: the code saves the quantity and updates the cart count, but does not redraw the cart.
