# TechShop — Test Cases

Designed with [skills/test-case-design.md](skills/test-case-design.md) from [exploration-notes.md](exploration-notes.md) and [techshop/requirements.md](techshop/requirements.md).
Expected results describe the correct behaviour, so cases marked "Regression for" fail against `techshop/broken-app` until the bug is fixed.

## Login

### LOGIN-P01 — Login with valid credentials opens the product catalog
- **Category:** Positive
- **Preconditions:** Login page open at http://localhost:3000, not logged in
- **Steps:**
  1. Enter `demo@techshop.com` in the Username field
  2. Enter `password123` in the Password field
  3. Click **Sign In**
- **Expected:** The catalog opens with the heading "Our Products"
- **Requirement:** "Successful login redirects to product catalog"; "Valid credentials: demo@techshop.com / password123"; "Users log in with email and password"

### LOGIN-P02 — Password field masks the characters typed
- **Category:** Positive
- **Preconditions:** Login page open at http://localhost:3000, not logged in
- **Steps:**
  1. Enter `password123` in the Password field
- **Expected:** The characters are masked and `password123` is not readable
- **Requirement:** "Password field must mask input characters"
- **Regression for:** [BUG-001](bug-reports/BUG-001-plaintext-password.md)

### LOGIN-P03 — Login is kept after a page refresh
- **Category:** Positive
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, catalog open
- **Steps:**
  1. Refresh the page
- **Expected:** The user is still logged in and the login form is not shown
- **Requirement:** "Session persists for the browser session"
- **Regression for:** [BUG-003](bug-reports/BUG-003-refresh-logs-user-out.md)

### LOGIN-P04 — Login succeeds after a rejected attempt
- **Category:** Positive
- **Preconditions:** Login page open at http://localhost:3000, not logged in
- **Steps:**
  1. Enter `demo@techshop.com` in the Username field
  2. Enter `wrongpassword` in the Password field
  3. Click **Sign In**
  4. Change the password to `password123`
  5. Click **Sign In**
- **Expected:** The catalog opens with the heading "Our Products"
- **Requirement:** "Successful login redirects to product catalog"
- **Blocked by:** [BUG-002](bug-reports/BUG-002-login-accepts-any-credentials.md)

### LOGIN-N01 — Login rejects empty username and password
- **Category:** Negative
- **Preconditions:** Login page open at http://localhost:3000, not logged in
- **Steps:**
  1. Leave both fields empty
  2. Click **Sign In**
- **Expected:** An error message is shown and the login page stays open
- **Requirement:** "Empty fields must be rejected with an error message"
- **Regression for:** [BUG-002](bug-reports/BUG-002-login-accepts-any-credentials.md)

### LOGIN-N02 — Login rejects empty username
- **Category:** Negative
- **Preconditions:** Login page open at http://localhost:3000, not logged in
- **Steps:**
  1. Leave the Username field empty
  2. Enter `password123` in the Password field
  3. Click **Sign In**
- **Expected:** An error message is shown and the login page stays open
- **Requirement:** "Empty fields must be rejected with an error message"
- **Regression for:** [BUG-002](bug-reports/BUG-002-login-accepts-any-credentials.md)

### LOGIN-N03 — Login rejects empty password
- **Category:** Negative
- **Preconditions:** Login page open at http://localhost:3000, not logged in
- **Steps:**
  1. Enter `demo@techshop.com` in the Username field
  2. Leave the Password field empty
  3. Click **Sign In**
- **Expected:** An error message is shown and the login page stays open
- **Requirement:** "Empty fields must be rejected with an error message"
- **Regression for:** [BUG-002](bug-reports/BUG-002-login-accepts-any-credentials.md)

### LOGIN-N04 — Login rejects a wrong password
- **Category:** Negative
- **Preconditions:** Login page open at http://localhost:3000, not logged in
- **Steps:**
  1. Enter `demo@techshop.com` in the Username field
  2. Enter `wrongpassword` in the Password field
  3. Click **Sign In**
- **Expected:** An error message is shown and the login page stays open
- **Requirement:** "Failed login shows error message, stays on login page"
- **Regression for:** [BUG-002](bug-reports/BUG-002-login-accepts-any-credentials.md)

### LOGIN-N05 — Login rejects an unknown email
- **Category:** Negative
- **Preconditions:** Login page open at http://localhost:3000, not logged in
- **Steps:**
  1. Enter `wrong@example.com` in the Username field
  2. Enter `password123` in the Password field
  3. Click **Sign In**
- **Expected:** An error message is shown and the login page stays open
- **Requirement:** "Failed login shows error message, stays on login page"
- **Regression for:** [BUG-002](bug-reports/BUG-002-login-accepts-any-credentials.md)

### LOGIN-N06 — Login rejects an email without an @
- **Category:** Negative
- **Preconditions:** Login page open at http://localhost:3000, not logged in
- **Steps:**
  1. Enter `notanemail` in the Username field
  2. Enter `password123` in the Password field
  3. Click **Sign In**
- **Expected:** An error message is shown and the login page stays open
- **Requirement:** "Email must be valid format (contains @ and domain)"
- **Regression for:** [BUG-002](bug-reports/BUG-002-login-accepts-any-credentials.md)

### LOGIN-N07 — Login rejects an email without a domain
- **Category:** Negative
- **Preconditions:** Login page open at http://localhost:3000, not logged in
- **Steps:**
  1. Enter `demo@` in the Username field
  2. Enter `password123` in the Password field
  3. Click **Sign In**
- **Expected:** An error message is shown and the login page stays open
- **Requirement:** "Email must be valid format (contains @ and domain)"
- **Regression for:** [BUG-002](bug-reports/BUG-002-login-accepts-any-credentials.md)

### LOGIN-N08 — Login rejects the right password in the wrong case
- **Category:** Negative
- **Preconditions:** Login page open at http://localhost:3000, not logged in
- **Steps:**
  1. Enter `demo@techshop.com` in the Username field
  2. Enter `PASSWORD123` in the Password field
  3. Click **Sign In**
- **Expected:** An error message is shown and the login page stays open
- **Requirement:** "Failed login shows error message, stays on login page"
- **Regression for:** [BUG-002](bug-reports/BUG-002-login-accepts-any-credentials.md)

### LOGIN-E01 — Login rejects a password one character too short
- **Category:** Edge
- **Preconditions:** Login page open at http://localhost:3000, not logged in
- **Steps:**
  1. Enter `demo@techshop.com` in the Username field
  2. Enter `password12` in the Password field
  3. Click **Sign In**
