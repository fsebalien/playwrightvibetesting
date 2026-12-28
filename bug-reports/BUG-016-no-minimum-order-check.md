# BUG-016 — Orders under $10.00 are not rejected with the minimum order message

**Environment:** TechShop broken-app (commit 6cb966a) · Chrome 159.0.8154.113 · macOS 14.5 · http://localhost:3000
**Severity:** Medium
**Caught by:** Exploratory testing (no automated test yet)
**Reproduced:** 28 December 2026, in a clean browser session

## Steps to reproduce
1. Open http://localhost:3000
2. Log in with `demo@techshop.com` / `password123`
3. Add "USB-C Hub 7-in-1" to the cart and open the cart
4. Change the quantity to `0` and press Tab
5. Click **Products**, then reopen the cart (subtotal $0.00, total $4.99)
6. Click **Proceed to Checkout**

## Expected result
The message "Minimum order value is $10.00" is shown.

## Actual result
No message is shown.

## Severity justification
Medium — A required rule is missing. The impact is limited today because the cheapest product costs $34.47, so an order under $10 needs the invalid quantities in BUG-009.

## Requirement violated
> Orders under $10.00 rejected with message: "Minimum order value is $10.00"

## Evidence
- Screenshot: [BUG-016.png](evidence/BUG-016.png)

## Technical notes
There is no minimum order check anywhere in `app.js`. BUG-011 also blocks the button, so retest this once BUG-009 and BUG-011 are fixed.
