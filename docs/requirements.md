# Requirements

Written by: Cato, Luka and Kato

What the site must do, written so that someone else can check it. Each requirement expresses a need of
your users, and has a check that passes or fails on the live site. Add a row per requirement.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per requirement. Cover both of your user tasks first, then accessibility,
privacy and speed. The five columns:
- **Id:** R1, R2 and so on. A number is never used again.
- **Requirement:** who can do what, under which condition. It names no product.
- **Serves:** the task or the need behind it, in the words of the user or the organisation, with
  the evidence it rests on, or how you will collect it.
- **Check:** the page, the action and the exact result on the live site, so that another person can
  run the check without asking you.
- **Result:** "passed" with the date you checked it on the live site, or "not yet" with what is
  missing, for example "not yet: not built".

A requirement says what the site must do. Ask of each line: can the same outcome be reached in a
different way? "A user can see which events are full" is a requirement, because a "Full" label and
"0 seats left" both reach it. "A red Full label on the button" is one way of building it.

**Example of one row:** R1. Requirement: a user can reserve one seat at an event that still has
seats, with a name and an e-mail address, and sees a confirmation that says the reservation is
saved. Serves: reserving a seat; the events coordinator needs to know before each event how many
people are coming. Check: on `/events`, open "Meet the author" and reserve a seat with made-up
details: the confirmation says the reservation is saved, and the reservation is listed in `/admin`.
Result: not yet: the reservation is listed in `/admin`, but the confirmation does not say that it
is saved.

</td></tr></table>

| Id | Requirement | Serves | Check | Result |
| --- | --- | --- | --- | --- |
| R1 | A student can view the available dates and time slots and select a time slot with available capacity. | Students need to know when they can reserve a study place. | On `/booking`, check that the available dates and time slots are displayed. Select a time slot with available capacity and continue to the reservation form. | not yet: not built |
| R2 | A student can reserve a study place in a time slot with available capacity by entering their name, e-mail address and student number, and receives confirmation that the reservation was saved. | Students need to secure a study place, and the coordinator needs an accurate overview of reservations. | On `/booking`, submit a reservation using made-up details. Check that the confirmation page shows the selected date and time slot and confirms that the reservation was saved. | not yet: not built |
| R3 | A student can find the study hall's location, opening hours and maximum capacity. | Students need practical information before visiting the study hall. | Open `/study-hall` and check that the location, opening hours and maximum capacity are clearly displayed. | not yet: not built |
| R4 | A student can view the available facilities and understand what each facility offers. | Students need to know which facilities are available before visiting. | Open `/facilities` and check that the available facilities and their descriptions are displayed. | not yet: not built |
| R5 | An authorised study hall coordinator can view saved reservations and monitor the number of reservations per time slot. | The coordinator needs to manage occupancy and prevent overcrowding. | Log in as an authorised coordinator, open `/admin` and check that saved reservations and the occupancy of each time slot are visible. | not yet: not built |
| R6 | A student can complete a reservation using only the keyboard, with a visible focus indicator throughout the process. | Students need to reserve a study place independently. | On the booking page, complete a reservation with made-up details using only the keyboard. Every necessary field and button can be reached and activated, the focus is always visible, and the booking is saved successfully. | not yet: not built |
| R7 | Every input field in the reservation form has a visible and descriptive label that remains visible after the student enters their details. | Students need to understand which information is required to complete a reservation. | On the booking page, inspect every input field before and after entering made-up details. Every field has a clear and visible label that remains visible after entering the information. | not yet: not built |
| R8 | A student can find information about the study hall and complete a reservation on a smartphone without horizontal scrolling or overlapping content. | Students need to find information and reserve a study place wherever they are. | On a smartphone, start on the home page, find the location, opening hours, capacity and facilities, and complete a reservation using made-up details. All text is readable, all necessary controls are usable, no content overlaps, no horizontal scrolling is required, and the booking is saved successfully. | not yet: not built |
| R9 | A student's reservation details, including their name, e-mail address and student number, are only accessible to authorised staff and are not displayed publicly. | Students need their personal information to remain private, and the organisation needs to protect reservation details. | Complete a reservation using made-up details. Check the public pages and attempt to access reservation records without staff authorisation. No personal reservation details are publicly visible, and unauthorised access is denied. An authorised staff member can view the saved reservation. | not yet: not built |
| R10 | A student can access the booking page on a smartphone with the main content loading within 4 seconds under standard mobile test conditions. | Students need to reserve a study place without unnecessary waiting. | Run a mobile performance test on the live booking page under standard mobile test conditions. Check that the main content loads within 4 seconds. | not yet: not built |