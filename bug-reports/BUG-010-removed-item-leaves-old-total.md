# BUG-010 — Removing an item leaves the old total, and removing the last one hides the empty cart message

**Environment:** TechShop broken-app (commit 6cb966a) · Chrome 159.0.8154.113, also Playwright Chromium 161.0.8219.4 and Firefox 162.0.1 · macOS 14.5 · http://localhost:3000
**Severity:** Medium — the page is misleading, but the item is removed and reopening the cart shows the right contents.
**Caught by:** `tests/cart.spec.ts` → "CART-P11: Removing the last item shows the empty cart message", plus 2 more tests listed below

## Steps to reproduce
1. Open http://localhost:3000
2. Enter `demo@techshop.com` in the Username field
3. Enter the demo password shown on the login page (`TEST_PASSWORD`) in the Password field
4. Click **Sign In**
5. Click **Add to Cart** on the "Wireless Headphones" card
6. Click **Add to Cart** on the "USB-C Hub 7-in-1" card
7. Click **Cart** in the navbar. The heading is "Cart Items (2)" and the subtotal is $122.66
8. Click **Remove** on "Wireless Headphones" and note the heading and subtotal
9. Click **Remove** on "USB-C Hub 7-in-1" and note the page

## Expected result
- **After step 8:** the heading is "Cart Items (1)" and the subtotal is the price of the hub alone.
- **After step 9:** "Your cart is empty" is shown, with no total and no **Proceed to Checkout** button.

## Actual result
- **After step 8:** the headphones are gone, but the heading is still "Cart Items (2)" and the subtotal is still **$122.66**.
- **After step 9:** no items are listed, but the page still shows "Cart Items (2)", a total of **$127.65** and the **Proceed to Checkout** button. There is no empty cart message.

## Requirement violated
- "Empty cart message: "Your cart is empty""
- "Cart shows: name, unit price, quantity, line total, order total"

## Evidence
- Trace of CART-P11: [BUG-010-trace.zip](evidence/BUG-010-trace.zip). Open it with `npx playwright show-trace bug-reports/evidence/BUG-010-trace.zip`
- Screenshot after removing the only item in the cart: [BUG-010.png](evidence/BUG-010.png)
- Fails every time: each of the 3 tests failed 6 out of 6 runs on 30 December 2026 (3 in Chromium, 3 in Firefox)

| What goes wrong | Tests |
|---|---|
| No empty cart message, old total still shown | CART-P11 |
| Checkout button still shown | CART-N06 |
| Old item count and subtotal still shown | CART-P10 (also needs [BUG-004](BUG-004-discount-divides-by-1000.md) fixed) |

## Cause
`techshop/broken-app/app.js:222`, `buggyRemoveFromCart()`: the code removes the row from the page but does not redraw the cart.
