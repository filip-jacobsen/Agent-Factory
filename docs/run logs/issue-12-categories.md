# Issue #12: Multiple categories

**Branch:** issue-12 (from main)   **Result:** merged, Done [confirm]   **Quota:** 14% together with #3 (86% to 72%)

## Rough task
A quiz system with multiple categories, each with 15 questions, randomly selected.

## AI spec
- Open question: how to handle categories with fewer than 15 questions.
- The "don't mix easy and hard" rule was only in my chat message to the agent, not in the issue.

## Agent
- Changed questions.json from an array to an object keyed by category: 60 questions, 4 categories (Science, History, Geography, Technology), 5 easy, 5 medium, 5 hard each.
- Added a category screen, results screen and an in-memory best score per category (overlaps the high-score task).
- Answered the open question itself: a category with fewer questions plays what exists.
- Checks run: node --check and a count of the JSON. I played it.

## My review
- Checked all 60 answer keys: correct.
- Flagged: the Hatshepsut question says "first female pharaoh" but Sobekneferu is an option and ruled earlier. "Which country is both a continent and a nation?" is debatable. A few difficulty labels are off.
- There is no real random selection: each tier has exactly 5 questions and the quiz takes up to 5, so it only shuffles.

## Follow-up
- After this run I added state = Closed to the last node of workflow 3, so merged issues close automatically.

## Findings
- Part of the spec lived outside the issue (my chat rules).
- The data format change affects every later task that reads the file.
