# Issue #16: Colours and design

**Branch:** issue-16 (branched from issue-14)   **Result:** built [confirm merged]   **Quota:** 12% together with #17 (68% to 56%)

## Rough task
A visually appealing design with distinct border colours per category.

## AI spec
- One criterion was subjective ("colours are visually appealing and do not clash"), which cannot be checked.

## Agent, first pass
- Soft slate background, indigo buttons, category colours teal, amber, indigo, rose, violet. I did not like them.

## Correction in chat (send-back)
I asked for geography blue, science green, history red, technology yellow, and orange reserved for sports. The agent updated the colour tokens in style.css and set the category on each button and on the quiz card.

## My review
- Reading the CSS: a general .category-btn:hover rule comes after the category rules and probably turns the coloured border grey on hover (desktop only). [Fill in: fixed or left?]
- Only style.css and app.js changed.

## Findings
- A subjective criterion forced a correction loop, which cost quota. Objective criteria are cheaper.
- #17 depends on this one for its orange colour, so the merge order is 14, 16, 17.
