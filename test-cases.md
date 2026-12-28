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

### LOGIN-R01 — "Browse as Guest" button text is easy to read
- **Category:** Regression
- **Preconditions:** Login page open at http://localhost:3000, not logged in
- **Steps:**
  1. Compare the **Browse as Guest** text colour with the button background
- **Expected:** UNCLEAR (BUG-017 proposes a contrast ratio of at least 4.5:1)
- **Requirement:** Not in the requirements
- **Regression for:** [BUG-017](bug-reports/BUG-017-guest-button-low-contrast.md)

**Boundaries that do not apply to Login:** past dates and minimum/maximum values, because there are no date or number fields. Zero length is covered by N01 to N03.

## Summary

| Feature | Positive | Negative | Edge | Regression | Total | Flagged as regressions | Blocked |
|---|---|---|---|---|---|---|---|
| Login | 3 | 7 | 8 | 1 | 19 | 15 | 0 |

## Gaps

**Requirements without a case**
- Login: none. All 8 requirements are covered.

**Unclear expected results**
- LOGIN-E06: should `admin` work? The login page advertises it, but it is not an email address and is not in the requirements.
- LOGIN-E07: should Enter submit the form? It does nothing in the broken app.
- LOGIN-E08: does "browser session" include new tabs? In the broken app a new tab starts logged out.
- LOGIN-R01: is 4.5:1 the agreed contrast standard?

**Not covered by the requirements or notes**
- Login error wording: the requirements give none, so the cases only expect "an error message". `techshop/fixed-app` uses "Invalid username or password", "Username is required." and "Password is required."
- Maximum length of the login fields: no limit is stated. LOGIN-E05 only checks that a very long wrong password is rejected.
- Spaces around a valid email, or capital letters in it: not explored, and no rule exists.
- Access without logging in: Browse as Guest and the navbar both open the shop. The requirements do not say whether this is allowed.
