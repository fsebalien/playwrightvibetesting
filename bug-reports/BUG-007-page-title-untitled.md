# BUG-007 — Browser tab title is "Untitled" instead of "TechShop — Products"

**Environment:** TechShop broken-app (commit 6cb966a) · Chrome 159.0.8154.113 · macOS 14.5 · http://localhost:3000
**Severity:** Low
**Caught by:** Exploratory testing (no automated test yet)
**Reproduced:** 28 December 2026, in a clean browser session

## Steps to reproduce
1. Open http://localhost:3000
2. Log in with `demo@techshop.com` / `password123`
3. Read the browser tab title

## Expected result
The tab title is "TechShop — Products".

## Actual result
The tab title is "Untitled", on the login page as well.

## Severity justification
Low — Cosmetic, with no effect on shopping.

## Requirement violated
> Page title: "TechShop — Products"

## Evidence
- `document.title` returned `Untitled` on both the login and products pages (the tab is not visible in page screenshots)

## Technical notes
`index.html:4`: `<title>Untitled</title>`.
