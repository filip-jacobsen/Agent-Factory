# Issue #3: Question bank (15 questions in a JSON file)

**Branch:** issue-3   **Result:** merged (questions visible on main after git pull)   **Quota:** 14% together with #12 (86% to 72%)

## Rough task
Store 15 questions (5 easy, 5 medium, 5 hard) in a JSON file in quiz/. The page loads them when it opens.

## Process
- First run of workflow 1 took #7 instead of #3 (newest first). After adding an ascending sort, #3 was picked correctly. I read the spec, approved it, workflow 2 set Building.
- I forgot to switch to main. The agent noticed I was on issue-7, asked whether to branch from issue-7 or main, and I chose main. It checked out main and created issue-3. #7 was not merged into main.

## Agent questions
- A static page cannot write files. Option 1: pre-create quiz/questions.json and load it with fetch (needs a local server). Option 2: a Node server that creates the file.
- I chose option 1: it matches the issue, adds no extra tool, and is the same idea as cars.json in Car-Go.

## First pass (reported done)
- Deleted and recreated quiz/, so the work from #7 was gone.
- No difficulty field, and all 15 questions were easy.
- Stray character in app.js (let hasAnswered = false;A).
- Also built score, next button and results screen (other tasks).
- Error message suggested npx serve.

## Send-back
I reviewed against the criteria and asked for: a difficulty field (5/5/5, ordered), a check of #7's merge status, the stray character removed, and the error message fixed. Second pass fixed all of it. The agent validated 5/5/5 with Node.

## My review
- Checked JSON validity, all 15 answer keys, the 5/5/5 count.
- Played all 15 questions with npx serve and with uv run python -m http.server (plain python is not on my PATH), no console errors.
- I once pasted a diff view (old and new lines mixed) by mistake. The real file was valid.

## Findings
- The agent said it was done while a main criterion was missing. The send-back step is what caught it.
- Task order matters: #3 and #7 change the same files.
