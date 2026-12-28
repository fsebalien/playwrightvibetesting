# TechShop — Exploration Notes

Explored `techshop/broken-app` at http://localhost:3000 in Chrome on 28 December 2026.
Expected behaviour comes from [techshop/requirements.md](techshop/requirements.md).

## Login

### Flows
1. Open http://localhost:3000. The "Welcome back" login form is shown.
2. Enter `demo@techshop.com` in the Username field.
3. Enter `password123` in the Password field.
4. Click **Sign In**.
5. Expect the product catalog, with the heading "Our Products". The URL does not change.

Session check:
1. Log in and add a product to the cart.
2. Move between Products and Cart. The login and cart are kept.
3. Refresh the page. Expect to stay logged in.
4. Open the site in a new tab. The new tab starts at the login page with an empty cart.

### Selectors

| Element | Locator | Notes |
|---|---|---|
| Email field | `page.getByLabel('Username')` | Labelled "Username", not "Email" |
| Password field | `page.getByLabel('Password')` | `getByRole('textbox')` stops matching once the field is masked |
| Sign In button | `page.getByRole('button', { name: 'Sign In' })` | |
| Error: wrong credentials | `page.getByText('Invalid username or password')` | Not in the broken app; text taken from `fixed-app` |
| Error: empty username | `page.getByText('Username is required.')` | Not in the broken app; text taken from `fixed-app` |
| Error: empty password | `page.getByText('Password is required.')` | Not in the broken app; text taken from `fixed-app` |
| Login page heading | `page.getByRole('heading', { name: 'Welcome back' })` | Shows the user is still on the login page |
| Catalog heading | `page.getByRole('heading', { name: 'Our Products' })` | Shows the user reached the catalog |

The field, button and heading locators each matched exactly one element in the broken app.

### Surprises

| # | What I did | Expected | Actual | Breaks requirement | Bug |
|---|---|---|---|---|---|
| 1 | Typed a password | Characters are masked | Shown in plain text (`type="text"`) | "Password field must mask input characters" | [BUG-001](bug-reports/BUG-001-plaintext-password.md) |
| 2 | Clicked Sign In with both fields empty | Error message | Catalog opened, no error | "Empty fields must be rejected with an error message" | [BUG-002](bug-reports/BUG-002-login-accepts-any-credentials.md) |
| 3 | Signed in with `demo@techshop.com` / `wrongpassword` | Error message, stays on login page | Catalog opened, no error | "Failed login shows error message, stays on login page" | [BUG-002](bug-reports/BUG-002-login-accepts-any-credentials.md) |
| 4 | Pressed Enter in the Password field | Form is submitted | Nothing happened | None: not in the requirements | Not filed |
| 5 | Signed in with only the username, then only the password | Error message | Catalog opened both times, no error | "Empty fields must be rejected with an error message" | [BUG-002](bug-reports/BUG-002-login-accepts-any-credentials.md) |
| 6 | Signed in with badly formatted emails: `notanemail`, `demo@`, `demo@techshop` | Error message | Catalog opened each time, no error | "Email must be valid format (contains @ and domain)" | Same cause as [BUG-002](bug-reports/BUG-002-login-accepts-any-credentials.md), format not mentioned there |
| 7 | Refreshed the page after logging in | Still logged in | Back at the login page, cart empty | "Session persists for the browser session" | [BUG-003](bug-reports/BUG-003-refresh-logs-user-out.md) |
| 8 | Read the first field's label | "Email" | "Username" | Unclear: "Users log in with email and password" | Question for the product owner |

**For Section 7:** every login attempt opens the catalog, so reaching it does not prove a login worked. The wrong-password and empty-field tests are the ones that expose the bug.

## Catalog

### Flows
1. Log in (see Login). The catalog opens with the heading "Our Products".
2. Browse the four product cards. Each shows an image, name, description, original price, discounted price, discount badge, quantity field and **Add to Cart** button.
3. Set the quantity on a card (default 1).
4. Click **Add to Cart**.
5. Expect the message "USB-C Hub 7-in-1 added to cart!" and the cart count to go up by the quantity.

