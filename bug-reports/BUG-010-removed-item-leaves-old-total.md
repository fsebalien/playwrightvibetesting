# BUG-010 — Removing the last item leaves the old total and hides the empty cart message

**Environment:** TechShop broken-app (commit 6cb966a) · Chrome 159.0.8154.113 · macOS 14.5 · http://localhost:3000
**Severity:** Medium
**Caught by:** Exploratory testing (no automated test yet)
**Reproduced:** 28 December 2026, in a clean browser session

## Steps to reproduce
1. Open http://localhost:3000
2. Log in with `demo@techshop.com` / `password123`
3. Add "USB-C Hub 7-in-1" to the cart and open the cart
4. Click **Remove**

## Expected result
"Your cart is empty" is shown, with no order total.

## Actual result
The item disappears, but the page still shows "Cart Items (1)", a total of **$39.46** and the **Proceed to Checkout** button.

## Severity justification
Medium — The page is misleading, but the item is removed and reopening the cart shows the correct empty message.

## Requirement violated
> Empty cart message: "Your cart is empty"

## Evidence
- Screenshot: [BUG-010.png](evidence/BUG-010.png)

## Technical notes
`app.js:222` `buggyRemoveFromCart()` removes the row without redrawing the cart.
