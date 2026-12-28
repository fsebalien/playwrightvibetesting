# BUG-013 — Checkout order summary says "Nothing to show here." when the cart has items

**Environment:** TechShop broken-app (commit 6cb966a) · Chrome 159.0.8154.113 · macOS 14.5 · http://localhost:3000
**Severity:** Medium
**Caught by:** Exploratory testing (no automated test yet)
**Reproduced:** 28 December 2026, in a clean browser session

## Steps to reproduce
1. Open http://localhost:3000
2. Log in with `demo@techshop.com` / `password123`
3. Add "USB-C Hub 7-in-1" to the cart
4. Open the checkout page from the browser console: `showPage('checkout')` (needed because BUG-011 blocks the button)
5. Look at the Order Summary panel

## Expected result
The panel lists the items in the cart and the total.

## Actual result
The panel says "Nothing to show here."

## Severity justification
Medium — Customers cannot check what they are paying for, though the cart page still shows it.

## Requirement violated
None. The requirements do not cover this.

## Evidence
- Screenshot: [BUG-013.png](evidence/BUG-013.png)

## Technical notes
`app.js:243` `renderCheckoutSummary()` is empty. The requirements do not describe this panel, so the expected result comes from its "Order Summary" heading.
