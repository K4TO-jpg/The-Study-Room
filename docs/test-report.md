# Test report

**Written by:** Cato

What you learned by watching people use your site. It is read by whoever decides whether the site can
go live, and later by whoever improves it.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

The report grows in two rounds. In the first round, one person does your primary task, and you fix the
most important problem you saw. In the second round, a person does the same task again after your
change, and you write the release check.

## What was tested, and how

<table width="100%"><tr></tr><tr><td>

**Guidance.** One task and one person are enough for the first round. Read the task to the person
in the same words you write here. Name nobody: write "a fellow learner" or "a family member". With
nobody to ask, do the task yourself in a private window, and write that nobody else was watched. The
person uses made-up details. Write the date with its year, like 6 May 2026.

**Example:** Task: "Reserve one seat for the author talk on Thursday. Use made-up details." Who took
part: one fellow learner, who had never seen our site. Success: she reserves the seat without help.
Version of the site: the live site. Device and browser: her own phone and its browser. Place: the
library. Date of the test: 6 May 2026.

</td></tr></table>

- **Task:** "Book a study place at The Study Room for an available time slot. Use made-up personal details."
- **Who took part:** Not tested yet. We plan to invite a fellow student outside our team who has not seen the website before.
- **Success:** The participant selects an available time slot, enters the required reservation details and successfully completes the booking without assistance. The participant reaches the confirmation page and the reservation is saved.
- **Version of the site:** Not tested yet. The test will take place on the team's live website.
- **Device and browser:** Not yet confirmed.
- **Place:** Not yet confirmed.
- **Date of the test:** Not tested yet.

### Planned informational task

- **Task:** "You want to study at The Study Room during the exam period. Find out where it is located, when it is open and what facilities are available."
- **Success:** The participant finds the requested information without assistance and can explain where and when they can study.
- **Status:** Not tested yet. This task will be tested during the final release check.

### Planned testing method

- Ask the participant to complete the task without giving instructions about which buttons or pages to use.
- Observe where the participant hesitates, makes mistakes or asks for help.
- Record observations separately from interpretations and uncertainties.
- Ask what was clear, what was confusing and what could be improved.
- Use fictional personal details for reservations.

## What we saw

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per finding, with at least one row. Keep three things apart: what you
**saw** the person do (behaviour), what you **think** it means (interpretation), and what you are
**not sure** of (uncertainty).

**Example of one row:** Saw: she stopped at "3 places left" and asked whether a child needs a place
of its own. Think: "places" does not say that each person needs one. Not sure: whether other people
would ask; we watched one person.

</td></tr></table>

| # | Behaviour (what you saw) | Interpretation (what you think it means) | Uncertainty (what you are not sure of) |
|---|---|---|---|
| 1 | Not tested yet. | No interpretation available yet. | No observations have been collected yet. |

## What we changed, and the retest

<table width="100%"><tr></tr><tr><td>

**Guidance.** For each finding, say whether you fixed it, and why. For each fix, say what you
changed and name the pull request that made the change by its number, for example #21. That pull
request changes the site's code and is merged after the test. Copy the four lines below for each
further finding.

In the second round, add a line that starts with **Retest:** and gives the date, who tried the same
task again, and what happened.

**Example:** "Places" was unclear. Fixed in pull request #21: each event now says "3 seats left, one
per person". Retest on 13 May 2026 with a second fellow learner: he reserved two seats for himself
and a child without asking.

</td></tr></table>

- **Finding:** Not tested yet. No findings have been recorded.
- **Fixed or not fixed:** Not applicable yet because the usability test has not taken place.
- **What we changed:** No changes based on usability testing have been made yet.
- **Pull request:** Not available yet.
- **Retest:** Not run yet. The same task will be tested again after the improvements have been implemented.

## The release check

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the release check before the site goes live. The three lines below are enough.
Do both of your user tasks on one device and browser, then with the keyboard only and at phone
width. The decision is one of three: release, release with a named follow-up, or hold. In the first
round, write "Not run yet" on each line.

**Example:** Device and browser: a laptop with Chrome and a phone with its own browser. Keyboard only
and phone width: both tasks completed; the focus ring on the "Reserve my seat" button was hard to
see, and we fixed it. Decision: release, with one follow-up: a test with a screen reader on a phone.

</td></tr></table>

- **Device and browser:** Not run yet.
- **What we found with the keyboard only, and at phone width:** Not run yet.
- **Our decision:** Not run yet.

### Preliminary local accessibility checks
- **Date:** 27 December 2026.
- **Tested by:** Cato, Design & Accessibility lead.
- **Environment:** Local development website, using Google Chrome on a MacBook.
- **Keyboard navigation:** The skip-to-main-content link works. Navigation links and buttons can be reached and activated using the keyboard. Focus indicators are clearly visible.
- **Mobile layout:** The homepage, study room overview and study room detail page were visually checked at 390 px. Text remains readable, images are displayed below the introductory text and no clipped content was observed.
- **Automated checks:** Lint, typecheck and all 18 automated tests passed.

These preliminary checks do not replace the final usability test or release check on the live website.

## Not tested yet

<table width="100%"><tr></tr><tr><td>

**Guidance.** Say what remains untested, which conditions you did not test, and what could go wrong
because of it. One or two rows are enough.

**Example:** A screen reader on a phone: a user who relies on one may not hear that an event is full.

</td></tr></table>

| Not tested | What could go wrong because of it |
|---|---|
| The complete booking and informational tasks on the live website. | Students may experience difficulties completing a reservation or finding the information they need. |
| Keyboard-only completion of both user tasks, final mobile testing and screen reader accessibility. | Some controls or feedback messages may be inaccessible to users who rely on assistive technology. |
