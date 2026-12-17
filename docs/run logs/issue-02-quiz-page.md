# Issue #2: Quiz page with one question

**Branch:** issue-2   **Result:** merged, label Done set by workflow 3   **Quota:** 8% (100% to 92%)

## Rough task
Make a quiz page in the quiz/ folder (HTML, CSS, JavaScript). It shows one hard-coded question with 4 answer buttons. When the player clicks one, show whether it was right or wrong.

## AI spec (workflow 1, llama3.2)
- Followed the template headings.
- Added a criterion I never wrote: "the correct answer is highlighted".
- Open question about question format (multiple choice or true/false) was unnecessary.
- Constraints were partly copied from the prompt's example ("only change the files for this page", "do not add libraries").

## Agent
- Asked setup questions before building.
- Built index.html, style.css and app.js in quiz/. git status showed only quiz/ changed.
- Checks it ran: node --check. A browser check could not run (Chrome remote debugging not active).
- Extras: A to D labels, buttons lock after the first click, styling.

## My review
- Opened the page and checked every criterion: question visible, four buttons, right/wrong shown.
- Merged before I had read workflow 3, so this PR was the first test of workflow 3's closed path. It set Done correctly.

## Findings
- First full pass, so the loop works. The agent's own check was syntax only; my test was the real one.
