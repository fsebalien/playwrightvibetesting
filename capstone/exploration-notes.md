# BookNow — Exploration Notes

Explored BookNow at http://localhost:58810/ in Chrome, through the Playwright MCP browser, on 30 December 2026. The address does not show which build is served.
Expected behaviour comes from [requirements.md](requirements.md). The app's source code was not read.

Demo login: `guest@booknow.com` / `stay2026`

## Login

### Flows
1. Open http://localhost:58810/. The "Welcome Back" login form is shown.
2. Enter `guest@booknow.com` in the Email Address field.
3. Enter `stay2026` in the Password field.
4. Click **Sign In**.
5. Expect the "Available Rooms" page. The URL does not change.

Protected pages check:
1. Open the site and do not log in.
2. Click **Rooms** or **BookNow** in the navbar. Expect not to reach the rooms.

### Selectors

| Element | Locator | Notes |
|---|---|---|
| Login heading | `page.getByRole('heading', { name: 'Welcome Back' })` | Shows the user is on the login page |
| Email field | `page.getByLabel('Email Address')` | |
| Password field | `page.getByLabel('Password')` | |
| Sign In button | `page.getByRole('button', { name: 'Sign In' })` | |
| Navbar | `page.getByRole('navigation')` | |
| Rooms link | `page.getByRole('navigation').getByText('Rooms')` | Not a real link |
| Error messages | None | The app never showed one, so the wording is unknown |

### Surprises

| # | What I did | Expected | Actual | Breaks requirement |
|---|---|---|---|---|
| 1 | Typed `stay2026` in the Password field | Characters are masked | Readable on screen (`type="text"`) | "Password field must mask input characters" |
| 2 | Clicked **Sign In** with both fields empty, then with only one filled, then with only spaces | Error message, stays on login page | "Available Rooms" opened each time, no error | "Empty fields must be rejected with an error message" |
| 3 | Signed in with a wrong password, the right password in capitals, and an unknown email | Error message, stays on login page | "Available Rooms" opened each time, no error | "Failed login shows an error message and stays on the login page" |
| 4 | Signed in with `notanemail`, then `guest@` | Rejected | "Available Rooms" opened both times | "Email must be a valid format (contains @ and a domain)" |
| 5 | Opened the site without logging in | Navbar is hidden | Navbar is shown | "The top navigation bar is hidden until the user is authenticated" |
| 6 | Without logging in, clicked **Rooms**, selected a room and clicked **Book Now** | Not possible | Rooms, booking and confirmation all opened | "Protected pages (rooms, booking, confirmation) are unreachable without logging in" |
| 7 | Pressed Enter in the Password field | Form is submitted (assumption) | Nothing happened | Not in the requirements |
| 8 | Refreshed the page after logging in | Unknown | Back at the login page | Not in the requirements |

Every login attempt opens the rooms, so reaching them does not prove that a login worked.

## Available Rooms

### Flows
1. Log in. "Available Rooms" shows four cards: Deluxe Room, Superior Room, Family Suite and Penthouse Suite.
2. Check each card: name, description, image, price per night, discounted price, discount badge, availability badge and **Select Room** button.
3. Click **Select Room** on a card. The "Complete Your Booking" page opens for that room.

### Selectors
`card` = `page.locator('.room-card').filter({ hasText: 'Superior Room' })`. The cards have no role or label, so a class is needed. Recommended fix: a `data-testid` on each card.

| Element | Locator | Notes |
|---|---|---|
| Rooms heading | `page.getByRole('heading', { name: 'Available Rooms' })` | |
| Select Room button | `card.getByRole('button', { name: 'Select Room' })` | Without `card` it matches four buttons |
| Discounted price | `card.locator('.price-discounted')` | No role or label. Text looks like `$88.11/night` |
| Original price | `card.locator('.price-original')` | No role or label |
| Discount badge | `card.getByText('10% OFF')` | |
| Availability badge | `card.getByText('Available', { exact: true })` | |

### Surprises

| # | What I did | Expected | Actual | Breaks requirement |
|---|---|---|---|---|
| 1 | Worked out each discounted price (table below) | Full discount | About a tenth of the discount | "Discounted price = price × (1 − discount% / 100), shown to two decimals" |
| 2 | Looked at the Deluxe Room image | Image is shown | Broken image, with no alt text | "Each card: room name, description, image, …" |
| 3 | Read the Family Suite description | Full text | Cut off after "a spacio…" on one line | "Each card: room name, description, image, …" |
| 4 | Read the browser tab title | "BookNow — Hotel Room Booking" | "Untitled" | "Browser tab title: "BookNow — Hotel Room Booking"" |
| 5 | Looked at the "Available" badges | A positive colour (assumption) | Red text on pink, like a warning | Not in the requirements |
| 6 | Checked the image alt texts | Each describes the room (assumption) | Family Suite has an empty alt text | Not in the requirements |

