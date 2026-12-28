# BUG-006 — Mechanical Keyboard description is cut off at the card edge

**Environment:** TechShop broken-app (commit 6cb966a) · Chrome 159.0.8154.113 · macOS 14.5 · http://localhost:3000
**Severity:** Low
**Caught by:** Exploratory testing (no automated test yet)
**Reproduced:** 28 December 2026, in a clean browser session

## Steps to reproduce
1. Open http://localhost:3000
2. Log in with `demo@techshop.com` / `password123`
3. Look at the "Mechanical Keyboard" card

## Expected result
The full description wraps inside the card, as on the other cards.

## Actual result
Only the first few words show on one line. The rest is cut off at the card edge.

## Severity justification
Low — Cosmetic. The name, price and Add to Cart button still work.

## Requirement violated
None. The requirements do not cover this.

## Evidence
- Screenshot: [BUG-006.png](evidence/BUG-006.png)

## Technical notes
`style.css:215`: `.product-desc.overflow-bug` sets `white-space: nowrap`.
