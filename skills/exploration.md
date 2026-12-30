# Skill: Exploration

## Purpose
Walk through an app the way a user would and write down how it behaves, so the notes can be used to design test cases. Follow these rules every time you are asked to explore an app or a feature.

## Before you start
1. Get the app's URL and its requirements. If either is missing, ask for it. If there are no requirements, say so in the notes and mark every expectation as an assumption.
2. Read the requirements and list every in-scope rule. Each one must end up with a result.
3. Read any existing exploration notes and bug reports for the app, so you add to them instead of repeating them.
4. Open the app in the Playwright MCP browser, in a clean session. If it does not load, stop and say so.
5. Find out which version or build you are exploring. If the app does not show it, ask, and write "version not confirmed" in the notes until you know.

## Process
Do these steps in order, without waiting for a new prompt between them. If you were asked for one feature only, do them for that feature and its requirements.

1. **Plan.** List the areas in the requirements, in the order a user meets them. Login comes first if the app has one. Include anything you were asked to pay attention to.
2. **Explore one area**, following the rules below.
3. **Save that area** to the notes file: its Flows, Selectors and Surprises. Do this before you open the next area, so nothing is lost if the session stops.
4. **Repeat steps 2 and 3** until every area is saved.
5. **Check coverage.** Read the requirements and the saved notes again, and go through them requirement by requirement. List every one that has not been checked, explore it now and add what you find to its area.
6. **Check compliance.** Give every requirement a result in the compliance table, and tag every surprise with the requirement it breaks.
7. **Summarise.** Fill in the coverage summary, do the final check, then report back.

## Rules

### Observe only
- Do not fix anything, write tests or file bugs.
- Use the app through its pages, like a user. Do not read its source code to look for bugs.
- If a bug blocks the way, record it first. You may then go around it, such as from the browser console, but mark everything found that way as "reached by a workaround".

### Every step
For each step, record four things:
- **Did:** the exact action and the exact data.
- **Saw:** the exact text, values and page. Not a guess about the cause.
- **Expected:** what the requirement says. If there is no rule, write "Not in the requirements".
- **Match:** yes or no.

Never write that something works without having seen it.

### What to try
Cover each area of the app in the order a user meets it. In each one, try:
- **The normal flow** with valid data, from start to end.
- **Empty fields:** all of them together, then each required field on its own.
- **Wrong values and bad formats** for every field that has a rule.
- **Limits:** zero, below the minimum, above the maximum and dates in the wrong order, wherever they apply.
- **Calculations:** work out prices, totals and counts yourself from the requirement, then compare.
- **Protected pages:** try to reach them without logging in.
- **Leaving and returning:** go to another page and back, and refresh.

Change one thing at a time and keep the other fields valid, so you know what caused the result.

### What to watch
- Password fields: are the characters masked?
- After a rejected form: is an error shown, and did the user stay on the page?
- Values that should change after an action: did they, without reloading?
- The browser tab title, missing images, cut-off text and console errors.

### Mismatches
- Repeat a mismatch in a clean session before recording it. If it happens only sometimes, say how often.
- If the requirements are unclear or contradict each other, do not decide. Add it to the questions for the product owner.

### Selectors
- Record a locator for every element a test will need, following the locator rules in `skills/test-authoring.md`.
- Check that each one matches exactly one element. If it does not, say so.

### Secrets
- Use only demo or test credentials. Never write real ones in the notes.

## Output
Save the notes as `exploration-notes.md` in the same folder as the app's requirements file, unless told otherwise. If the file already holds notes for this app, add to it. Never overwrite another app's notes.

```markdown
# <App> — Exploration Notes

Explored <version or folder> at <URL> in <browser> on <date>.
Expected behaviour comes from <link to the requirements>.

## <Area>

### Flows
1. <step, with exact names and data, and what is expected>

### Selectors
| Element | Locator | Notes |
|---|---|---|

### Surprises
| # | What I did | Expected | Actual | Breaks requirement |
|---|---|---|---|---|

## Requirements Compliance
| # | Area | Requirement (exact quote) | Result | Notes |
|---|---|---|---|---|

## Coverage Summary
| Area | Requirements | Checked | Passed | Failed | Untestable |
|---|---|---|---|---|---|

## Questions for the product owner
- <question>
```

- **Result** is PASS, FAIL or UNTESTABLE. UNTESTABLE needs a reason, such as the bug that blocks it.
- **Notes** say what proved the result, for a PASS as well as a FAIL.
- **Breaks requirement** is the exact quote, or "Not in the requirements".

Then report back briefly: the coverage summary, which gaps the coverage check found, the most serious surprises, and anything that blocked you.

## Final check
Do not deliver until every answer is yes:
- Does every in-scope requirement have a result, and do the coverage totals add up?
- Does the notes file have a section for every area in the plan?
- Was every form tried with valid, empty and invalid data?
- Does every surprise say exactly what was done, expected and seen?
- Was every surprise repeated in a clean session?
- Could someone write test cases from these notes without opening the app?
- Are the app's code and tests unchanged?
