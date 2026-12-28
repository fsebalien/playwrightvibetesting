# BUG-012 — Checkout places an order with empty or invalid details

**Environment:** TechShop broken-app (commit 6cb966a) · Chrome 159.0.8154.113 · macOS 14.5 · http://localhost:3000
**Severity:** Critical
**Caught by:** Exploratory testing (no automated test yet)
**Reproduced:** 28 December 2026, in a clean browser session

## Steps to reproduce
1. Open http://localhost:3000
2. Log in with `demo@techshop.com` / `password123`
3. Add "USB-C Hub 7-in-1" to the cart
4. Open the checkout page from the browser console: `showPage('checkout')` (needed because BUG-011 blocks the button)
5. Leave every field empty and click **Place Order**
6. Repeat step 4, enter email `notanemail`, phone `123`, card `1234`, expiry `01/20` and CVV `1`, then click **Place Order**

## Expected result
Both attempts are rejected with error messages, and no order is placed.

## Actual result
Both attempts show "Order Placed! Your order has been placed successfully."

## Severity justification
Critical — Orders would be confirmed with no customer, delivery or payment details. Users cannot reach this today because of BUG-011, but they will as soon as that is fixed.

## Requirement violated
"All fields required — empty submission rejected", plus the email, card number, phone, expiry and CVV format rules

## Evidence
- Screenshot: [BUG-012.png](evidence/BUG-012.png)

## Technical notes
`app.js:246` `buggyPlaceOrder()` goes straight to the confirmation page. Fix this together with BUG-011.
