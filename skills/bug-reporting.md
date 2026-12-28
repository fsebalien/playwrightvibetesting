# Skill: Bug Reporting

## Purpose
Turn a failing test and its trace into a bug report a developer can act on without asking questions. Follow these rules every time you are asked to report a bug.

## Before you write
1. **Confirm it is real.** Rerun the test. If it does not fail the same way every time, stop: it may be a flaky test, not a bug.
2. **Get the trace.** If there is none, rerun with `npx playwright test <spec> -g "<test>" --trace on`. Read the error, the steps and the page state at the moment of failure.
3. **Reproduce it by hand** in a clean browser session, using only the steps you plan to write.
4. **Check the existing reports.** If the bug is already filed, add the new evidence there. Do not file a duplicate.
5. **Group by cause.** Several tests failing for one cause are ONE bug. List every test that caught it.

## Rules

### Title
- Say what goes wrong and where, in terms of behaviour.
- Write "Proceed to Checkout button does not respond to click". Do not write "Checkout broken".

### Environment
- Always give the app version or build (such as broken or fixed, plus the commit), the browser with its version, and the URL.

### Steps to reproduce
- Number them, with one action per step.
- Start from opening the app. Include exact test data and the exact button and field names.
- Write what a person does, not test code.
- If a step needs a workaround, such as the browser console, say so and say why.
- Refer to passwords and tokens by variable name, such as `TEST_PASSWORD`. Never write real ones.

### Expected and actual results
- Keep them as two SEPARATE fields. Never combine them in one sentence.
- **Expected** comes from the requirements. Quote the rule. If there is no rule, say so and give the reason for your expectation.
- **Actual** is only what was observed: exact text, values and page. No guesses about the cause.

### Severity
Choose one and justify it in one line, based on the effect on users:

| Severity | Use when |
|---|---|
| **Critical** | Data loss, a security hole, wrong charges, or a core flow is impossible |
| **High** | A key feature is broken, but there is a workaround |
| **Medium** | The feature works, but incorrectly or confusingly |
| **Low** | Cosmetic, with no effect on function |

### Evidence
- Reference the Playwright trace and a screenshot of the failure by path, and check that both files exist.
- `test-results/` is cleared on every run, so copy the evidence next to the report first.
- A trace records everything typed and every network request. Before sharing one, check it for real passwords, tokens and personal data.
- If a piece of evidence is missing, say so. Never reference a file that does not exist.

### Cause
- Name a cause only if you found it in the code, with the file and line. Otherwise leave the field out.

## Format
Save each bug as its own file, `bug-reports/BUG-<nnn>-<short-name>.md`, using the next free number:

```markdown
# BUG-<nnn> — <title>

**Environment:** <app version> · <browser and version> · <URL>
**Severity:** <level> — <one-line justification>
**Caught by:** `<spec file>` → "<test title>"

## Steps to reproduce
1. <action>

## Expected result
<correct behaviour>

## Actual result
<observed behaviour>

## Requirement violated
"<exact quote>" or "Not in the requirements"

## Evidence
- Trace: <path>
- Screenshot: <path>

## Cause
<file:line and explanation> (only if confirmed)
```

## Final check
Ask: **"Could a developer reproduce this from the steps alone?"** If not, the report is not done.

Then confirm:
- Does the bug fail every time?
- Is the title clear without opening the report?
- Are expected and actual separate, and does expected come from the requirements?
- Is the severity justified?
- Does every evidence file exist, with no secrets in it?

Do not file the report in an issue tracker. Hand it over for review first.