| Room | Price | Badge | Expected | Actual |
|---|---|---|---|---|
| Deluxe Room | $129 | 20% | **$103.20** | $126.42 |
| Superior Room | $89 | 10% | **$80.10** | $88.11 |
| Family Suite | $199 | 15% | **$169.15** | $196.01 |
| Penthouse Suite | $299 | 5% | **$284.05** | $297.50 |

## Booking Form

### Flows
1. Log in and click **Select Room** on "Superior Room". "Complete Your Booking" opens, with a Booking Summary for that room.
2. Fill in First Name, Last Name, Email Address and Phone Number.
3. Fill in Check-in Date, Check-out Date and Number of Guests (starts at 1).
4. Expect the summary to show 3 nights and an estimated total of $240.30 (3 × $80.10).
5. Click **Book Now**. Expect the confirmation page.

Valid test data: `Test` / `User` / `test@example.com` / `+31 612 345 678` / 10 March 2027 / 13 March 2027 / `2`

### Selectors
The labels are not linked to their fields, so `getByLabel` finds nothing here. Each `id` matches one element. Recommended fix: link the labels.

| Element | Locator | Notes |
|---|---|---|
| Booking heading | `page.getByRole('heading', { name: 'Complete Your Booking' })` | |
| First Name | `page.locator('#book-fname')` | |
| Last Name | `page.locator('#book-lname')` | |
| Email Address | `page.locator('#book-email')` | |
| Phone Number | `page.locator('#book-phone')` | |
| Check-in Date | `page.locator('#book-checkin')` | Date field, fill with `2027-03-10` |
| Check-out Date | `page.locator('#book-checkout')` | Date field |
| Number of Guests | `page.locator('#book-guests')` | Number field |
| Book Now button | `page.getByRole('button', { name: 'Book Now' })` | |
| Nights | `page.locator('#summary-nights')` | No role or label |
| Estimated total | `page.locator('#summary-total')` | No role or label |
| Summary room name | `page.locator('.summary-room-name')` | No role or label |
| Error messages | None | The app never showed one, so the wording is unknown |

### Surprises
For rows 1 to 7, every other field held valid data unless stated.

| # | What I did | Expected | Actual | Breaks requirement |
|---|---|---|---|---|
| 1 | Clicked **Book Now** with every field empty, then with each field empty in turn | Per-field errors | "Booking Confirmed!" every time | "All fields required — empty submission rejected with per-field errors" |
| 2 | First name: three spaces | Rejected (assumption) | "Booking Confirmed!" | Unclear: "All fields required" |
| 3 | Email: `notanemail`, `test@` | Rejected | "Booking Confirmed!" both times | "Email: valid format" |
| 4 | Phone: `123456` (6 characters), `abcdefgh` | Rejected | "Booking Confirmed!" both times | "Phone: digits (spaces, +, -, parentheses allowed), at least 7 characters" |
| 5 | Check-out on the same day as check-in, then two days before it | Rejected | "Booking Confirmed!" both times | "Check-out date must be **after** the check-in date" |
| 6 | Guests: `0`, `-1` | Rejected | "Booking Confirmed!" both times | "Number of Guests: minimum 1" |
| 7 | Check-in in the past (1 January 2020), guests `999` and `1.5` | Unknown | "Booking Confirmed!" every time | Not in the requirements |
| 8 | Chose 10 to 13 March 2027 | Nights: 3 | Nights stays at 1 for any dates, also 3 seconds later | "Number of nights = check-out minus check-in (in days)" |
| 9 | Read the estimated total for those dates | $240.30 | Stays at $88.11, the price of one night | "Estimated total = discounted price per night × number of nights" |
| 10 | Looked at **Book Now** | Looks clickable (assumption) | Pale grey on grey (contrast about 1.2:1), so it looks disabled, but it works | Not in the requirements |
| 11 | Filled in the form, then chose another room, or booked and started again | Unknown | The earlier details are still filled in | Not in the requirements |

## Confirmation Page

### Flows
1. Complete a booking. "Booking Confirmed!" is shown.
2. Expect a reference such as `BKN-123456` and a summary of the booking.
3. Click **Browse More Rooms**. The "Available Rooms" page opens.

### Selectors