Stock status: no product is marked as out of stock, and every Add to Cart button is enabled. The app code has no stock handling at all, so the out-of-stock rule cannot be tested.

### Selectors
`card` = `page.locator('.product-card').filter({ hasText: 'USB-C Hub 7-in-1' })`. The cards have no role or label, so a class is needed here.

| Element | Locator | Notes |
|---|---|---|
| Catalog heading | `page.getByRole('heading', { name: 'Our Products' })` | |
| Discounted price | `card.getByText('$29.74', { exact: true })` | $29.74 is the correct price, so this fails until BUG-004 is fixed. The app shows $34.47 |
| Discount badge | `card.getByText('15% OFF')` | |
| Quantity field | `card.getByRole('spinbutton')` | `getByLabel('Qty:')` does not work: the label is not linked to the field |
| Add to Cart button | `card.getByRole('button', { name: 'Add to Cart' })` | Without `card` it matches four buttons |
| Product image | `card.getByRole('img', { name: 'USB-C Hub' })` | Headphones image has no alt text |
| "Added" message | `page.getByText('USB-C Hub 7-in-1 added to cart!')` | Disappears after 3 seconds |
| Products link | `page.getByRole('navigation').getByText('Products', { exact: true })` | Not a real link, so `getByRole('link')` does not work |
| Cart link | `page.getByRole('navigation').getByText('Cart')` | Not a real link |
| Cart count | `page.locator('#cart-count')` | Has no role or label |

### Surprises

| # | What I did | Expected | Actual | Breaks requirement | Bug |
|---|---|---|---|---|---|
| 1 | Compared prices with the discount badges | $71.99, $29.74, $116.99, $44.99 | $88.19, $34.47, $128.69, $58.49 (a tenth of each discount) | "Each card: product name, price, …" (no discount formula given) | [BUG-004](bug-reports/BUG-004-discount-divides-by-1000.md) |
| 2 | Read the browser tab title | "TechShop — Products" | "Untitled" | "Page title: "TechShop — Products"" | [BUG-007](bug-reports/BUG-007-page-title-untitled.md) |
| 3 | Looked at the Wireless Headphones image | Image with alt text | Image does not load, no alt text | "Each card: … image placeholder" | [BUG-005](bug-reports/BUG-005-headphones-image-broken.md) |
| 4 | Read the Mechanical Keyboard description | Full text wraps in the card | Cut off after the first few words | None: not in the requirements | [BUG-006](bug-reports/BUG-006-keyboard-description-cut-off.md) |
| 5 | Opened the site without logging in | Navbar hidden until login | Navbar is shown, and Products and Cart both open without logging in | None: not in the requirements | Not filed |
| 6 | Looked at the USB-C Hub image | Image loads | Did not load | "Each card: … image placeholder" | Not filed: hosted on an outside site, may not be a TechShop fault |

## Cart

### Flows
1. Log in and add products from the catalog (tested with 1 Wireless Headphones and 2 USB-C Hubs).
2. Click **Cart** in the navbar. The "Shopping Cart" page opens.
3. Check each item's unit price, quantity and line total, then the subtotal, shipping and total.
4. Change a quantity. Expect the line total, subtotal and total to update.
5. Click **Remove** on an item. Expect it to disappear and the totals to update.
6. Remove the last item. Expect "Your cart is empty".
7. Click **Proceed to Checkout**. Expect the checkout form (see Checkout).

Cart maths: when the cart is opened, line totals and totals add up correctly for the unit prices shown (1 × $88.19 + 2 × $34.47 = $157.13, plus $4.99 shipping = $162.12). The unit prices themselves are wrong because of BUG-004.

Applying a discount: the cart has no discount or coupon field. The only discounts are the ones built into the product prices.

### Selectors
`item` = `page.locator('.cart-item').filter({ hasText: 'Wireless Headphones' })`. The rows have no role or label, so a class is needed here.

