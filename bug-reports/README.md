# TechShop bug reports

18 bugs found in `techshop/broken-app`, checked against [the Sprint 1 requirements](../techshop/requirements.md) on 28 to 30 December 2026.

**4 Critical · 4 High · 6 Medium · 4 Low**

| Bug | Title | Severity |
|---|---|---|
| [BUG-004](BUG-004-discount-divides-by-1000.md) | Discounts are a tenth of the advertised percentage, overcharging on every product | Critical |
| [BUG-009](BUG-009-invalid-quantities-accepted.md) | Cart accepts zero, negative and blank quantities, giving a reduced or "NaN" total | Critical |
| [BUG-011](BUG-011-checkout-button-does-nothing.md) | "Proceed to Checkout" does nothing, so no order can be placed | Critical |
| [BUG-012](BUG-012-checkout-accepts-invalid-data.md) | Checkout places an order with empty or invalid details | Critical |
| [BUG-001](BUG-001-plaintext-password.md) | Login password is shown in plain text while typing | High |
| [BUG-002](BUG-002-login-accepts-any-credentials.md) | Login accepts wrong credentials and empty fields | High |
| [BUG-008](BUG-008-cart-totals-not-updated.md) | Cart line price and totals do not update when the quantity changes | High |
| [BUG-014](BUG-014-confirmation-missing-order-details.md) | Order confirmation shows no order reference, items or total | High |
| [BUG-003](BUG-003-refresh-logs-user-out.md) | Refreshing the page logs the user out and empties the cart | Medium |
| [BUG-005](BUG-005-headphones-image-broken.md) | Wireless Headphones image does not load and has no alt text | Medium |
| [BUG-010](BUG-010-removed-item-leaves-old-total.md) | Removing an item leaves the old total, and removing the last one hides the empty cart message | Medium |
| [BUG-013](BUG-013-checkout-order-summary-empty.md) | Checkout order summary says "Nothing to show here." when the cart has items | Medium |
| [BUG-015](BUG-015-cart-not-cleared-after-order.md) | Cart still contains the items after an order is placed | Medium |
| [BUG-016](BUG-016-no-minimum-order-check.md) | Orders under $10.00 are not rejected with the minimum order message | Medium |
| [BUG-006](BUG-006-keyboard-description-cut-off.md) | Mechanical Keyboard description is cut off at the card edge | Low |
| [BUG-007](BUG-007-page-title-untitled.md) | Browser tab title is "Untitled" instead of "TechShop — Products" | Low |
| [BUG-017](BUG-017-guest-button-low-contrast.md) | "Browse as Guest" text is too pale to read comfortably | Low |
| [BUG-018](BUG-018-navbar-visible-before-login.md) | Navbar is shown on the login page and opens the shop without logging in | Low |

## Fix order to watch
- **BUG-011 and BUG-012 together:** once the checkout button works, customers can place orders with an empty form.
- **BUG-012 to BUG-015** were found by opening the checkout page from the browser console, because BUG-011 blocks it for users. Retest them through the button once BUG-011 is fixed.

## Questions for the product owner
- Checkout asks for Address, City and ZIP Code, which are not in the requirements. Should they be there?
- The cart adds $4.99 shipping, which is not in the requirements. Is it correct?
- The login field is labelled "Username", but the requirements say users log in with an email. A second login, `admin`, is also shown on the page. Are both intended?
- There is no sign-out option and nothing shows that a user is logged in. Is that intended?

## Not filed
- The USB-C Hub image did not load during testing. It comes from an outside site (loremflickr.com), so this may be a problem with that site rather than TechShop.
- The browser logs a 404 for `favicon.ico`. It has no effect on users.
