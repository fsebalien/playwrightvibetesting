# BUG-009 — Cart accepts zero, negative and blank quantities, giving a negative or "NaN" total

**Environment:** TechShop broken-app (commit 6cb966a) · Chrome 159.0.8154.113 · macOS 14.5 · http://localhost:3000
**Severity:** High
**Caught by:** Exploratory testing (no automated test yet)
**Reproduced:** 28 December 2026, in a clean browser session

## Steps to reproduce
1. Open http://localhost:3000
2. Log in with `demo@techshop.com` / `password123`
3. Set the "USB-C Hub 7-in-1" quantity to `-2` and click **Add to Cart**
4. Open the cart
5. Change the quantity to `0`, then clear it, pressing Tab each time
6. Click **Products**, then reopen the cart

## Expected result
Quantities below 1 and blank values are rejected or reset to 1, on both the catalog and the cart.

## Actual result
- `-2`: line total **$-68.94**, order total **$-63.95**, cart count -2
- `0`: accepted, cart count 0 with the item still listed
- Blank: cart count **NaN**, and every total is **$NaN** after reopening the cart

## Severity justification
High — It produces negative and unusable order totals. It needs unusual input, and correcting the quantity fixes it.

## Requirement violated
"Increment/decrement quantity controls — minimum 1"

## Evidence
- Screenshot: [BUG-009.png](evidence/BUG-009.png)

## Technical notes
`app.js:131` `buggyAddToCart()` and `app.js:230` `updateCartItemQty()` use `parseInt` with no minimum or blank check.