| Element | Locator | Notes |
|---|---|---|
| Cart heading | `page.getByRole('heading', { name: 'Shopping Cart' })` | |
| Quantity field | `item.getByRole('spinbutton')` | Has no label. Updates on blur, so press Tab after `fill()` |
| Line total | `item.locator('.cart-item-subtotal')` | No role or label. The unit price can show the same amount |
| Remove button | `item.getByRole('button', { name: 'Remove' })` | |
| Subtotal | `page.locator('#cart-subtotal')` | No role or label |
| Total | `page.locator('#cart-total')` | No role or label |
| Checkout button | `page.getByRole('button', { name: 'Proceed to Checkout' })` | |
| Continue Shopping button | `page.getByRole('button', { name: 'Continue Shopping' })` | |
| Empty cart message | `page.getByText('Your cart is empty')` | |

### Surprises

| # | What I did | Expected | Actual | Breaks requirement | Bug |
|---|---|---|---|---|---|
| 1 | Changed the headphones from 1 to 2 | Line total and totals update | Only the cart count changed. The total stayed at $162.12 until the cart was reopened | "Cart shows: name, unit price, quantity, line total, order total" | [BUG-008](bug-reports/BUG-008-cart-totals-not-updated.md) |
| 2 | Pressed the down arrow until the quantity passed 1 | Stops at 1 | Went to -1. After reopening the cart: line total $-88.19, total $-14.26 | "Increment/decrement quantity controls — minimum 1" | [BUG-009](bug-reports/BUG-009-invalid-quantities-accepted.md) |
| 3 | Removed one of two items | Item count and totals update | Still "Cart Items (2)" and the old total ($338.50) | "Cart shows: … order total" | [BUG-010](bug-reports/BUG-010-removed-item-leaves-old-total.md) covers removing the last item |
| 4 | Removed the last item | "Your cart is empty" | Old total and checkout button still shown. The message appears only after reopening the cart | "Empty cart message: "Your cart is empty"" | [BUG-010](bug-reports/BUG-010-removed-item-leaves-old-total.md) |
| 5 | Clicked **Proceed to Checkout** | Checkout form opens | Nothing happens | "Accessible via "Proceed to Checkout" button in cart" | [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md) |
| 6 | Set the only item to 0, reopened the cart and clicked **Proceed to Checkout** (total $4.99) | "Minimum order value is $10.00" | No message | "Orders under $10.00 rejected with message: "Minimum order value is $10.00"" | [BUG-016](bug-reports/BUG-016-no-minimum-order-check.md) |
| 7 | Made a $6.03 subtotal using negative quantities and clicked **Proceed to Checkout** | "Minimum order value is $10.00" | No message | "Orders under $10.00 rejected with message: "Minimum order value is $10.00"" | [BUG-016](bug-reports/BUG-016-no-minimum-order-check.md) |
| 8 | Looked at the order summary | Only what the requirements list | $4.99 shipping is added | None: not in the requirements | Question for the product owner |

## Checkout

Users cannot reach this page: **Proceed to Checkout** does nothing (BUG-011). It was opened from the browser console with `showPage('checkout')` to explore the rest of the flow.

### Flows
1. Log in, add a product and open the cart.
2. Click **Proceed to Checkout**. Expect the "Checkout" page. (Blocked: use `showPage('checkout')` for now.)
3. Fill in First Name, Last Name, Address, City and ZIP Code.
4. Fill in Email Address and Phone Number.
5. Fill in Card Number, Expiry (MM/YY) and CVV.
6. Check the order summary.
7. Click **Place Order**.
8. Expect a confirmation page with an order reference, items and total.

Valid test data: `Test` / `User` / `1 Test Street` / `Testville` / `10001` / `test@example.com` / `5550100123` / `4111111111111111` / `12/30` / `123`

### Selectors
The form labels are not linked to their fields, so `getByLabel` does not work here. Placeholders each match exactly one visible field.