- **Expected:** An error message is shown and the login page stays open
- **Requirement:** "Failed login shows error message, stays on login page"
- **Regression for:** [BUG-002](bug-reports/BUG-002-login-accepts-any-credentials.md)

### LOGIN-E02 — Login rejects a password one character too long
- **Category:** Edge
- **Preconditions:** Login page open at http://localhost:3000, not logged in
- **Steps:**
  1. Enter `demo@techshop.com` in the Username field
  2. Enter `password1234` in the Password field
  3. Click **Sign In**
- **Expected:** An error message is shown and the login page stays open
- **Requirement:** "Failed login shows error message, stays on login page"
- **Regression for:** [BUG-002](bug-reports/BUG-002-login-accepts-any-credentials.md)

### LOGIN-E03 — Login rejects fields containing only spaces
- **Category:** Edge
- **Preconditions:** Login page open at http://localhost:3000, not logged in
- **Steps:**
  1. Enter three spaces in the Username field
  2. Enter three spaces in the Password field
  3. Click **Sign In**
- **Expected:** An error message is shown and the login page stays open
- **Requirement:** "Failed login shows error message, stays on login page"
- **Regression for:** [BUG-002](bug-reports/BUG-002-login-accepts-any-credentials.md)

### LOGIN-E04 — Login rejects an email whose domain has no ending
- **Category:** Edge
- **Preconditions:** Login page open at http://localhost:3000, not logged in
- **Steps:**
  1. Enter `demo@techshop` in the Username field
  2. Enter `password123` in the Password field
  3. Click **Sign In**
- **Expected:** An error message is shown and the login page stays open
- **Requirement:** "Failed login shows error message, stays on login page"
- **Regression for:** [BUG-002](bug-reports/BUG-002-login-accepts-any-credentials.md)

### LOGIN-E05 — Login rejects a 256-character password
- **Category:** Edge
- **Preconditions:** Login page open at http://localhost:3000, not logged in
- **Steps:**
  1. Enter `demo@techshop.com` in the Username field
  2. Enter the letter `a` 256 times in the Password field
  3. Click **Sign In**
- **Expected:** An error message is shown and the login page stays open
- **Requirement:** "Failed login shows error message, stays on login page"
- **Regression for:** [BUG-002](bug-reports/BUG-002-login-accepts-any-credentials.md)

### LOGIN-E06 — Login handles the second demo account, `admin`
- **Category:** Edge
- **Preconditions:** Login page open at http://localhost:3000, not logged in
- **Steps:**
  1. Enter `admin` in the Username field
  2. Enter `password123` in the Password field
  3. Click **Sign In**
- **Expected:** UNCLEAR
- **Requirement:** Not in the requirements

### LOGIN-E07 — Pressing Enter in the Password field submits the login form
- **Category:** Edge
- **Preconditions:** Login page open at http://localhost:3000, not logged in
- **Steps:**
  1. Enter `demo@techshop.com` in the Username field
  2. Enter `password123` in the Password field
  3. Press Enter
- **Expected:** UNCLEAR
- **Requirement:** Not in the requirements

