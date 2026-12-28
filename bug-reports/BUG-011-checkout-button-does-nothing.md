# BUG-011 — "Proceed to Checkout" does nothing, so no order can be placed

**Environment:** TechShop broken-app (commit 6cb966a) · Chrome 159.0.8154.113 · macOS 14.5 · http://localhost:3000
**Severity:** Critical
**Caught by:** Exploratory testing (no automated test yet)
**Reproduced:** 28 December 2026, in a clean browser session

## Steps to reproduce
1. Open http://localhost:3000
2. Log in with `demo@techshop.com` / `password123`
3. Add "USB-C Hub 7-in-1" to the cart and open the cart
4. Click **Proceed to Checkout**

## Expected result
The checkout form opens.

## Actual result
Nothing happens. The cart stays open, with no message and no JavaScript error.

## Severity justification
Critical — The main purpose of the shop is impossible, and users have no workaround.

## Requirement violated
> Accessible via "Proceed to Checkout" button in cart

## Evidence
- Screenshot: [BUG-011.png](evidence/BUG-011.png)

## Technical notes
`app.js:236` `proceedToCheckoutBuggy()` only returns `false`.
