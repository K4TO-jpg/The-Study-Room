For teams; a learner working alone can delete this file.

# Content and structure

Written by: Luka,Cato and Kato

What content your site holds and how it is organised. It is read by everyone who adds a page or a
field, so the site keeps one structure.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

Write under the title who wrote this document, by first name or GitHub username.

The collection your transactional task saves into is also named in `src/course-check.config.ts`,
with the text field that names a record: the course's checks read them there. Fill it in when your
own task replaces the booking example.

## Content inventory

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per piece of content the site needs, and add a row for each further
piece. Start with the content each user task needs. The columns:
- **Content:** the piece of content, with anything you do not know about it yet.
- **User question:** what the user needs to decide or do.
- **Source:** the evidence you can check the content against.
- **Kept up to date by:** the role you propose for it.
- **Pages:** the pages that show it.
- **Status:** to write, written or checked.

**Example:** Event dates, times and seats. User question: when is it, and is there room? Source: the
library's events calendar. Kept up to date by: the events coordinator, in `/admin`. Pages: the events
list and each event's page. Status: checked.

</td></tr></table>

| Content | User question | Source | Kept up to date by (a role) | Pages | Status |
| --- | --- | --- | --- | --- | --- |
| Available booking dates and time slots during the exam period. Exact dates and times are still to be determined. | When can I reserve a study place? | The study hall schedule | Study hall coordinator | Booking page | to write |
| Maximum capacity of 200 study places and the number of remaining places per time slot. | Are there still study places available for my preferred time slot? | The saved reservations for each time slot | Study hall coordinator | Booking page | to write |
| Required reservation details: name, e-mail address and student number. Only made-up personal details may be used. | What information do I need to provide to reserve a study place? | The team's D1 brief and the course's privacy constraints | Study hall coordinator | Booking page | to write |
| Reservation confirmation with the selected date and time slot. | Has my reservation been saved successfully? | The team's D1 brief and the saved reservation | Study hall coordinator | Confirmation page | to write |
| Location and opening hours of the study hall. Exact address and opening hours are still to be determined. | Where is the study hall and when is it open? | The team's agreed study hall information, still to be defined | Study hall coordinator | Study hall information page | to write |
| Available facilities and general information about The Study Room. Exact facilities are still to be determined. | What facilities are available and what does The Study Room offer? | The team's D1 brief and the agreed list of facilities, still to be defined | Study hall coordinator | Home page and study hall information pages | to write |
| Privacy information about stored reservation details and the use of made-up personal data. | What happens to my personal information? | The course's privacy constraints and the reservation form fields | Study hall coordinator | Privacy page and booking page | to write |

## Content model

<table width="100%"><tr></tr><tr><td>

**Guidance.** Draw the model before you build it. Then write here:
- each collection with its fields. Your model has at least four collections of your own topic;
  users, media and pages do not count;
- each relation between two collections: one-to-many or many-to-many;
- your one many-to-many relation, and the page that shows it from each side;
- a picture of your drawing. A photo of a paper drawing is fine.

Upload the picture to the `docs/` folder on GitHub (**Add file**, then **Upload files**), and show
it with a line such as `![Our content model](content-model.jpg)`. Give the file a name without
spaces, and write that name with the same capitals. Keep faces and names out of the photo.

**Example:** Events: title, date, start time, seats, age group. Speakers: name, short biography.
Rooms: name, floor. Reservations: name, e-mail address. Each event takes place in one room, and
each reservation is for one event (both one-to-many). Events and speakers are many-to-many: each
event's page lists its speakers, and each speaker's page lists their events.

</td></tr></table>

| Collection | Its fields |
| --- | --- |
| Time slots | Date, start time, end time, capacity (maximum 200) |
| Bookings | Name, e-mail address, student number, time slot |
| Facilities | Name, slug, description, image, facility categories |
| Facility categories | Name, slug, description |

