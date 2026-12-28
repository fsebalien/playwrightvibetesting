# BUG-014 — Order confirmation shows no order reference, items or total

**Environment:** TechShop broken-app (commit 6cb966a) · Chrome 159.0.8154.113 · macOS 14.5 · http://localhost:3000
**Severity:** High
**Caught by:** Exploratory testing (no automated test yet)
**Reproduced:** 28 December 2026, in a clean browser session

## Steps to reproduce
1. Open http://localhost:3000
2. Log in with `demo@techshop.com` / `password123`
3. Add "USB-C Hub 7-in-1" to the cart
4. Open the checkout page from the browser console: `showPage('checkout')` (needed because BUG-011 blocks the button)
5. Click **Place Order**

## Expected result
The confirmation page shows an order reference, the items and the total.

## Actual result
The page only says "Order Placed! Your order has been placed successfully."

## Severity justification
High — Customers have no record of what they bought and nothing to quote to support. There is no other place to find it.

## Requirement violated
"Success: confirmation page with order reference, items, total"

## Evidence
- Screenshot: [BUG-014.png](evidence/BUG-014.png)

## Technical notes
The confirmation section in `index.html:137` is fixed text. The empty form is accepted because of BUG-012; valid details give the same page.
