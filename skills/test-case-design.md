# Skill: Test Case Design

## Purpose
Turn a feature and its exploration notes into a complete test matrix. Follow these rules every time you are asked to design test cases.

## Before you start
1. Read the exploration notes for the feature: its flows, selectors and surprises.
2. Read the requirements, if the project has them.
3. Read any existing test cases and bug reports for the feature, so you continue the ID numbering and do not write duplicates.
4. If there are no exploration notes for the feature, stop and say so. Do not fill the gap with guesses.

## Rules

### Coverage
- Every feature MUST have cases in all three categories:
  - **Positive:** the feature works as intended with valid input.
  - **Negative:** invalid input is rejected. Cover empty fields (each required field on its own, and all together), wrong values and bad formats.
  - **Edge:** boundaries. Cover min and max, zero, just below the minimum, just above the maximum, past dates and max length, wherever they apply.
- If a category or boundary does not apply, say so and give the reason. Never leave it out silently.
- Every requirement for the feature MUST have at least one case. List any requirement that has none, with the reason.
- Test one behaviour per case.

### Source of truth
- Take steps, labels, messages and test data from the exploration notes. Never invent fields, buttons, limits or error messages.
- Take expected results from the requirements, NOT from what the app does today. If the app is wrong, the expected result is still the correct behaviour.
- If the notes and requirements do not say what should happen, write `Expected: UNCLEAR` and add the question to the gaps list.

### Titles
- Describe the behaviour, so a reader knows what is verified without reading the steps.
- Write "Login rejects empty password". Do not write "Test login" or "Click Sign In".

### Known bugs
- Flag EVERY known bug in the feature as a planned regression case. Known bugs are the filed bug reports and the entries under Surprises that break a requirement.
- A regression case asserts the CORRECT behaviour, so it fails now and passes once the bug is fixed.
- If a positive, negative or edge case already covers the bug, flag that case. Do not write a second one.
- If a bug stops a case from running, keep the case and fill in **Blocked by**.

## Format
Use this structure for every case:

```markdown
### <FEATURE>-<P|N|E|R><nn> — <title>
- **Category:** Positive | Negative | Edge | Regression
- **Preconditions:** <state needed before step 1>
- **Steps:**
  1. <one action, with exact test data>
- **Expected:** <one observable result: text, value, state or page>
- **Requirement:** "<exact quote>" or "Not in the requirements"
- **Regression for:** <bug ID or short description> (known bugs only)
- **Blocked by:** <bug ID or short description> (blocked cases only)
```

- IDs use the category letter and a two-digit number, for example `LOGIN-N02`. Never reuse or renumber an existing ID.
- Use `R` only for a bug that no other case covers.
- Every case must run on its own. Never rely on another case having run first.

## Output
1. The cases, grouped by feature, in the order Positive, Negative, Edge, Regression.
2. A summary table: feature, number of cases per category, number flagged as regressions, number blocked.
3. A gaps list: requirements without a case, unclear expected results, and anything the notes do not cover.

Do not write test code.

## Final check
Do not deliver the matrix until every answer is yes:
- Does every feature have positive, negative and edge cases, or a stated reason why not?
- Does every requirement have a case or an entry in the gaps list?
- Is every known bug flagged as a regression?
- Does every expected result come from the requirements, or say UNCLEAR?
- Could someone who has never seen the app follow the steps exactly?
