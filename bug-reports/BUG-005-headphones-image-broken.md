# BUG-005 — Wireless Headphones image does not load and has no alt text

**Environment:** TechShop broken-app (commit 6cb966a) · Chrome 159.0.8154.113 · macOS 14.5 · http://localhost:3000
**Severity:** Medium
**Caught by:** Exploratory testing (no automated test yet)
**Reproduced:** 28 December 2026, in a clean browser session

## Steps to reproduce
1. Open http://localhost:3000
2. Log in with `demo@techshop.com` / `password123`
3. Look at the "Wireless Headphones" card

## Expected result
A product image is shown, with alt text describing it.

## Actual result
A broken-image icon is shown. The image has no `alt` attribute on the product card.

## Severity justification
Medium — Customers cannot see the product and screen reader users get no description, but it can still be bought.

## Requirement violated
"Each card: product name, price, image placeholder, Add to Cart button"

## Evidence
- Screenshot: [BUG-005.png](evidence/BUG-005.png)

## Technical notes
The image address in `app.js` contains `BROKEN_LINK_404`, and `renderProducts()` leaves out `alt` for product 1.
