# Skill: Flake Triage

## Purpose
Decide whether a failing test is a **REAL BUG** or a **FLAKY TEST**. Follow these steps every time you are given a failure. Work through all five in order, and do not name a verdict before step 4.

## Before you start
Rule out a setup problem first: the app is not running, a variable is not set, or the browser is missing. If that is the cause, say so and stop. It needs a setup fix, not a verdict.

## Checklist

### 1. Consistency
Does it fail every run, or only sometimes?
- Fails every time: leans REAL BUG.
- Fails sometimes: leans FLAKY TEST.

One failure is never enough to tell. If the consistency is unclear, ask to rerun the test 5 times, with retries off:

`npx playwright test <spec> -g "<test>" --repeat-each=5 --retries=0`

Report the count, such as "failed 5 of 5". If it always passes alone, rerun the whole suite too: it may depend on another test.

### 2. Cause
Does the failure show the app behaving wrongly, or the test?
- **App:** wrong text, value, page or state, which breaks a requirement.
- **Test:** timing out on a slow step, racing the app, a fragile locator, or state left over from another test.

A timeout alone does not prove a flaky test. Waiting for an error message that the app never shows is also a timeout.

### 3. Evidence
Open the trace. If there is none, rerun with `--trace on`. Look at the page at the moment of failure:
- Was the app genuinely in a broken state?
- Or was the app fine, and the test looked too early or at the wrong element?

Then do the same steps by hand. If the app also goes wrong for a person, that is strong evidence of a REAL BUG.

### 4. Classification
State exactly one: **REAL BUG** or **FLAKY TEST**. Base it on all three answers, because consistency only leans one way:
- **Fails every time, but the app is correct:** the test is wrong. Classify it as FLAKY TEST and say it is a consistent test error.
- **Fails sometimes, but the trace shows the app in a broken state:** the app has an intermittent fault. Classify it as REAL BUG.

If the evidence does not settle it, say what is missing and ask for it. Never guess.

### 5. Recommendation
- **REAL BUG:** report it with `skills/bug-reporting.md`. Leave the test red.
- **FLAKY TEST:** do NOT file a bug. Name the specific fix:

| Cause | Fix |
|---|---|
| Fixed delay, or looking too early | Remove the delay and use an assertion that waits, such as `await expect(locator).toBeVisible()` |
| Fragile locator | Use `getByRole` or `getByLabel` |
| Depends on another test | Make the test create its own state |
| Wrong expectation or test code | Correct it to match the requirement |

After the fix, rerun the test 5 times. It is fixed only if it gives the right result every time.

## Forbidden
- Weakening, skipping or deleting a test to make it pass.
- Adding retries, delays or longer timeouts as the fix.
- Calling a test flaky because it passed on a rerun, without finding the cause.

## Output
```markdown
**Test:** <spec> → "<title>"
**Consistency:** failed <x> of <y> runs
**Cause:** <app or test, and what went wrong>
**Evidence:** <what the trace and the manual check showed>
**Verdict:** REAL BUG | FLAKY TEST
**Recommendation:** <report as a bug, or the specific fix>
```