### LOGIN-E08 — Login carries over to a new tab
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`
- **Steps:**
  1. Open http://localhost:3000 in a new tab of the same browser window
- **Expected:** UNCLEAR
- **Requirement:** "Session persists for the browser session"

### LOGIN-E09 — Login rejects a password containing only spaces
- **Category:** Edge
- **Preconditions:** Login page open at http://localhost:3000, not logged in
- **Steps:**
  1. Enter `demo@techshop.com` in the Username field
  2. Enter three spaces in the Password field
  3. Click **Sign In**
- **Expected:** An error message is shown and the login page stays open
- **Requirement:** "Failed login shows error message, stays on login page"
- **Regression for:** [BUG-002](bug-reports/BUG-002-login-accepts-any-credentials.md)

### LOGIN-R01 — "Browse as Guest" button text is easy to read
- **Category:** Regression
- **Preconditions:** Login page open at http://localhost:3000, not logged in
- **Steps:**
  1. Compare the **Browse as Guest** text colour with the button background
- **Expected:** UNCLEAR (BUG-017 proposes a contrast ratio of at least 4.5:1)
- **Requirement:** Not in the requirements
- **Regression for:** [BUG-017](bug-reports/BUG-017-guest-button-low-contrast.md)

### LOGIN-R02 — Password field masks its input (regression)
- **Category:** Regression
- **Preconditions:** Login page open at http://localhost:3000, not logged in
- **Steps:**
  1. Enter `password123` in the Password field
- **Expected:** The characters are masked and `password123` is not readable
- **Requirement:** "Password field must mask input characters"
- **Regression for:** [BUG-001](bug-reports/BUG-001-plaintext-password.md)
- **Broken app:** Fails
- **Fixed app:** Passes
- **Same behaviour as:** LOGIN-P02

### LOGIN-R03 — Login rejects empty email and password (regression)
- **Category:** Regression
- **Preconditions:** Login page open at http://localhost:3000, not logged in
- **Steps:**
  1. Leave both fields empty
  2. Click **Sign In**
- **Expected:** An error message is shown and the login page stays open
- **Requirement:** "Empty fields must be rejected with an error message"
- **Regression for:** [BUG-002](bug-reports/BUG-002-login-accepts-any-credentials.md)
- **Broken app:** Fails
- **Fixed app:** Passes
- **Same behaviour as:** LOGIN-N01

### LOGIN-R04 — Wrong credentials show an error and do not open the catalog (regression)
- **Category:** Regression
- **Preconditions:** Login page open at http://localhost:3000, not logged in
- **Steps:**
  1. Enter `demo@techshop.com` in the Username field
  2. Enter `wrongpassword` in the Password field
  3. Click **Sign In**
- **Expected:** An error message is shown and the login page stays open
- **Requirement:** "Failed login shows error message, stays on login page"
- **Regression for:** [BUG-002](bug-reports/BUG-002-login-accepts-any-credentials.md)
- **Broken app:** Fails
- **Fixed app:** Passes
- **Same behaviour as:** LOGIN-N04

### LOGIN-R05 — Navbar is hidden until the user logs in (regression)
- **Category:** Regression
- **Preconditions:** Login page open at http://localhost:3000, not logged in
- **Steps:**
  1. Look at the top of the page
- **Expected:** The navbar with **Products** and **Cart** is not shown
- **Requirement:** Not in the requirements
- **Regression for:** Navbar visible before login (no bug report yet)
- **Broken app:** Fails
- **Fixed app:** Passes
- **Same behaviour as:** none

**Boundaries that do not apply to Login:** past dates and minimum/maximum values, because there are no date or number fields. Zero length is covered by N01 to N03.

## Catalog

### CATALOG-P01 — Catalog lists all available products
- **Category:** Positive
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, catalog open
- **Steps:**
  1. Read the product names on the page
- **Expected:** Four products are listed: "Wireless Headphones", "USB-C Hub 7-in-1", "Mechanical Keyboard" and "Webcam HD 1080p"
- **Requirement:** "Grid of available products"

### CATALOG-P02 — Every product card shows a name, a price and an Add to Cart button
- **Category:** Positive
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, catalog open
- **Steps:**
  1. Look at each of the four product cards
- **Expected:** Every card shows a name, a price and an **Add to Cart** button
- **Requirement:** "Each card: product name, price, image placeholder, Add to Cart button"

### CATALOG-P03 — Product cards show their images
- **Category:** Positive
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, catalog open
- **Steps:**
  1. Look at the images on the "Wireless Headphones", "Mechanical Keyboard" and "Webcam HD 1080p" cards
- **Expected:** All three images load
- **Requirement:** "Each card: product name, price, image placeholder, Add to Cart button"
- **Regression for:** [BUG-005](bug-reports/BUG-005-headphones-image-broken.md)

### CATALOG-P04 — Discounted price matches the discount badge
- **Category:** Positive
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, catalog open
- **Steps:**
  1. Compare the original price, badge and discounted price on each card
- **Expected:** The discounted prices are $71.99 (Wireless Headphones, 20% off $89.99), $29.74 (USB-C Hub, 15% off $34.99), $116.99 (Mechanical Keyboard, 10% off $129.99) and $44.99 (Webcam, 25% off $59.99)
- **Requirement:** "Each card: product name, price, image placeholder, Add to Cart button"
- **Regression for:** [BUG-004](bug-reports/BUG-004-discount-divides-by-1000.md)

### CATALOG-P05 — Browser tab shows the catalog page title
- **Category:** Positive
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, catalog open
- **Steps:**
  1. Read the browser tab title
- **Expected:** The title is "TechShop — Products"
- **Requirement:** "Page title: "TechShop — Products""
- **Regression for:** [BUG-007](bug-reports/BUG-007-page-title-untitled.md)

### CATALOG-N01 — Catalog rejects a negative quantity
- **Category:** Negative
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, catalog open
- **Steps:**
  1. Set the quantity on the "USB-C Hub 7-in-1" card to `-2`
  2. Click **Add to Cart** on that card
  3. Click **Cart**
- **Expected:** The cart has no item with a quantity below 1
- **Requirement:** "Increment/decrement quantity controls — minimum 1"
- **Regression for:** [BUG-009](bug-reports/BUG-009-invalid-quantities-accepted.md)

### CATALOG-N02 — Catalog rejects a blank quantity
- **Category:** Negative
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, catalog open
- **Steps:**
  1. Set the quantity on the "USB-C Hub 7-in-1" card to blank
  2. Click **Add to Cart** on that card
  3. Click **Cart**
- **Expected:** The cart has no item with a blank quantity or a "NaN" amount
- **Requirement:** "Increment/decrement quantity controls — minimum 1"
- **Regression for:** [BUG-009](bug-reports/BUG-009-invalid-quantities-accepted.md)

### CATALOG-N03 — Out-of-stock product cannot be added to the cart
- **Category:** Negative
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, catalog open, with one product out of stock
- **Steps:**
  1. Look at the out-of-stock product card
- **Expected:** The card shows an "Out of Stock" badge and its **Add to Cart** button is disabled
- **Requirement:** "Out of Stock products show badge and disabled button"
- **Blocked by:** no out-of-stock product exists in the app

### CATALOG-N04 — Catalog rejects a negative quantity of a product already in the cart
- **Category:** Negative
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, catalog open, with 2 "USB-C Hub 7-in-1" in the cart
- **Steps:**
  1. Set the quantity on the "USB-C Hub 7-in-1" card to `-3`
  2. Click **Add to Cart** on that card
  3. Click **Cart**
- **Expected:** The cart still has "USB-C Hub 7-in-1" with quantity 2
- **Requirement:** "Increment/decrement quantity controls — minimum 1"
- **Regression for:** [BUG-009](bug-reports/BUG-009-invalid-quantities-accepted.md)

### CATALOG-E01 — Catalog rejects a quantity of zero
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, catalog open
- **Steps:**
  1. Set the quantity on the "USB-C Hub 7-in-1" card to `0`
  2. Click **Add to Cart** on that card
  3. Click **Cart**
- **Expected:** The cart has no item with a quantity below 1
- **Requirement:** "Increment/decrement quantity controls — minimum 1"
- **Regression for:** [BUG-009](bug-reports/BUG-009-invalid-quantities-accepted.md)

### CATALOG-E02 — Catalog accepts the minimum quantity of 1
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, catalog open
- **Steps:**
  1. Set the quantity on the "USB-C Hub 7-in-1" card to `1`
  2. Click **Add to Cart** on that card
  3. Click **Cart**
- **Expected:** The cart lists "USB-C Hub 7-in-1" with quantity 1
- **Requirement:** "Increment/decrement quantity controls — minimum 1"

### CATALOG-E03 — Catalog handles a decimal quantity
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, catalog open
- **Steps:**
  1. Set the quantity on the "USB-C Hub 7-in-1" card to `1.5`
  2. Click **Add to Cart** on that card
  3. Click **Cart**
- **Expected:** UNCLEAR
- **Requirement:** Not in the requirements

### CATALOG-E04 — Catalog handles a very large quantity
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, catalog open
- **Steps:**
  1. Set the quantity on the "USB-C Hub 7-in-1" card to `999`
  2. Click **Add to Cart** on that card
  3. Click **Cart**
- **Expected:** UNCLEAR
- **Requirement:** Not in the requirements

### CATALOG-E05 — Catalog can be opened without logging in
- **Category:** Edge
- **Preconditions:** Login page open at http://localhost:3000, not logged in
- **Steps:**
  1. Click **Products** in the navbar
- **Expected:** UNCLEAR
- **Requirement:** Not in the requirements

### CATALOG-R01 — Product description is fully readable on its card
- **Category:** Regression
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, catalog open
- **Steps:**
  1. Read the description on the "Mechanical Keyboard" card
- **Expected:** The full description is visible inside the card, ending with "on any desktop setup."
- **Requirement:** Not in the requirements
- **Regression for:** [BUG-006](bug-reports/BUG-006-keyboard-description-cut-off.md)

### CATALOG-R02 — Every product image has alt text
- **Category:** Regression
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, catalog open
- **Steps:**
  1. Check the alt text of the four product images
- **Expected:** Every image has alt text that names the product
- **Requirement:** Not in the requirements
- **Regression for:** [BUG-005](bug-reports/BUG-005-headphones-image-broken.md)

### CATALOG-R03 — Browser tab shows the correct page title (regression)
- **Category:** Regression
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, catalog open
- **Steps:**
  1. Read the browser tab title
- **Expected:** The title is "TechShop — Products"
- **Requirement:** "Page title: "TechShop — Products""
- **Regression for:** [BUG-007](bug-reports/BUG-007-page-title-untitled.md)
- **Broken app:** Fails
- **Fixed app:** **Fails.** The title is "TechShop — Tech Gadgets Online Store"
- **Same behaviour as:** CATALOG-P05

**Boundaries that do not apply to Catalog:** past dates and maximum length, because the only input is a number field.

## Cart

### CART-P01 — Product added from the catalog appears in the cart
- **Category:** Positive
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, catalog open
- **Steps:**
  1. Click **Add to Cart** on the "USB-C Hub 7-in-1" card
  2. Click **Cart**
- **Expected:** The cart lists "USB-C Hub 7-in-1" with quantity 1
- **Requirement:** "Add products from catalog"

### CART-P02 — Cart count shows the total number of units
- **Category:** Positive
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, catalog open
- **Steps:**
  1. Click **Add to Cart** on the "Wireless Headphones" card
  2. Set the quantity on the "USB-C Hub 7-in-1" card to `2`
  3. Click **Add to Cart** on that card
- **Expected:** The cart count in the navbar shows 3
- **Requirement:** Not in the requirements

### CART-P03 — Cart shows the name, unit price, quantity, line total and order total
- **Category:** Positive
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Read the cart item and the order summary
- **Expected:** The item shows "USB-C Hub 7-in-1", unit price $29.74, quantity 1 and line total $29.74, and an order total is shown
- **Requirement:** "Cart shows: name, unit price, quantity, line total, order total"
- **Regression for:** [BUG-004](bug-reports/BUG-004-discount-divides-by-1000.md)

### CART-P04 — Line total is the unit price times the quantity
- **Category:** Positive
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 2 "USB-C Hub 7-in-1"
- **Steps:**
  1. Read the line total
- **Expected:** The line total is $59.48 (2 × $29.74)
- **Requirement:** "Cart shows: name, unit price, quantity, line total, order total"
- **Regression for:** [BUG-004](bug-reports/BUG-004-discount-divides-by-1000.md)

### CART-P05 — Subtotal adds up all line totals
- **Category:** Positive
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "Wireless Headphones" and 2 "USB-C Hub 7-in-1"
- **Steps:**
  1. Read the subtotal
- **Expected:** The subtotal is $131.47 ($71.99 + $59.48)
- **Requirement:** "Cart shows: name, unit price, quantity, line total, order total"
- **Regression for:** [BUG-004](bug-reports/BUG-004-discount-divides-by-1000.md)

### CART-P06 — Line total and subtotal update when the quantity changes
- **Category:** Positive
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "Wireless Headphones"
- **Steps:**
  1. Change the quantity to `3` and press Tab
- **Expected:** Without leaving the page, the line total and subtotal both change to $215.97 (3 × $71.99)
- **Requirement:** "Cart shows: name, unit price, quantity, line total, order total"
- **Regression for:** [BUG-008](bug-reports/BUG-008-cart-totals-not-updated.md), [BUG-004](bug-reports/BUG-004-discount-divides-by-1000.md)

### CART-P07 — Quantity can be increased by one
- **Category:** Positive
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Press the up arrow key once in the quantity field and press Tab
- **Expected:** The quantity is 2 and the cart count shows 2
- **Requirement:** "Increment/decrement quantity controls — minimum 1"

### CART-P08 — Quantity can be decreased by one
- **Category:** Positive
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 2 "USB-C Hub 7-in-1"
- **Steps:**
  1. Press the down arrow key once in the quantity field and press Tab
- **Expected:** The quantity is 1 and the cart count shows 1
- **Requirement:** "Increment/decrement quantity controls — minimum 1"

### CART-P09 — Removing an item leaves the other items in the cart
- **Category:** Positive
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "Wireless Headphones" and 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Remove** on "Wireless Headphones"
- **Expected:** "Wireless Headphones" is gone and "USB-C Hub 7-in-1" is still listed
- **Requirement:** "Remove individual items"

### CART-P10 — Totals update when an item is removed
- **Category:** Positive
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "Wireless Headphones" and 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Remove** on "Wireless Headphones"
- **Expected:** Without leaving the page, the heading shows "Cart Items (1)" and the subtotal is $29.74
- **Requirement:** "Cart shows: name, unit price, quantity, line total, order total"
- **Regression for:** [BUG-010](bug-reports/BUG-010-removed-item-leaves-old-total.md), [BUG-004](bug-reports/BUG-004-discount-divides-by-1000.md)

### CART-P11 — Removing the last item shows the empty cart message
- **Category:** Positive
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Remove**
- **Expected:** "Your cart is empty" is shown, with no order total
- **Requirement:** "Empty cart message: "Your cart is empty""
- **Regression for:** [BUG-010](bug-reports/BUG-010-removed-item-leaves-old-total.md)

### CART-P12 — Cart is kept while moving between pages
- **Category:** Positive
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Products**
  2. Click **Cart**
- **Expected:** "USB-C Hub 7-in-1" is still listed with quantity 1
- **Requirement:** "Cart state persists within session only"

### CART-P13 — Adding the same product twice adds up the quantity
- **Category:** Positive
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, catalog open
- **Steps:**
  1. Click **Add to Cart** on the "USB-C Hub 7-in-1" card twice
  2. Click **Cart**
- **Expected:** The cart has 2 units of "USB-C Hub 7-in-1" in total
- **Requirement:** "Add products from catalog"

### CART-N01 — Cart rejects a negative quantity
- **Category:** Negative
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Change the quantity to `-1` and press Tab
  2. Click **Products**
  3. Click **Cart**
- **Expected:** The quantity is not below 1 and no amount is negative
- **Requirement:** "Increment/decrement quantity controls — minimum 1"
- **Regression for:** [BUG-009](bug-reports/BUG-009-invalid-quantities-accepted.md)

### CART-N02 — Cart rejects a blank quantity
- **Category:** Negative
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Clear the quantity field and press Tab
  2. Click **Products**
  3. Click **Cart**
- **Expected:** The quantity is a number of at least 1 and no amount shows "NaN"
- **Requirement:** "Increment/decrement quantity controls — minimum 1"
- **Regression for:** [BUG-009](bug-reports/BUG-009-invalid-quantities-accepted.md)

### CART-N03 — Order under $10.00 is rejected
- **Category:** Negative
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with items worth $5.00
- **Steps:**
  1. Click **Proceed to Checkout**
- **Expected:** "Minimum order value is $10.00" is shown and the cart stays open
- **Requirement:** "Orders under $10.00 rejected with message: "Minimum order value is $10.00""
- **Regression for:** [BUG-016](bug-reports/BUG-016-no-minimum-order-check.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md); no product costs under $10.00, so test data is needed

### CART-N04 — Negative quantity of one product does not make another product cheaper
- **Category:** Negative
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, catalog open
- **Steps:**
  1. Click **Add to Cart** on the "Wireless Headphones" card
  2. Set the quantity on the "USB-C Hub 7-in-1" card to `-1`
  3. Click **Add to Cart** on that card
  4. Click **Cart**
- **Expected:** The subtotal is not lower than the headphones price of $71.99
- **Requirement:** "Increment/decrement quantity controls — minimum 1"
- **Regression for:** [BUG-009](bug-reports/BUG-009-invalid-quantities-accepted.md)

### CART-N05 — Cart rejects letters in the quantity field
- **Category:** Negative
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Select the quantity, type `abc` and press Tab
  2. Click **Products**
  3. Click **Cart**
- **Expected:** The quantity is a number of at least 1 and no amount shows "NaN"
- **Requirement:** "Increment/decrement quantity controls — minimum 1"
- **Regression for:** [BUG-009](bug-reports/BUG-009-invalid-quantities-accepted.md)

### CART-N06 — Emptied cart cannot be checked out
- **Category:** Negative
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Remove**
- **Expected:** There is no **Proceed to Checkout** button
- **Requirement:** Not in the requirements
- **Regression for:** [BUG-010](bug-reports/BUG-010-removed-item-leaves-old-total.md)

### CART-E01 — Quantity stops at 1 when decreased
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Press the down arrow key once in the quantity field and press Tab
- **Expected:** The quantity is still 1
- **Requirement:** "Increment/decrement quantity controls — minimum 1"
- **Regression for:** [BUG-009](bug-reports/BUG-009-invalid-quantities-accepted.md)

### CART-E02 — Cart rejects a quantity of zero
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Change the quantity to `0` and press Tab
  2. Click **Products**
  3. Click **Cart**
- **Expected:** The quantity is not below 1
- **Requirement:** "Increment/decrement quantity controls — minimum 1"
- **Regression for:** [BUG-009](bug-reports/BUG-009-invalid-quantities-accepted.md)

### CART-E03 — Cart that was never used shows the empty message
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, catalog open
- **Steps:**
  1. Click **Cart**
- **Expected:** "Your cart is empty" is shown
- **Requirement:** "Empty cart message: "Your cart is empty""

### CART-E04 — Cart is empty in a new browser session
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Close the browser completely
  2. Open the browser and go to http://localhost:3000
  3. Log in with `demo@techshop.com` / `password123`
  4. Click **Cart**
- **Expected:** "Your cart is empty" is shown
- **Requirement:** "Cart state persists within session only"

### CART-E05 — Order of $9.99 is rejected
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with items worth $9.99
- **Steps:**
  1. Click **Proceed to Checkout**
- **Expected:** "Minimum order value is $10.00" is shown and the cart stays open
- **Requirement:** "Orders under $10.00 rejected with message: "Minimum order value is $10.00""
- **Regression for:** [BUG-016](bug-reports/BUG-016-no-minimum-order-check.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md); no product costs under $10.00, so test data is needed

### CART-E06 — Order of exactly $10.00 is accepted
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with items worth $10.00
- **Steps:**
  1. Click **Proceed to Checkout**
- **Expected:** The checkout form opens
- **Requirement:** "Orders under $10.00 rejected with message: "Minimum order value is $10.00""
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md); no product costs under $10.00, so test data is needed

### CART-E07 — Cart handles a very large quantity
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Change the quantity to `999` and press Tab
- **Expected:** UNCLEAR
- **Requirement:** Not in the requirements

### CART-E08 — Cart handles a decimal quantity
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Change the quantity to `1.5` and press Tab
- **Expected:** UNCLEAR
- **Requirement:** Not in the requirements

### CART-E09 — Order total includes shipping
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Compare the subtotal, shipping and total
- **Expected:** UNCLEAR
- **Requirement:** Not in the requirements

### CART-E10 — Cart is kept after a page refresh
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Refresh the page
  2. Log in again if the login page is shown
  3. Click **Cart**
- **Expected:** UNCLEAR
- **Requirement:** "Cart state persists within session only"

### CART-R01 — Cart applies the full discount percentage (regression)
- **Category:** Regression
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "Wireless Headphones"
- **Steps:**
  1. Read the unit price, line total and subtotal
- **Expected:** All three are $71.99 (20% off $89.99)
- **Requirement:** "Cart shows: name, unit price, quantity, line total, order total"
- **Regression for:** [BUG-004](bug-reports/BUG-004-discount-divides-by-1000.md)
- **Broken app:** Fails
- **Fixed app:** Passes
- **Same behaviour as:** CART-P03, CATALOG-P04

### CART-R02 — Cart does not allow a quantity below 1 (regression)
- **Category:** Regression
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "Wireless Headphones"
- **Steps:**
  1. Change the quantity to `-1` and press Tab
  2. Click **Products**
  3. Click **Cart**
- **Expected:** The quantity is not below 1 and no amount is negative
- **Requirement:** "Increment/decrement quantity controls — minimum 1"
- **Regression for:** [BUG-009](bug-reports/BUG-009-invalid-quantities-accepted.md)
- **Broken app:** Fails
- **Fixed app:** Passes
- **Same behaviour as:** CART-N01

### CART-R03 — Order total updates when the quantity changes (regression)
- **Category:** Regression
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "Wireless Headphones"
- **Steps:**
  1. Read the order total
  2. Change the quantity to `3` and press Tab
  3. Read the order total again
- **Expected:** Without leaving the page, the order total goes up by $143.98 (2 × $71.99)
- **Requirement:** "Cart shows: name, unit price, quantity, line total, order total"
- **Regression for:** [BUG-008](bug-reports/BUG-008-cart-totals-not-updated.md), [BUG-004](bug-reports/BUG-004-discount-divides-by-1000.md)
- **Broken app:** Fails
- **Fixed app:** Passes
- **Same behaviour as:** CART-P06

**Boundaries that do not apply to Cart:** past dates and maximum length, because the only input is a number field.

**Discounts:** the cart has no discount or coupon field. Discounts are part of the product prices, so P03 to P06 and P10 check that the cart uses the correct discounted price.

## Checkout

**BLOCKER:** the **Proceed to Checkout** button does not respond ([BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)), so no other checkout case can run through the app. They stay red until it is fixed (CHECKOUT-R03).

**Valid checkout data**, used by the steps below:

| Field | Value |
|---|---|
| First Name | `Test` |
| Last Name | `User` |
| Address | `1 Test Street` |
| City | `Testville` |
| ZIP Code | `10001` |
| Email Address | `test@example.com` |
| Phone Number | `5550100123` |
| Card Number | `4111111111111111` |
| Expiry | `12/30` |
| CVV | `123` |

### CHECKOUT-P01 — Proceed to Checkout opens the checkout form
- **Category:** Positive
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
- **Expected:** The page with the heading "Checkout" opens
- **Requirement:** "Accessible via "Proceed to Checkout" button in cart"
- **Regression for:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-P02 — Checkout form has all required fields
- **Category:** Positive
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Read the field names
- **Expected:** The form has fields for First Name, Last Name, Email, Phone, Card Number, Expiry Date and CVV
- **Requirement:** "Fields: First Name, Last Name, Email, Phone, Card Number, Expiry Date, CVV"
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-P03 — Order with valid details opens the confirmation page
- **Category:** Positive
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Click **Place Order**
- **Expected:** The confirmation page opens
- **Requirement:** "Success: confirmation page with order reference, items, total"
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-P04 — Confirmation page shows an order reference
- **Category:** Positive
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Click **Place Order**
- **Expected:** An order reference is shown
- **Requirement:** "Success: confirmation page with order reference, items, total"
- **Regression for:** [BUG-014](bug-reports/BUG-014-confirmation-missing-order-details.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-P05 — Confirmation page shows the items and total
- **Category:** Positive
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Click **Place Order**
- **Expected:** "USB-C Hub 7-in-1", quantity 1, and the same total as in the cart are shown
- **Requirement:** "Success: confirmation page with order reference, items, total"
- **Regression for:** [BUG-014](bug-reports/BUG-014-confirmation-missing-order-details.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-P06 — Corrected form is accepted after a rejected attempt
- **Category:** Positive
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Change CVV to `12`
  4. Click **Place Order**
  5. Change CVV to `123`
  6. Click **Place Order**
- **Expected:** The confirmation page opens
- **Requirement:** "Success: confirmation page with order reference, items, total"
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-N01 — Checkout rejects an empty form
- **Category:** Negative
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Leave every field empty
  3. Click **Place Order**
- **Expected:** An error message is shown, the checkout page stays open and no order is placed
- **Requirement:** "All fields required — empty submission rejected"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-N02 — Checkout rejects an empty first name
- **Category:** Negative
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Clear the First Name field
  4. Click **Place Order**
- **Expected:** An error message is shown, the checkout page stays open and no order is placed
- **Requirement:** "All fields required — empty submission rejected"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-N03 — Checkout rejects an empty last name
- **Category:** Negative
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Clear the Last Name field
  4. Click **Place Order**
- **Expected:** An error message is shown, the checkout page stays open and no order is placed
- **Requirement:** "All fields required — empty submission rejected"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-N04 — Checkout rejects an empty email
- **Category:** Negative
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Clear the Email Address field
  4. Click **Place Order**
- **Expected:** An error message is shown, the checkout page stays open and no order is placed
- **Requirement:** "All fields required — empty submission rejected"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-N05 — Checkout rejects an empty phone number
- **Category:** Negative
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Clear the Phone Number field
  4. Click **Place Order**
- **Expected:** An error message is shown, the checkout page stays open and no order is placed
- **Requirement:** "All fields required — empty submission rejected"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-N06 — Checkout rejects an empty card number
- **Category:** Negative
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Clear the Card Number field
  4. Click **Place Order**
- **Expected:** An error message is shown, the checkout page stays open and no order is placed
- **Requirement:** "All fields required — empty submission rejected"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-N07 — Checkout rejects an empty expiry date
- **Category:** Negative
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Clear the Expiry field
  4. Click **Place Order**
- **Expected:** An error message is shown, the checkout page stays open and no order is placed
- **Requirement:** "All fields required — empty submission rejected"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-N08 — Checkout rejects an empty CVV
- **Category:** Negative
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Clear the CVV field
  4. Click **Place Order**
- **Expected:** An error message is shown, the checkout page stays open and no order is placed
- **Requirement:** "All fields required — empty submission rejected"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-N09 — Checkout rejects an email without an @
- **Category:** Negative
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Change Email Address to `notanemail`
  4. Click **Place Order**
- **Expected:** An error message is shown, the checkout page stays open and no order is placed
- **Requirement:** "Email: valid format"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-N10 — Checkout rejects an email without a domain
- **Category:** Negative
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Change Email Address to `test@`
  4. Click **Place Order**
- **Expected:** An error message is shown, the checkout page stays open and no order is placed
- **Requirement:** "Email: valid format"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-N11 — Checkout rejects a phone number with letters
- **Category:** Negative
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Change Phone Number to `abcdefghij`
  4. Click **Place Order**
- **Expected:** An error message is shown, the checkout page stays open and no order is placed
- **Requirement:** "Phone: 10 digits"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-N12 — Checkout rejects a card number with letters
- **Category:** Negative
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Change Card Number to `abcdabcdabcdabcd`
  4. Click **Place Order**
- **Expected:** An error message is shown, the checkout page stays open and no order is placed
- **Requirement:** "Card Number: exactly 16 digits"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-N13 — Checkout rejects an expiry date in the wrong format
- **Category:** Negative
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Change Expiry to `2030-12`
  4. Click **Place Order**
- **Expected:** An error message is shown, the checkout page stays open and no order is placed
- **Requirement:** "Expiry: MM/YY format, not in the past"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-N14 — Checkout rejects an expiry date that is not a date
- **Category:** Negative
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Change Expiry to `abc`
  4. Click **Place Order**
- **Expected:** An error message is shown, the checkout page stays open and no order is placed
- **Requirement:** "Expiry: MM/YY format, not in the past"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-N15 — Checkout rejects a CVV with letters
- **Category:** Negative
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Change CVV to `abc`
  4. Click **Place Order**
- **Expected:** An error message is shown, the checkout page stays open and no order is placed
- **Requirement:** "CVV: 3 digits"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-N16 — Checkout rejects a required field containing only spaces
- **Category:** Negative
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Change First Name to three spaces
  4. Click **Place Order**
- **Expected:** An error message is shown, the checkout page stays open and no order is placed
- **Requirement:** "All fields required — empty submission rejected"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-N17 — Checkout rejects a CVV with symbols
- **Category:** Negative
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Change CVV to `12!`
  4. Click **Place Order**
- **Expected:** An error message is shown, the checkout page stays open and no order is placed
- **Requirement:** "CVV: 3 digits"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-N18 — Checkout adds the missing slash to an expiry date
- **Category:** Negative
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Change Expiry to `1230`
  4. Read the Expiry field
  5. Click **Place Order**
- **Expected:** The field shows `12/30`, and the confirmation page opens
- **Requirement:** "Expiry: MM/YY format, not in the past"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-N19 — Checkout rejects a phone number with symbols
- **Category:** Negative
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Change Phone Number to `55501001!3`
  4. Click **Place Order**
- **Expected:** An error message is shown, the checkout page stays open and no order is placed
- **Requirement:** "Phone: 10 digits"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-E01 — Checkout rejects a card number of 15 digits
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Change Card Number to `411111111111111`
  4. Click **Place Order**
- **Expected:** An error message is shown, the checkout page stays open and no order is placed
- **Requirement:** "Card Number: exactly 16 digits"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-E02 — Checkout rejects a card number of 17 digits
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Change Card Number to `41111111111111111`
  4. Click **Place Order**
- **Expected:** An error message is shown, the checkout page stays open and no order is placed
- **Requirement:** "Card Number: exactly 16 digits"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-E03 — Checkout rejects a phone number of 9 digits
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Change Phone Number to `555010012`
  4. Click **Place Order**
- **Expected:** An error message is shown, the checkout page stays open and no order is placed
- **Requirement:** "Phone: 10 digits"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-E04 — Checkout rejects a phone number of 11 digits
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Change Phone Number to `55501001234`
  4. Click **Place Order**
- **Expected:** An error message is shown, the checkout page stays open and no order is placed
- **Requirement:** "Phone: 10 digits"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-E05 — Checkout rejects a CVV of 2 digits
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Change CVV to `12`
  4. Click **Place Order**
- **Expected:** An error message is shown, the checkout page stays open and no order is placed
- **Requirement:** "CVV: 3 digits"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-E06 — Checkout rejects a CVV of 4 digits
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Change CVV to `1234`
  4. Click **Place Order**
- **Expected:** An error message is shown, the checkout page stays open and no order is placed
- **Requirement:** "CVV: 3 digits"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-E07 — Checkout rejects a card that expired last month
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Change Expiry to last month in MM/YY format (in December 2026, `11/26`)
  4. Click **Place Order**
- **Expected:** An error message is shown, the checkout page stays open and no order is placed
- **Requirement:** "Expiry: MM/YY format, not in the past"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-E08 — Checkout accepts a card that expires this month
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Change Expiry to the current month in MM/YY format (in December 2026, `12/26`)
  4. Click **Place Order**
- **Expected:** The confirmation page opens
- **Requirement:** "Expiry: MM/YY format, not in the past"
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-E09 — Checkout rejects a card that expired years ago
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Change Expiry to `01/20`
  4. Click **Place Order**
- **Expected:** An error message is shown, the checkout page stays open and no order is placed
- **Requirement:** "Expiry: MM/YY format, not in the past"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-E10 — Checkout rejects expiry month 13
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Change Expiry to `13/30`
  4. Click **Place Order**
- **Expected:** An error message is shown, the checkout page stays open and no order is placed
- **Requirement:** "Expiry: MM/YY format, not in the past"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-E11 — Checkout rejects expiry month 00
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Change Expiry to `00/30`
  4. Click **Place Order**
- **Expected:** An error message is shown, the checkout page stays open and no order is placed
- **Requirement:** "Expiry: MM/YY format, not in the past"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-E12 — Checkout handles a card number with spaces
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Change Card Number to `4111 1111 1111 1111`
  4. Click **Place Order**
- **Expected:** UNCLEAR
- **Requirement:** "Card Number: exactly 16 digits"
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-E13 — Checkout handles a phone number with dashes
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Change Phone Number to `555-010-0123`
  4. Click **Place Order**
- **Expected:** UNCLEAR
- **Requirement:** "Phone: 10 digits"
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-E14 — Checkout handles a very long name
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Change First Name to the letter `a` 256 times
  4. Click **Place Order**
- **Expected:** UNCLEAR
- **Requirement:** Not in the requirements
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-E15 — Checkout handles an empty Address, City and ZIP Code
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Clear the Address, City and ZIP Code fields
  4. Click **Place Order**
- **Expected:** UNCLEAR
- **Requirement:** Not in the requirements
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-E16 — Card details are cleared after an order
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Click **Place Order**
  4. Click **Continue Shopping**
  5. Click **Add to Cart** on the "USB-C Hub 7-in-1" card
  6. Click **Cart**
  7. Click **Proceed to Checkout**
  8. Look at the Card Number field
- **Expected:** UNCLEAR
- **Requirement:** Not in the requirements
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-E17 — Checkout uses a quantity changed just before checkout
- **Category:** Edge
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Change the quantity to `3` and press Tab
  2. Click **Proceed to Checkout** straight away
  3. Read the Order Summary panel
- **Expected:** The panel shows 3 "USB-C Hub 7-in-1" for $89.22 (3 × $29.74), before shipping
- **Requirement:** Not in the requirements
- **Regression for:** [BUG-013](bug-reports/BUG-013-checkout-order-summary-empty.md), [BUG-004](bug-reports/BUG-004-discount-divides-by-1000.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-R01 — Checkout order summary lists the cart items and total
- **Category:** Regression
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Read the Order Summary panel
- **Expected:** "USB-C Hub 7-in-1" and the same total as in the cart are shown
- **Requirement:** Not in the requirements
- **Regression for:** [BUG-013](bug-reports/BUG-013-checkout-order-summary-empty.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-R02 — Cart is empty after an order is placed
- **Category:** Regression
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Click **Place Order**
  4. Click **Cart**
- **Expected:** "Your cart is empty" is shown and the cart count is 0
- **Requirement:** Not in the requirements
- **Regression for:** [BUG-015](bug-reports/BUG-015-cart-not-cleared-after-order.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)

### CHECKOUT-R03 — Proceed to Checkout button opens the checkout form (regression)
- **Category:** Regression
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
- **Expected:** The page with the heading "Checkout" opens
- **Requirement:** "Accessible via "Proceed to Checkout" button in cart"
- **Regression for:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md)
- **Broken app:** Fails
- **Fixed app:** Passes
- **Same behaviour as:** CHECKOUT-P01
- **Note:** **BLOCKER.** Users cannot reach checkout at all, so every other checkout case stays red until this is fixed

### CHECKOUT-R04 — Checkout rejects a card expiry date in the past (regression)
- **Category:** Regression
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Change Expiry to `01/20`
  4. Click **Place Order**
- **Expected:** An error message is shown, the checkout page stays open and no order is placed
- **Requirement:** "Expiry: MM/YY format, not in the past"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md). This test stays red until the checkout button works
- **Broken app:** Fails
- **Fixed app:** Passes
- **Same behaviour as:** CHECKOUT-E09

### CHECKOUT-R05 — Checkout rejects a CVV with letters or symbols (regression)
- **Category:** Regression
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Change CVV to `abc`
  4. Click **Place Order**
  5. Change CVV to `12!`
  6. Click **Place Order**
- **Expected:** Both attempts show an error message, the checkout page stays open and no order is placed
- **Requirement:** "CVV: 3 digits"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md). This test stays red until the checkout button works
- **Broken app:** Fails
- **Fixed app:** Passes
- **Same behaviour as:** CHECKOUT-N15, CHECKOUT-N17

### CHECKOUT-R06 — Checkout rejects a form with every field empty (regression)
- **Category:** Regression
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Leave every field empty
  3. Click **Place Order**
- **Expected:** An error message is shown, the checkout page stays open and no order is placed
- **Requirement:** "All fields required — empty submission rejected"
- **Regression for:** [BUG-012](bug-reports/BUG-012-checkout-accepts-invalid-data.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md). This test stays red until the checkout button works
- **Broken app:** Fails
- **Fixed app:** Passes
- **Same behaviour as:** CHECKOUT-N01

### CHECKOUT-R07 — Confirmation page shows an order reference number (regression)
- **Category:** Regression
- **Preconditions:** Logged in with `demo@techshop.com` / `password123`, cart open with 1 "USB-C Hub 7-in-1"
- **Steps:**
  1. Click **Proceed to Checkout**
  2. Fill in the form with the valid checkout data
  3. Click **Place Order**
- **Expected:** The confirmation page shows an order reference number
- **Requirement:** "Success: confirmation page with order reference, items, total"
- **Regression for:** [BUG-014](bug-reports/BUG-014-confirmation-missing-order-details.md)
- **Blocked by:** [BUG-011](bug-reports/BUG-011-checkout-button-does-nothing.md). This test stays red until the checkout button works
- **Broken app:** Fails
- **Fixed app:** Passes
- **Same behaviour as:** CHECKOUT-P04

**Boundaries that do not apply to Checkout:** minimum and maximum values, because there are no amount or quantity fields.

## Summary

| Feature | Positive | Negative | Edge | Regression | Total | Flagged as regressions | Blocked | Unclear |
|---|---|---|---|---|---|---|---|---|
| Login | 4 | 8 | 9 | 5 | 26 | 21 | 1 | 4 |
| Catalog | 5 | 4 | 5 | 3 | 17 | 10 | 1 | 3 |
| Cart | 13 | 6 | 10 | 3 | 32 | 18 | 3 | 4 |
| Checkout | 6 | 19 | 17 | 7 | 49 | 40 | 47 | 5 |
| **Total** | **28** | **37** | **41** | **18** | **124** | **89** | **52** | **16** |

## Known failures on the fixed app

These cases follow the requirements but also fail on `techshop/fixed-app`, because the fix there is missing or incomplete. Do not change the cases to make them pass.

| Cases | What the fixed app does wrong |
|---|---|
| CATALOG-R03, P05 | Page title is "TechShop — Tech Gadgets Online Store" |

## Gaps

**Requirements without a case:** none. All 28 requirements have at least one case. The out-of-stock rule (CATALOG-N03) and the $10.00 minimum (CART-N03, E05, E06) need test data that the app does not have.

**Unclear expected results**

| Case | Question for the product owner |
|---|---|
| LOGIN-E06 | Should `admin` work? The login page advertises it, but it is not an email address and is not in the requirements |
| LOGIN-E07 | Should Enter submit the login form? It does nothing in the broken app |
| LOGIN-E08 | Does "browser session" include new tabs? In the broken app a new tab starts logged out |
| LOGIN-R01 | Is 4.5:1 the agreed contrast standard? |
| CATALOG-E03, CART-E08 | What should happen with a decimal quantity? |
| CATALOG-E04, CART-E07 | Is there a maximum quantity? |
| CATALOG-E05 | May people browse without logging in? In the broken app the navbar and Browse as Guest both allow it. The navbar itself should be hidden (LOGIN-R05) |
| CART-E09 | Is the $4.99 shipping charge correct? Does the $10.00 minimum include it? |
| CART-E10 | Should the cart survive a refresh? The requirements say it "persists within session only", but also that it is "not persisted" |
| CHECKOUT-E12 | May a card number contain spaces? The field's example does |
| CHECKOUT-E13 | May a phone number contain dashes? The field's example does |
| CHECKOUT-E14 | Is there a maximum length for text fields? |
| CHECKOUT-E15 | Should Address, City and ZIP Code be on the form, and are they required? |
| CHECKOUT-E16 | Should the form be cleared after an order? In the broken app the card number stays filled in |

**Weak coverage**
- Twelve regression cases repeat the behaviour of another case, listed under "Same behaviour as". Automate each behaviour once and give the test both IDs.
- Email format at login: LOGIN-N06, N07 and E04 use emails that have no account, so they are rejected even if the format is never checked. The answer on LOGIN-E06 decides how to test this properly.

**Not covered by the requirements or notes**
- Error wording: the requirements give none for login or checkout, so the cases only expect "an error message". `techshop/fixed-app` has its own wording.
- Maximum length of the login fields: LOGIN-E05 only checks that a very long wrong password is rejected.
- Spaces around a valid login email, or capital letters in it: not explored, and no rule exists.
- Discounts: the requirements give no formula. CATALOG-P04 and the cart amounts assume the badge is a normal percentage, rounded to two decimals.
- USB-C Hub image: left out of CATALOG-P03, because it comes from an outside site and may fail for reasons outside TechShop.
