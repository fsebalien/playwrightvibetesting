# BUG-discount — Cart shows $88.19 instead of $71.99 for headphones advertised as 20% off

**Environment:** TechShop broken-app (commit 6cb966a) · Playwright Chromium 161.0.8219.4 and Firefox 162.0.1 · macOS 14.5 · http://localhost:3000
**Severity:** Critical — customers would be charged the wrong amount: $16.20 too much on one pair of headphones, and every product in the shop is affected.
**Caught by:** `tests/cart.spec.ts` → "CART-R01: Cart applies the full discount percentage", plus the tests listed under Evidence
**Same bug as:** [BUG-004](BUG-004-discount-divides-by-1000.md), which was found in the catalog. This report adds the cart test and its trace.

## Steps to reproduce
1. Open http://localhost:3000
2. Enter `demo@techshop.com` in the Username field
3. Enter the demo password shown on the login page (`TEST_PASSWORD`) in the Password field
4. Click **Sign In**
5. On the "Wireless Headphones" card, note the original price ($89.99) and the discount badge (20% OFF)
6. Click **Add to Cart** on that card
7. Click **Cart** in the navbar
8. Read the unit price, line total and subtotal

## Expected result
The unit price, line total and subtotal are all **$71.99**, which is $89.99 less the advertised 20%.

The requirements give no discount formula, so this comes from the percentage on the product's own badge.

## Actual result
The unit price, line total and subtotal are all **$88.19**, which is 2% off. The order total is $93.18, including $4.99 shipping.

The other products are also discounted by a tenth of their badge:

| Product | Original | Badge | Expected | Actual |
|---|---|---|---|---|
| Wireless Headphones | $89.99 | 20% | $71.99 | **$88.19** |
| USB-C Hub 7-in-1 | $34.99 | 15% | $29.74 | **$34.47** |
| Mechanical Keyboard | $129.99 | 10% | $116.99 | **$128.69** |
| Webcam HD 1080p | $59.99 | 25% | $44.99 | **$58.49** |

## Requirement violated
"Cart shows: name, unit price, quantity, line total, order total". The amounts are shown, but they are wrong. The requirements have no rule for calculating discounts.

## Evidence
- Trace of CART-R01: [BUG-discount-trace.zip](evidence/BUG-discount-trace.zip). Open it with `npx playwright show-trace bug-reports/evidence/BUG-discount-trace.zip`
- Screenshot of the cart after step 7: [BUG-discount.png](evidence/BUG-discount.png)
- Fails every time: 10 out of 10 runs on 30 December 2026 (5 in Chromium, 5 in Firefox), each with expected `$71.99 each`, received `$88.19 each`

| Other tests that fail because of this bug | Also needs |
|---|---|
| CART-P03, P04, P05 | – |
| CART-P06 / R03 | [BUG-008](BUG-008-cart-totals-not-updated.md) fixed |
| CART-P10 | [BUG-010](BUG-010-removed-item-leaves-old-total.md) fixed |

## Cause
`techshop/broken-app/app.js:93`, `calcDiscountedBuggy()`: the discount percentage is divided by `1000` instead of `100`. The catalog and the cart both use this function.
