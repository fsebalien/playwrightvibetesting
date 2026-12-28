# BUG-008 — Cart line price and totals do not update when the quantity changes

**Environment:** TechShop broken-app (commit 6cb966a) · Chrome 159.0.8154.113 · macOS 14.5 · http://localhost:3000
**Severity:** High
**Caught by:** Exploratory testing (no automated test yet)
**Reproduced:** 28 December 2026, in a clean browser session

## Steps to reproduce
1. Open http://localhost:3000
2. Log in with `demo@techshop.com` / `password123`
3. Add "Wireless Headphones" to the cart and open the cart
4. Change the quantity from 1 to 3 and press Tab

## Expected result
The line total, subtotal and order total update straight away. At the current unit price of $88.19: line and subtotal **$264.57**, total **$269.56** with shipping.

## Actual result
The line total and subtotal stay at **$88.19** and the total at **$93.18**. Only the cart count changes, to 3.

## Severity justification
High — Customers see the wrong amount before checkout. Leaving and reopening the cart corrects it.

## Requirement violated
"Cart shows: name, unit price, quantity, line total, order total"

## Evidence
- Screenshot: [BUG-008.png](evidence/BUG-008.png)

## Technical notes
`app.js:230` `updateCartItemQty()` updates the quantity and cart count but does not redraw the cart. Unit prices are also affected by BUG-004.
