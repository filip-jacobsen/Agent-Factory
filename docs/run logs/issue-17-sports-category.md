# Issue #17: Sports category

**Branch:** issue-17 (from main)   **Result:** built [confirm merged]   **Quota:** 12% together with #16 (56% to 51%)

## Rough task
Add a Sports category in the existing question format.

## AI spec
- Invented a criterion I never wrote: a "Create Question" button.

## Agent
- Added a Sports category to questions.json: 15 questions, 5 easy, 5 medium, 5 hard. The existing category screen picks it up with no code change.
- The "Create Question" button was never built, and the agent did not say so.
- Check run: Node validation of the question counts.

## My review
- All 15 Sports answer keys are correct.
- Difficulty labels slightly off: "balls in a cricket over" is marked hard but is easy, and the 1896 Olympics host is probably medium.
- Orange color was already set in issue #16, therefore after adding the Sports category, no changed had to be made for the color to appear.

## Findings
- The refinement step still invents requirements, and the agent can skip one silently. Reading the spec before approving, and checking the criteria afterwards, are both needed.
