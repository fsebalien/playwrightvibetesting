# BUG-009 — Cart accepts zero, negative and blank quantities, giving a reduced or "NaN" total

**Environment:** TechShop broken-app (commit 6cb966a) · Chrome 159.0.8154.113, also Playwright Chromium 161.0.8219.4 and Firefox 162.0.1 · macOS 14.5 · http://localhost:3000
**Severity:** Critical — a negative quantity of one product lowers the price of the others, so customers would be charged the wrong amount.
**Caught by:** `tests/cart.spec.ts` → "CART-N04: Negative quantity of one product does not make another product cheaper", plus 5 more tests listed below

## Steps to reproduce
1. Open http://localhost:3000
2. Enter `demo@techshop.com` in the Username field
3. Enter the demo password shown on the login page (`TEST_PASSWORD`) in the Password field
4. Click **Sign In**
5. Click **Add to Cart** on the "Wireless Headphones" card
6. Set the quantity on the "USB-C Hub 7-in-1" card to `-1`
7. Click **Add to Cart** on that card
8. Click **Cart** in the navbar and note the subtotal
9. Change the hub quantity to `0` and press Tab
10. Click **Products**, then **Cart**, and note the hub quantity
11. Clear the hub quantity and press Tab
12. Click **Products**, then **Cart**, and note the totals

## Expected result
Quantities below 1 and blank quantities are rejected or reset to 1. The subtotal is never lower than the price of the headphones.

## Actual result
| Hub quantity | Result |
|---|---|
| `-1` | Hub line total **$-34.47**. The subtotal drops to **$53.72**, although the headphones alone cost $88.19 |
| `0` | Accepted. The hub stays in the cart with quantity 0 |
| Blank | Subtotal, total and cart count all show **NaN** |

## Requirement violated
"Increment/decrement quantity controls — minimum 1"

## Evidence
- Trace of CART-N04: [BUG-009-trace.zip](evidence/BUG-009-trace.zip). Open it with `npx playwright show-trace bug-reports/evidence/BUG-009-trace.zip`
- Screenshot after step 8: [BUG-009-negative-quantity.png](evidence/BUG-009-negative-quantity.png)
- Screenshot from the first report: [BUG-009.png](evidence/BUG-009.png)
- Fails every time: each of the 6 tests failed 6 out of 6 runs on 30 December 2026 (3 in Chromium, 3 in Firefox)

| Invalid quantity | Tests |
|---|---|
| Negative | CART-N04, CART-N01 / R02 |
| Zero | CART-E01, E02 |
| Blank or letters | CART-N02, N05 |

## Cause
`techshop/broken-app/app.js:131`, `buggyAddToCart()`, and `app.js:230`, `updateCartItemQty()`: both use `parseInt` with no check for a minimum or a blank value.
