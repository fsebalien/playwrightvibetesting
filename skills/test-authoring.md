# Skill: Test Authoring

## Purpose
Turn test cases into Playwright tests to a consistent standard. Follow these rules every time you are asked to write or change tests.

## Before you start
1. Read the test cases for the feature. If there are none, stop and say so.
2. Read the exploration notes for selectors and known bugs.
3. Read the existing fixtures, page objects and `playwright.config.ts`. Reuse what is there before adding anything.

## Rules

### Test cases
- Write one test per test case, with the ID and title from the case: `test('LOGIN-N03: Login rejects empty password', ...)`.
- Do not automate a case whose expected result is `UNCLEAR`. List it in your report instead.
- Assert the expected result from the case, even when the app has a known bug. That test MUST fail until the bug is fixed. Never change an assertion to make it pass.
- If a bug blocks a test, write the full flow anyway and mark it with one comment: `// Blocked by BUG-011`. Never fake, bypass or silently skip the blocked step.

### Locators
- Use the first of these that works: `getByRole`, `getByLabel`, `getByPlaceholder`, `getByText`, `getByTestId`.
- Never use structural CSS or XPath: no descendant chains, no `nth-child`, no layout classes.
- Every locator MUST match exactly one element. If several match, narrow it with a parent or `filter()`. Do not use `first()`, `last()` or `nth()` to hide the problem.
- If none of these work, use one stable `id` or class, and recommend a fix in your report: a linked label, a role or a `data-testid`. Name the element and the exact change.
- Never find a field by example text in its placeholder, such as `John`, `123` or `MM/YY`, even if the exploration notes suggest it. Example text can be reworded at any time, and the test then breaks although the field still works. Use `getByPlaceholder` only when the placeholder names the field, such as `Search products`. If the label is not linked to the field:
  1. Find the field by its stable `id`, and recommend linking the label.
  2. In the test case that checks which fields the form has, also assert that each visible label is shown. An `id` does not prove what the user sees.

### Assertions
- Every test MUST assert the real outcome: a state, a value or what is visible.
- Before keeping an assertion, ask: "Would this still pass if the feature were broken?" If yes, replace it.
- For rejected input, assert BOTH that the error is shown and that the user did not move on.
- Assert exact values for prices, totals and counts. Work out the expected value from the requirement, never copy it from the app.
- Use web-first assertions with `await`, such as `await expect(locator).toHaveText('$71.99')`. Do not read a value first and compare it afterwards.

### Structure
- One spec file per feature area: `tests/login.spec.ts`, `tests/cart.spec.ts`, `tests/checkout.spec.ts`.
- One light page object per area, in `tests/pages/`, such as `LoginPage.ts`. It holds locators and actions only.
- Specs contain no locators. Page objects contain no assertions.
- Use `baseURL` and relative paths such as `page.goto('/')`. Never write the full URL in a test.

### Fixtures
- Shared setup such as login goes in `tests/fixtures.ts`. Never copy it into a test.
- Specs import `test` and `expect` from the fixtures file.
- Login tests start logged out and do not use the login fixture.

### Isolation
- Every test MUST pass or fail the same way alone, in any order and in parallel.
- Every test creates the state it needs. Never rely on another test, and never share changing variables between tests.

### Secrets
- Valid credentials come from `process.env.TEST_EMAIL` and `process.env.TEST_PASSWORD`. If either is missing, fail with a clear message.
- Never write real credentials in a spec, page object, fixture or config, and never log them.
- Keep `.env` out of git. List the variable names, without real passwords, in `.env.example`.
- Made-up invalid values, such as `wrongpassword`, may be written in the test.

## Forbidden
- Manual waits: `waitForTimeout`, `sleep` or any fixed delay. Rely on auto-waiting.
- Hardcoded secrets.
- Assertions on values that never change, such as a static heading that is there whether or not the feature works.
- `force: true`, or a `try/catch` that hides a failure.
- `test.only`, or `test.skip` without a stated reason.
- Longer timeouts or retries to get a test to pass.

## Output
1. The spec, plus any new or changed page objects and fixtures.
2. The result of running the spec. Never say a test passes without having run it.
3. A short report:
   - passed and failed tests, with the bug ID behind each expected failure
   - any failure that no known bug explains
   - cases not automated, and why
   - locator fixes to recommend

## Final check
Do not deliver until every answer is yes:
- Does every test case have a test, or a reason in the report?
- Would every test fail if its feature broke?
- Is every locator role or label based, or listed as a recommended fix?
- Would every locator still work if the example text in the fields were reworded?
- Is there no login code, credential or manual wait in any spec?
- Does each test give the same result when run alone?