| Element | Locator | Notes |
|---|---|---|
| Checkout heading | `page.getByRole('heading', { name: 'Checkout' })` | |
| First Name | `page.getByPlaceholder('John', { exact: true })` | `exact` is needed: "john@example.com" also matches |
| Last Name | `page.getByPlaceholder('Doe')` | |
| Address | `page.getByPlaceholder('123 Main Street')` | |
| City | `page.getByPlaceholder('New York')` | |
| ZIP Code | `page.getByPlaceholder('10001')` | |
| Email Address | `page.getByPlaceholder('john@example.com')` | |
| Phone Number | `page.getByPlaceholder('555-0100')` | |
| Card Number | `page.getByPlaceholder('1234 5678 9012 3456')` | |
| Expiry | `page.getByPlaceholder('MM/YY')` | |
| CVV | `page.getByPlaceholder('123', { exact: true })` | `exact` is needed: the address and card placeholders also contain "123" |
| Place Order button | `page.getByRole('button', { name: 'Place Order' })` | |
| Confirmation heading | `page.getByRole('heading', { name: /Order (Placed\|Confirmed)!/ })` | "Order Placed!" here, "Order Confirmed!" in `fixed-app`. Remove the `\` when copying |
| Error messages | `page.getByText('Please enter a valid 16-digit card number.')`, `page.getByText('Please enter a valid expiry (MM/YY).')`, `page.getByText('Please enter a valid CVV.')` | Not in the broken app; text taken from `fixed-app` |

### Surprises
For rows 2 to 6, every other field held valid data.

| # | What I did | Expected | Actual | Breaks requirement | Bug |
|---|---|---|---|---|---|
| 1 | Submitted the empty form, then left each required field blank in turn | Rejected with errors | "Order Placed!" every time | "All fields required — empty submission rejected" | [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md) |
| 2 | Card: 15 digits, 17 digits, 16 letters | Rejected | "Order Placed!" each time | "Card Number: exactly 16 digits" | [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md) |
| 3 | Expiry: `01/20`, `11/26` (last month), `13/30`, `2030-12`, `abc` | Rejected | "Order Placed!" each time | "Expiry: MM/YY format, not in the past" | [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md) |
| 4 | CVV: `12`, `1234`, `abc` | Rejected | "Order Placed!" each time | "CVV: 3 digits" | [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md) |
| 5 | Email: `notanemail`, `test@` | Rejected | "Order Placed!" both times | "Email: valid format" | [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md) |
| 6 | Phone: 9 digits, 11 digits, letters | Rejected | "Order Placed!" each time | "Phone: 10 digits" | [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md) |
| 7 | Read the order summary with one item in the cart | Item and total shown | "Nothing to show here." | None: not in the requirements | [BUG-013](bug-reports/BUG-013-checkout-order-summary-empty.md) |
| 8 | Placed an order with valid data | Order reference, items and total | Only "Order Placed! Your order has been placed successfully." | "Success: confirmation page with order reference, items, total" | [BUG-014](bug-reports/BUG-014-confirmation-missing-order-details.md) |
| 9 | Checked the cart after ordering | Empty | Cart count still 1 | None: not in the requirements | [BUG-015](bug-reports/BUG-015-cart-not-cleared-after-order.md) |
| 10 | Opened checkout again after ordering | Empty form | All details still filled in, including the card number | None: not in the requirements | Not filed |
| 11 | Looked at the form fields | Only the fields in the requirements | Also asks for Address, City and ZIP Code | "Fields: First Name, Last Name, Email, Phone, Card Number, Expiry Date, CVV" (extra fields) | Question for the product owner |

## Requirements Compliance

Every in-scope rule in [techshop/requirements.md](techshop/requirements.md), quoted exactly.

| # | Area | Requirement | Result | Notes |
|---|---|---|---|---|
| 1 | Login | Users log in with email and password | PASS | Works, but the email field is labelled "Username" |
| 2 | Login | Email must be valid format (contains @ and domain) | FAIL | `notanemail` is accepted. Same cause as [BUG-002](bug-reports/BUG-002-login-accepts-any-credentials.md) |
| 3 | Login | Password field must mask input characters | FAIL | [BUG-001](bug-reports/BUG-001-plaintext-password.md) |
| 4 | Login | Empty fields must be rejected with an error message | FAIL | [BUG-002](bug-reports/BUG-002-login-accepts-any-credentials.md) |
| 5 | Login | Valid credentials: demo@techshop.com / password123 | PASS | Accepted, but so is everything else |
| 6 | Login | Successful login redirects to product catalog | PASS |  |
| 7 | Login | Failed login shows error message, stays on login page | FAIL | [BUG-002](bug-reports/BUG-002-login-accepts-any-credentials.md) |
| 8 | Login | Session persists for the browser session | FAIL | [BUG-003](bug-reports/BUG-003-refresh-logs-user-out.md) |
| 9 | Catalog | Grid of available products | PASS | 4 products |
| 10 | Catalog | Each card: product name, price, image placeholder, Add to Cart button | FAIL | Headphones image missing ([BUG-005](bug-reports/BUG-005-headphones-image-broken.md)), wrong prices ([BUG-004](bug-reports/BUG-004-discount-divides-by-1000.md)) |
| 11 | Catalog | Out of Stock products show badge and disabled button | UNTESTABLE | No out-of-stock product or stock handling in the app |
| 12 | Catalog | Page title: "TechShop — Products" | FAIL | [BUG-007](bug-reports/BUG-007-page-title-untitled.md) |
| 13 | Cart | Add products from catalog | PASS |  |
| 14 | Cart | Cart shows: name, unit price, quantity, line total, order total | FAIL | All shown, but the totals go out of date ([BUG-008](bug-reports/BUG-008-cart-totals-not-updated.md)) |
| 15 | Cart | Increment/decrement quantity controls — minimum 1 | FAIL | [BUG-009](bug-reports/BUG-009-invalid-quantities-accepted.md) |
| 16 | Cart | Remove individual items | PASS | The item is removed, but the totals are not updated ([BUG-010](bug-reports/BUG-010-removed-item-leaves-old-total.md)) |
| 17 | Cart | Empty cart message: "Your cart is empty" | FAIL | Shown only after reopening the cart ([BUG-010](bug-reports/BUG-010-removed-item-leaves-old-total.md)) |
| 18 | Cart | Cart state persists within session only | PASS | Kept while moving between pages, not shared with a new tab. Also lost on refresh, which matches "Cart state in JavaScript variables — not persisted" |
| 19 | Cart | Orders under $10.00 rejected with message: "Minimum order value is $10.00" | FAIL | [BUG-016](bug-reports/BUG-016-no-minimum-order-check.md) |
| 20 | Checkout | Accessible via "Proceed to Checkout" button in cart | FAIL | [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md) |
| 21 | Checkout | Fields: First Name, Last Name, Email, Phone, Card Number, Expiry Date, CVV | PASS | All present, plus Address, City and ZIP Code |
| 22 | Checkout | All fields required — empty submission rejected | FAIL | [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md) |
| 23 | Checkout | Email: valid format | FAIL | [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md) |
| 24 | Checkout | Card Number: exactly 16 digits | FAIL | [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md) |
| 25 | Checkout | Phone: 10 digits | FAIL | [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md) |
| 26 | Checkout | Expiry: MM/YY format, not in the past | FAIL | [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md) |
| 27 | Checkout | CVV: 3 digits | FAIL | [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md) |
| 28 | Checkout | Success: confirmation page with order reference, items, total | FAIL | [BUG-014](bug-reports/BUG-014-confirmation-missing-order-details.md) |

## Coverage Summary
- Requirements checked: 27 / 28
- Passed: 8
- Failed: 19
- Untestable: 1 (out-of-stock products: the app has none)

| Area | Passed | Failed | Untestable |
|---|---|---|---|
| Login | 3 | 5 | 0 |
| Catalog | 1 | 2 | 1 |
| Cart | 3 | 4 | 0 |
| Checkout | 1 | 8 | 0 |

The checkout form and confirmation page were checked through `showPage('checkout')`, because BUG-011 blocks them for users. Recheck them through the button once it is fixed.
