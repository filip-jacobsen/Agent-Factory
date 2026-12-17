# Issue #7: High score on the start screen (first attempt, abandoned)

**Branch:** issue-3 by mistake (should have been issue-7)   **Result:** not merged, redo planned on top of #3   **Quota:** about 6% (92% to 86%)

## Rough task
Keep track of the user's high score and show it on the start screen, updating after each quiz.

## Process
- Workflow 1 picked #7 first, not #3, because GitHub lists newest issues first and the limit was 1. I went along with it to see the rest of the loop. Workflows 2 and 3 ran on it.
- The AI spec's open question asked about a "Quiz 1: 100" display. I did not mean that.

## Agent
- Asked 3 follow-up questions (scoring, replay button, memory or database). I picked the simplest options each time to save quota.
- Built a start screen, an in-memory high score, a Start Quiz button and Play Again. Scoring was 1 for correct and 0 for wrong, invented because no scoring task existed.
- Only a syntax check was run. I tested it in the browser.

## The branch mix-up
- I told the agent to use branch issue-3, but the approved issue was #7. Workflow 3 reads the issue number from the branch, so it set #3 to Your QA while #7 stayed on Building.
- Fix: rename the branch to issue-7 and open the PR from there.

## Outcome
- #3 was built on main without #7 merged, so the two PRs changed the same files. I decided to merge #3 first and redo #7 as "Needs #3" on top of the new code.
- The pull request for #7 was manually closed so I could start working on a new issue.

## Findings
- The scope grew from my answers to the agent's questions, not from the agent alone.
- Naming the branch by hand is fragile. The number must come from the issue I approved.
