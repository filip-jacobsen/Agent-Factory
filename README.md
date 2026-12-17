# Agent Factory

A small software factory built with n8n, GitHub Issues and a coding agent. A rough idea becomes a reviewed pull request, and a human approves every important step.

**Level reached:** Basic A (manual factory). The coding agent is started by hand with the approved spec. There is no runner yet.

## How a task moves

Each task is a GitHub issue, and its label is its state.

| Label | Set by | What happens |
|---|---|---|
| Ideas | me | I write a rough task |
| Refining | n8n (workflow 1) | The AI step rewrites it using the spec template |
| Ready for approval | n8n (workflow 1) | The spec is posted as a comment, and I read it |
| Approved | **only me** | I accept the spec |
| Building | n8n (workflow 2) | I start the coding agent by hand on branch `issue-N` |
| Your QA | n8n (workflow 3) | A pull request is open, and I review and test it |
| Done | n8n (workflow 3) | The PR is merged, and the issue is closed |

The AI advises and never approves. Merging is always my decision.

## Architecture

```mermaid
flowchart LR
  You([Me]) -->|write issue, approve spec, merge PR| GH[(GitHub: issues, labels, PRs)]
  N8N[n8n: 3 workflows] <-->|poll issues, set labels, post comments| GH
  N8N -->|rough task + prompt| AI[AI step: llama3.2 via Ollama]
  AI -->|specification| N8N
  You -->|start by hand with the spec| Agent[Coding agent: Gemini in VS Code]
  Agent -->|branch issue-N + pull request| GH
```

## Repository layout

| Folder | Contents |
|---|---|
| `n8n/` | The three workflows as JSON (import in n8n with Import from file) |
| `prompts/refine.md` | The system prompt of the AI step |
| `docs/spec-template.md` | The specification template |
| `docs/run-logs/` | One log per task: what happened, questions, send-backs, quota |
| `quiz/` | What the factory builds (a trivia quiz in plain HTML, CSS and JavaScript) |

## The workflows

| Workflow | Trigger | What it does |
|---|---|---|
| `01-refine.json` | Schedule | Takes the oldest `Ideas` issue, sets `Refining`, asks the AI for a spec, posts it as a comment, sets `Ready for approval` |
| `02-start-task.json` | Schedule | Takes the oldest `Approved` issue written by me, sets `Building` |
| `03-track-pull-requests.json` | Schedule | Open PR: sets `Your QA`. Merged PR: sets `Done` and closes the issue. The issue is found from the branch name `issue-N`. |
all 3 workflows were ran manually to begin with, to test each workflows process in a controlled environment, after a few mishaps, everything started running smooth and I was able to add a schedule trigger to each workflow, automating the process.

## Tasks run through the factory

| Issue | Task | Pull request | Outcome |
|---|---|---|---|
| #2 | Quiz page with one question | [link](https://github.com/filip-jacobsen/Agent-Factory/pull/8) | Merged |
| #3 | Question bank in JSON | [link](https://github.com/filip-jacobsen/Agent-Factory/pull/11) | Merged after one send-back |
| #7 | Keep track of highscore | [link](https://github.com/filip-jacobsen/Agent-Factory/pull/10) | Merged after one send-back |
| #12 | Categories | [link](https://github.com/filip-jacobsen/Agent-Factory/pull/13) | Merged |
| #14 | Points per difficulty | [link](https://github.com/filip-jacobsen/Agent-Factory/pull/15) | Merged |
| #16 | Colours and design | [link](https://github.com/filip-jacobsen/Agent-Factory/pull/18) | Merged after one send-back |
| #17 | Sports category | [link](https://github.com/filip-jacobsen/Agent-Factory/pull/19) | Merged |

#7 (high score) was abandoned after a wrong branch name. See `docs/run-logs/`.

## Control and safety

- The agent works only on its own branch `issue-N`, and never on `main`.
- It builds only from a spec I approved.
- Only I set `Approved` and only I merge.
- The workflows only use issues I created (creator filter).
- The GitHub token is fine-grained, limited to this one repository, and no tokens are committed.
- Limit: in Basic A the agent runs on my machine with my rights.

## Known limits

- No runner, so the agent is started by hand.
- Workflow 2 does not check that nothing else is already `Building`.
- Workflow 3 relabels an open PR on every run, so sending a task back needs care.
- The agent checks only syntax and cannot test in a browser, so I test every result.
- The AI step sometimes invents criteria, so I read every spec before approving.
