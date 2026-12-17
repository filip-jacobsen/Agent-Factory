# Run logs
 
One file per issue that went through the factory. Items in [brackets] are for me to confirm or fill in.
 
## Overview
 
| Issue | Task | Outcome | Quota used | Sent back / stepped in |
|---|---|---|---|---|
| #2 | Quiz page with one question | Merged, Done | 8% | No |
| #3 | Question bank (JSON, 15 questions) | Merged, Done | part of 14% (with #12) | Yes, once |
| #7 | High score on start screen | First attempt abandoned, redo planned | about 6% | Wrong branch name |
| #12 | Multiple categories | Done [confirm merged] | part of 14% (with #3) | Rules given in chat |
| #14 | Points per difficulty | Built [confirm merged] | 4% | No |
| #16 | Colours and design | Built [confirm merged] | part of 12% (with #17) | Yes, colours redone in chat |
| #17 | Sports category | Built [confirm merged] | part of 12% (with #16) | No |
 
## Quota log (weekly limit, left after each step)
 
| After | Left | Used |
|---|---|---|
| Start | 100% | |
| #2 | 92% | 8% |
| #7 (abandoned) | 86% | 6% |
| #3 and #12 | 72% | 14% |
| #14 | 68% | 4% |
| #16 and #17 | 56% | 12% |
 
Total about 44% for six finished tasks and one abandoned attempt, roughly 6% per task.
Tight specs with objective criteria were cheapest (#14, 4%). Whole-app rewrites, subjective criteria and send-backs cost more.
 
## Factory-level findings
 
- **Local model:** one llama3.2 refinement call ran for over 28 minutes (CPU at 600%) and I stopped it. After restarting the Ollama container, the same step took about 35 seconds. I kept llama3.2.
- **Spec quality:** the refinement step follows the template headings, but it invents criteria (a "Create Question" button, "correct answer highlighted") and sometimes copies text from the prompt's example. Reading every spec before approving is what catches this.
- **Workflow 1 picked the wrong issue:** GitHub lists newest first, so Limit 1 took #7 instead of the oldest. Fixed with Sort by created, ascending (also in workflow 2).
- **Branch name links PR to issue:** workflow 3 reads the issue number from the branch name (issue-N). A wrong branch name relabelled the wrong issue (see #7).
- **Workflow 3 details:** the label was typed "your QA" instead of "Your QA" (fixed). The open-PR path relabels every run, so sending a task back to Approved would be overwritten. The closed path re-checks the last 5 closed PRs every run. A last step now sets the label Done and closes the issue.
- **Agent self-checks are weak:** every run only passed a syntax check (node --check) and the agent could not run a browser. I did the real testing each time.
- **Agent answers open questions itself:** it chose defaults for unclassified difficulty and for categories with fewer than 15 questions instead of asking.
- **Scope overlap:** the agent built features from other issues (score, results, start screen, best scores). Task boundaries need to be stated in the issue itself.
- **Branching:** agents sometimes branch from the previous issue branch (issue-14 from issue-12). I check the PR "Files changed" tab before merging.
- **Running mode:** workflows were run manually, step by step, to control the pace and save quota. However as the process began to work more smoothly, all 3 N8N workflows were published and thereby running on schedule triggers, each 2 minutes it would activate the workflow, so far its run 68 times, with no failures.
 
