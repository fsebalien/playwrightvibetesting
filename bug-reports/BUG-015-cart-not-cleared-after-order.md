# BUG-015 — Cart still contains the items after an order is placed

**Environment:** TechShop broken-app (commit 6cb966a) · Chrome 159.0.8154.113 · macOS 14.5 · http://localhost:3000
**Severity:** Medium
**Caught by:** Exploratory testing (no automated test yet)
**Reproduced:** 28 December 2026, in a clean browser session

## Steps to reproduce
1. Open http://localhost:3000
2. Log in with `demo@techshop.com` / `password123`
3. Add "USB-C Hub 7-in-1" to the cart
4. Open the checkout page from the browser console: `showPage('checkout')` (needed because BUG-011 blocks the button)
5. Click **Place Order**
6. Open the cart

## Expected result
The cart is empty.

## Actual result
The cart count is still 1 and the USB-C Hub is still listed, with a total of $39.46.

## Severity justification
Medium — Customers could order the same items twice by mistake, but can remove them by hand.

## Requirement violated
None. The requirements do not cover this.

## Evidence
- Screenshot: [BUG-015.png](evidence/BUG-015.png)

## Technical notes
`app.js:246` `buggyPlaceOrder()` does not clear the cart. The requirements do not mention this, so confirm the expected behaviour with the product owner.