| Relation between | One-to-many or many-to-many |
| --- | --- |
| Time slots and Bookings | One-to-many: one time slot can have multiple bookings, up to its capacity of 200 places. Each booking belongs to one time slot. |
| Facilities and Facility categories | Many-to-many: one facility can belong to multiple categories, and one category can contain multiple facilities. |

- **Our many-to-many:** Facilities and Facility categories. Each facility page (`/facilities/<slug>`) shows and links to its associated categories. Each category page (`/categories/<slug>`) shows and links to its associated facilities.

- **Our drawing:**
![The Study Room content model](content-model.jpeg)

## Sitemap

<table width="100%"><tr></tr><tr><td>

**Guidance.** List your 6 to 9 pages in the first table, one row each. A page counts when a user can
reach it from the home page through links. A page that shows one record, such as each event's own
page, counts once. The three pages in the second table do not count towards the 6 to 9: give their
addresses.

**Example:** Events (`/events`): the list of coming events, with its filters. It leads to each
event's page (`/events/<slug>`), which shows the seats left and the reservation form.

</td></tr></table>

| Page | Address | Its job | Leads to |
| --- | --- | --- | --- |
| Home | `/` | Introduces The Study Room and its services. | Booking, Study hall, Facilities, FAQ |
| Book a study place | `/booking` | Shows available time slots and allows students to reserve a study place. | Booking confirmation, Privacy |
| Study hall | `/study-hall` | Provides information about the location, opening hours and capacity. | Booking, Facilities |
| Facilities | `/facilities` | Provides an overview of the available facilities. | Facility details |
| Facility details | `/facilities/<slug>` | Describes an individual facility and its associated categories. | Facility category |
| Facility category | `/categories/<slug>` | Shows all facilities belonging to a specific category. | Facility details |
| FAQ | `/faq` | Answers frequently asked questions about reservations, opening hours, study hall rules and facilities. | Booking, Study hall, Facilities |

| Page that does not count | Address |
| --- | --- |
| The confirmation page | `/booking/confirmation` |
| The privacy page | `/privacy` |
| The not-found page | Any non-existing address (404) |

## Navigation labels

<table width="100%"><tr></tr><tr><td>

**Guidance.** List the words in your main menu, in the order they appear. Choose the words your
users use, and give your reason where a choice was not obvious.

**Example:** "Home", "What's on", "Speakers", "Visit us", "About". We chose "What's on" over
"Events" because users ask the library's desk "what's on this week?".

</td></tr></table>

- **The words in our main menu:** Home, Study hall, Facilities, FAQ, Book a study place.
- **Why users will understand these words:** The navigation uses simple and descriptive words that reflect what students want to find or do. "Book a study place" clearly describes the primary task, while "Study hall" and "Facilities" help students find practical information before their visit.

## Each user task, step by step

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write a numbered list per task, and add a line for each step. Each step names the
page, what the user does and what they see next. The last step is the outcome of the task. Use the
words your buttons and links show: someone who has never seen your site must be able to follow the
steps on the live site without asking you.

**Example:** Task 1: reserve a seat.
1. On the home page, the user chooses "What's on" in the menu.
2. The events list shows the coming events. The user opens "Meet the author".
3. The event's page shows "12 seats left" and the reservation form.
4. The user fills in a name and an e-mail address, and chooses **Reserve my seat**.
5. The confirmation says: "Your seat is reserved. This is a practice project: use made-up details."

</td></tr></table>


**Task 1:** Reserve an individual study place.

1. On the home page (`/`), the student selects "Book a study place" in the main menu.
2. On the booking page (`/booking`), the student views the available dates and time slots, selects one with available capacity, and enters their name, e-mail address and student number.
3. The student submits the booking and sees a confirmation page (`/booking/confirmation`) showing the selected date and time slot and confirming that the booking has been saved.

**Task 2:** Find information about the study hall.

1. On the home page (`/`), the student selects "Study hall" in the main menu.
2. On the study hall page (`/study-hall`), the student finds the location, opening hours and maximum capacity.
3. The student selects "Facilities" to view the available facilities and has the information needed to prepare for their visit.
