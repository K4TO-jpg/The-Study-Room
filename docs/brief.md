# Project brief

The short description of your site: who it is for and what it does. Its reader has never seen your
site, so write what a stranger needs to understand it. Keep the brief
to one page; the details belong in `docs/requirements.md`.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

## What the site is for

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the promise the site makes as one sentence, in the form given below. The
sentence names no feature and no product. Then describe the organisation or topic the site is about.
Choose a real organisation only if it knows about the project and agrees.

**Example:** Millbrook Library's events help people in the city to reserve a seat at a free event,
so that the library knows before each event how many people are coming. Millbrook Library is a
made-up city library. It runs author talks, a reading group and story hours for children.

</td></tr></table>

- **The promise:** TODO: The study room helps students reserve an individual study place during the exam period, so that the organisation can manage occupancy and prevent overcrowding..
- **Who runs it:** TODO: The Study Room, an independent student study service.
- **What it offers:** TODO: Free individual study places in a shared study hall during the exam period.
- **Real or made up:** TODO: A fictional organisation created for this course project.

## Its users

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per kind of user. Two or three kinds are enough.

A team fills in the two other tables too: two comparable sites that serve similar users, and the
questions the team cannot answer yet. Working alone, you may delete those two tables.

**Example:** A parent looks for a story hour and reserves two seats, so that the family knows it has
a place. The events coordinator opens the reservations of an event, so that she knows how many chairs
to set out. Not known yet: how many people come without a reservation. We will ask the coordinator to
count them at two events.

</td></tr></table>

| Kind of user | What they come to do | What they have when it is done |
| --- | --- | --- |
| TODO: Student | TODO: Find information about the study hall and reserve an individual study place. | TODO: A confirmed study place and the information needed for their visit. |
| TODO: Study hall coordinator | TODO: View bookings and monitor occupancy. | TODO: A clear overview of reservations and remaining capacity. |

| Comparable site (its address) | Date we looked | One thing we learned from it |
| --- | --- | --- |
| TODO: Blokmap (https://blokmap.com/) | TODO: 24 December 2026 | TODO: Showing the availability of study places. |
| TODO: Brik (https://brik.be/) | TODO: 24 December 2026 | TODO: Providing clear information about study locations, opening hours and facilities |

| What we do not know yet | How and when we will find out |
| --- | --- |
| TODO: Which study time slots do students prefer during the exam period? | TODO: Ask students before finalising the booking system. |

## The two tasks, ranked

<table width="100%"><tr></tr><tr><td>

**Guidance.** Task 1 is the primary task: the task that must work before anything else. Write each
task as an action, with its type. The four types:
- **Informational:** the user finds and understands something.
- **Transactional:** the user sends something that the site saves, such as a reservation.
- **Application:** the user does ongoing work on information that changes.
- **Platform:** users create content and interact with each other.

Your two tasks have different types, and at least one is transactional. For each task, say what users
lose when it fails. Then say in two or three sentences why task 1 must work first.

**Example:** 1. Reserve a seat at an event (transactional). Outcome: the reservation is saved for an
event that still had a seat, and the user sees an honest confirmation. When it fails, the library
does not know how many people are coming. 2. Find the events of this month that suit you
(informational). Outcome: the user knows the date, the place and the age group of each event. When it
fails, a user can still ask at the library's desk. Reserving must work first, because nothing else
tells the library how many people are coming.

</td></tr></table>

1. **Task 1 (the primary task):** TODO: Reserve an individual study place.
   - **Type:** TODO: Transactional
   - **Outcome:** TODO: The student selects a date and time slot, enters their name, e-mail address and student number, and receives confirmation of a saved booking without exceeding the study hall's capacity.
   - **When it fails:** TODO: Students cannot secure a study place, and the organisation cannot reliably manage occupancy.
2. **Task 2:** TODO: Find information about the study hall.
   - **Type:** TODO: Informational
   - **Outcome:** TODO: The student knows the location, opening hours, capacity and available facilities of the study hall.
   - **When it fails:** TODO: Students cannot properly prepare for their visit.

**Why task 1 must work first:** TODO: The main purpose of The Study Room is to help students secure a study place and prevent overcrowding. Without a working booking system, the organisation cannot manage occupancy reliably, even if all information is available.

## Constraints

<table width="100%"><tr></tr><tr><td>

**Guidance.** A constraint must hold whatever is built. The first three lines below are the
project's own limits: keep them. In the last line, add what the organisation can and cannot do, in
people, time and budget. If you have nothing to add, write "None".

**Example:** Millbrook Library has one events coordinator and no budget for paid software this year.

</td></tr></table>

- Test data only: made-up names, e-mail addresses and bookings, never real personal data.
- No payments.
- Free plans only.
- TODO: The study hall has a maximum capacity of 200 students per time slot.

## Not in this version

<table width="100%"><tr></tr><tr><td>

**Guidance.** List what you decided to leave out, so that nobody mistakes it for something
forgotten. Give each item its reason, and the condition under which you would look at it again. Two
or three rows are usual.

**Example:** No waiting list for full events: we found no need for one yet. We look at it again if
events are full more than a week before they take place.

</td></tr></table>

| Left out | Why | We look at it again when |
| --- | --- | --- |
| TODO:  Waiting list | TODO:The initial version focuses on direct reservations within the available capacity. | TODO:The study hall regularly reaches its maximum capacity. |
| TODO: Student accounts | TODO: Students can make a reservation without creating an account. | TODO: Students make frequent reservations and want to save their personal details for future bookings.|
