# Issue #14: Points per difficulty

**Branch:** issue-14 (branched from issue-12, not main)   **Result:** built [confirm merged]   **Quota:** 4% (72% to 68%)

## Rough task
Easy 1 point, medium 2, hard 3. Refer to the question setup from #12.

## AI spec
- Clear and small. Open question: what to do with a question that has no difficulty.

## Agent
- Added a points table (easy 1, medium 2, hard 3) with a default of 1 for unclassified questions. It chose that default itself instead of asking.
- Added a difficulty badge on each question (not requested), showing "Correct! +N pts", and results out of 30.
- Changed only app.js, index.html and style.css. questions.json untouched.
- Checks run: node --check only.

## My review
- Code read: scores 1, 2 and 3 and the maximum of 30 are correct.
- [Fill in: play-test result, PR Files changed shows only the points changes?]

## Findings
- Cheapest task of the run: tight spec, objective criteria, no send-back.
- The agent branched from the previous issue branch, so I check the PR diff before merging.