| Element | Locator | Notes |
|---|---|---|
| Confirmation heading | `page.getByRole('heading', { name: 'Booking Confirmed!' })` | |
| Browse More Rooms button | `page.getByRole('button', { name: 'Browse More Rooms' })` | |
| Booking reference | `page.getByText(/BKN-\d{6}/)` | Finds nothing: the reference is missing |
| Booking summary | None | The summary is missing |

### Surprises

| # | What I did | Expected | Actual | Breaks requirement |
|---|---|---|---|---|
| 1 | Booked with valid data and looked for the reference | `BKN-` and 6 digits | No reference | "Displays a unique booking reference in the format `BKN-` followed by 6 digits" |
| 2 | Looked for the booking summary | Guest, email, room, dates, nights and total | Only "Your reservation has been placed. Check your email for details." | "Summary: guest name, email, room, check-in, check-out, nights, total charged" |
| 3 | Read the confirmation text | No mention of an email (assumption) | Tells the guest to check their email | Not in the requirements: email notifications are out of scope |

## Requirements Compliance

| # | Area | Requirement (exact quote) | Result | Notes |
|---|---|---|---|---|
| 1 | Login | Users log in with email and password | PASS | Works, but so does anything else |
| 2 | Login | Email must be a valid format (contains @ and a domain) | FAIL | |
| 3 | Login | Password field must mask input characters | FAIL | |
| 4 | Login | Empty fields must be rejected with an error message | FAIL | |
| 5 | Login | Valid credentials: `guest@booknow.com` / `stay2026` | PASS | Accepted, but so is everything else |
| 6 | Login | Successful login redirects to the Available Rooms page | PASS | |
| 7 | Login | Failed login shows an error message and stays on the login page | FAIL | |
| 8 | Login | The top navigation bar is hidden until the user is authenticated | FAIL | |
| 9 | Login | Protected pages (rooms, booking, confirmation) are unreachable without logging in | FAIL | |
| 10 | Rooms | Grid of available rooms | PASS | 4 rooms |
| 11 | Rooms | Each card: room name, description, image, price per night, discounted price, discount badge, availability badge, and a "Select Room" button | FAIL | Deluxe Room image missing, Family Suite description cut off |
| 12 | Rooms | Discounted price = price × (1 − discount% / 100), shown to two decimals | FAIL | All 4 rooms |
| 13 | Rooms | Selecting a room opens the booking form for that room | PASS | Checked for all 4 rooms |
| 14 | Rooms | Browser tab title: "BookNow — Hotel Room Booking" | FAIL | "Untitled" |
| 15 | Booking | Reached by selecting a room | PASS | |
| 16 | Booking | Guest Details: First Name, Last Name, Email, Phone | PASS | |
| 17 | Booking | Stay Details: Check-in Date, Check-out Date, Number of Guests | PASS | |
| 18 | Booking | All fields required — empty submission rejected with per-field errors | FAIL | |
| 19 | Booking | Email: valid format | FAIL | |
| 20 | Booking | Phone: digits (spaces, +, -, parentheses allowed), at least 7 characters | FAIL | |
| 21 | Booking | Check-out date must be **after** the check-in date | FAIL | |
| 22 | Booking | Number of Guests: minimum 1 | FAIL | |
| 23 | Booking | Booking summary shows: room name, price per night, number of nights, estimated total | PASS | All shown, but the price, nights and total are wrong (12, 24, 25) |
| 24 | Booking | Number of nights = check-out minus check-in (in days) | FAIL | Always 1 |
| 25 | Booking | Estimated total = discounted price per night × number of nights | FAIL | Always the price of one night |
| 26 | Confirmation | Shown after a successful booking | PASS | Also shown after an invalid one |
| 27 | Confirmation | Displays a unique booking reference in the format `BKN-` followed by 6 digits | FAIL | |
| 28 | Confirmation | Summary: guest name, email, room, check-in, check-out, nights, total charged | FAIL | |
| 29 | Confirmation | "Browse More Rooms" returns to the Available Rooms page | PASS | |

| Area | Passed | Failed | Untestable |
|---|---|---|---|
| Login | 3 | 6 | 0 |
| Rooms | 2 | 3 | 0 |
| Booking | 4 | 7 | 0 |
| Confirmation | 2 | 2 | 0 |
| **Total** | **11** | **18** | **0** |

## Questions for the product owner
- What should the error messages say? The requirements give no wording.
- May the check-in date be in the past?
- Is there a maximum number of guests, and should `1.5` be rejected?
- Is a name of only spaces allowed?
- Should a user stay logged in after a refresh?
- Should the form be cleared after a booking, or when another room is chosen?
- Should Enter submit the login form?
