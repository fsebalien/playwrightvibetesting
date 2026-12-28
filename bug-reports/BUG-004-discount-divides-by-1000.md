# BUG-004 — Discounts are a tenth of the advertised percentage, overcharging on every product

**Environment:** TechShop broken-app (commit 6cb966a) · Chrome 159.0.8154.113 · macOS 14.5 · http://localhost:3000
**Severity:** Critical
**Caught by:** Exploratory testing (no automated test yet)
**Reproduced:** 28 December 2026, in a clean browser session

## Steps to reproduce
1. Open http://localhost:3000
2. Log in with `demo@techshop.com` / `password123`
3. Compare each discounted price with its original price and discount badge

## Expected result
| Product | Original | Badge | Expected price |
|---|---|---|---|
| Wireless Headphones | $89.99 | 20% | **$71.99** |
| USB-C Hub 7-in-1 | $34.99 | 15% | **$29.74** |
| Mechanical Keyboard | $129.99 | 10% | **$116.99** |
| Webcam HD 1080p | $59.99 | 25% | **$44.99** |

## Actual result
| Product | Actual price | Discount applied |
|---|---|---|
| Wireless Headphones | **$88.19** | 2% |
| USB-C Hub 7-in-1 | **$34.47** | 1.5% |
| Mechanical Keyboard | **$128.69** | 1% |
| Webcam HD 1080p | **$58.49** | 2.5% |

## Severity justification
Critical — Every product is overpriced against its own badge, and the wrong price carries into the cart totals.

## Requirement violated
"Each card: product name, price, image placeholder, Add to Cart button"

## Evidence
- Screenshot: [BUG-004.png](evidence/BUG-004.png)

## Technical notes
`app.js:93` `calcDiscountedBuggy()` divides by `1000` instead of `100`. The requirements give no discount formula, so the expected prices come from the percentage on each badge.
