For teams; a learner working alone can delete this file.

# Design rationale

Written by: Cato (Design & Accessibility lead).

Why your site looks and behaves the way it does. It is read by whoever changes the design later, so
they know what each choice protects.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

Write under the title who wrote this document, by first name or GitHub username.

## Sketches

<table width="100%"><tr></tr><tr><td>

**Guidance.** Show your first sketches of the main pages, at phone width and at laptop width, and
say in a few lines what you changed between them. Photos of paper sketches are fine.

Upload each picture to the `docs/` folder on GitHub (**Add file**, then **Upload files**), and show
it with a line such as `![Home page sketched at phone width](sketch-home-phone.jpg)`. Give the file
a name without spaces, and write that name with the same capitals. Keep faces and names out of the
photos.

**Example:** In the first sketch the reservation form was on a page of its own. In the second it is
on the event's page, under the seats left, so that the user sees both at once.

</td></tr></table>

- **Our sketches:**

![Homepage sketches](sketch-homepage.jpeg)

![Booking page sketches](sketch-booking.jpeg)

![Information page sketches](sketch-info.jpeg)

- **What we changed between them:** On laptop screens, introductory texts and images are placed side by side. On phone screens, the content is arranged vertically in a single column. The navigation wraps across two rows on smaller screens to keep all links visible. On the study room detail page, practical information is displayed next to the booking section on laptops and above it on phones. These choices improve readability and make the website easier to use on smaller screens.

## Palette and type

<table width="100%"><tr></tr><tr><td>

**Guidance.** Define each colour once, as a custom property (a CSS variable) in
`src/app/(site)/globals.css`, and write one row per colour. Then write one row per pair of text
colour and background colour, with the contrast ratio you measured. Normal text needs at least 4.5:1,
and large text at least 3:1. Add rows as you need them.

**Example:** Text `#1d3557` on the page background `#f8f5ee`: 11.35:1, measured with WebAIM's
Contrast Checker. We chose a warm background because the library's own posters use one.

</td></tr></table>

| Colour (its name and value) | What it is used for |
| --- | --- |
| Forest green (`#243d35`) | Main text, headings and primary buttons. |
| Muted green (`#465e53`) | Secondary text and supporting information. |
| Warm ivory (`#f7f6f0`) | Main page background. |
| Soft green-grey (`#b8c9bf`) | Borders and dividers. |
| Deep green (`#305f4c`) | Links, focus indicators and information markers. |
| Light blue (`#eaf0fd`) | Information and secondary backgrounds. |
| Sage green (`#658c7a`) | Brand accents and success indicators. |
| Soft sage (`#dce9df`) | Light decorative backgrounds. |
| Pale sage (`#edf4ef`) | Success message backgrounds. |
| Purple (`#705bfe`) | Additional accent colour. |
| Light purple (`#ccc2ff`) | Additional decorative accents. |
| Pale purple (`#f1eeff`) | Additional light backgrounds. |
| Coral (`#ff6868`) | Error indicators. |
| Light coral (`#ffb5b5`) | Additional error-related accents. |
| Pale coral (`#fff0f0`) | Error message backgrounds. |
| Yellow (`#ffcf11`) | Warning indicators. |
| Light yellow (`#ffeeac`) | Additional warning-related accents. |
| Pale yellow (`#fff9df`) | Warning message backgrounds. |
| White (`#ffffff`) | Optional light surfaces. |

| Text colour | Background colour | Contrast ratio | Measured with |
| --- | --- | --- | --- |
| #243d35 | #f7f6f0 | 10.81:1 | WCAG contrast formula |
| #ffffff | #243d35 | 11.71:1 | WCAG contrast formula |
| #243d35 | #dce9df | 9.35:1 | WCAG contrast formula |
| #465e53 | #f7f6f0 | 6.49:1 | WCAG contrast formula |
| #305f4c | #f7f6f0 | 6.77:1 | WCAG contrast formula |
| #243d35 | #edf4ef | 10.47:1 | WCAG contrast formula |
| #243d35 | #fff0f0 | 10.58:1 | WCAG contrast formula |
| #243d35 | #fff9df | 11.08:1 | WCAG contrast formula |
| #243d35 | #eaf0fd | 10.25:1 | WCAG contrast formula |
| #465e53 | #eaf0fd | 6.15:1 | WCAG contrast formula |
| #465e53 | #dce9df | 5.61:1 | WCAG contrast formula |
| #305f4c | #dce9df | 5.85:1 | WCAG contrast formula |
| #465e53 | #edf4ef | 6.29:1 | WCAG contrast formula |
| #243d35 | #ffeeac | 10.08:1 | WCAG contrast formula |

- **Our fonts and sizes:** We use Hanken Grotesk for both headings and body text. Small text is 14 px, body text is 17 px, and larger text is 20 px. Heading sizes range from 24 px to 72 px, with the largest headings adapting to the screen width.

- **Why these colours and fonts fit our users:** The green and warm ivory colour palette creates a calm and welcoming atmosphere that suits a study environment. Strong contrast improves readability, while the modern sans-serif font makes information easy to scan. Clear headings and prominent buttons help students find information and book a study place quickly.

## Layout at phone and laptop width

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per main page: how it is laid out at each width. The starter's checks
look at both widths.

**Example:** On a phone, the events are one column of cards and the filters open from a button. On a
laptop, the cards are three in a row and the filters stay visible on the left.

</td></tr></table>

| Page | On a phone (390 px wide) | On a laptop (1100 px wide) |
| --- | --- | --- |
| Homepage | The content is arranged in a single column. The booking button is prominently displayed, and navigation is accessible through a compact menu. | The introductory text and booking button are placed next to an image of the study hall. The navigation is visible at the top. |
| Booking page | The date, time slot, available seats and personal details are displayed vertically. The booking button is easy to reach. | The date and time slot selection are displayed on the left, with the personal details and booking button on the right. |
| Study hall | Location, opening hours, capacity and images are displayed below each other. | Information about the study hall is displayed on the left, with an image on the right. |

## The principles we applied

<table width="100%"><tr></tr><tr><td>

**Guidance.** Name three to five design principles, each with the place on your site where it shows.
Four principles to start from:
- **Visibility of system status** (Nielsen's first heuristic): the site shows what is happening.
- **Error prevention** (also one of Nielsen's ten heuristics): the design stops the most common
  mistake before a user makes it.
- **Fitts's Law:** a large target close to the finger or the pointer is easy to hit.
- **Signifiers:** a button looks like a button, and colour is never the only signal.

The course's module on user experience teaches more: visual perception, the other heuristics of
Nielsen's ten, and UX patterns with their trade-offs.

**Example:** Visibility of system status: each event says how many seats are left. It shows on the
events list and on each event's page.

</td></tr></table>

| Principle | What we did | Where it shows on our site |
| --- | --- | --- |
| Fitts's Law | Large, well-spaced buttons make it easier for students to book a seat, especially on mobile devices. | Homepage and booking page. |
| Visual hierarchy | Clear headings and a prominent booking button help students quickly find the most important information. | Homepage and information page. |
| Signifiers | Available and full time slots are distinguished using clear text labels, not colour alone. | Booking page. |
| Visibility of system status | Students can see the number of available seats, the booking progress and the confirmation of their reservation. | Booking page and confirmation state. |
| Error prevention | Full time slots cannot be selected, and required fields have clear labels to prevent incomplete submissions. | Booking form. |

## Forms and feedback

<table width="100%"><tr></tr><tr><td>

**Guidance.** For each form, write what the user sees in each of the seven states. Where a state
cannot happen on a form, say so. Copy the two parts below for each further form. The states:
- **Empty:** what is required and what is optional.
- **Pending:** the request is on its way.
- **Invalid:** an answer is missing or wrong.
- **Full:** a rule refused the request, for example because the last seat was taken.
- **Failed:** the request did not get through, or no answer came back.
- **Repeated:** the same request was sent twice.
- **Saved:** the confirmation, which says honestly what happened.

**Example:** Full: the last seat was taken while the user was typing. The message says that the
event is full, the event now shows "Full", and the name and e-mail address stay in the form.

</td></tr></table>

**Form:** Study place reservation form on the booking page (`/booking`).

| State | What the user sees |
| --- | --- |
| Empty | The user sees the date and time slot selection and clearly labelled required fields for name, email address and student number. |
| Pending | The booking button is temporarily disabled and a message indicates that the reservation is being processed. |
| Invalid | Clear error messages appear next to missing or incorrect fields. Previously entered information is retained. |
| Full | A message explains that the selected time slot is full. The user can select another time slot without re-entering personal details. |
| Failed | An error message explains that the reservation could not be confirmed. The user can try again without losing entered information. |
| Repeated | The user is informed that the same reservation has already been submitted. No duplicate reservation is created. |
| Saved | A confirmation message shows that the reservation was successful, including the selected date and time slot. |

## What makes it our own

<table width="100%"><tr></tr><tr><td>

**Guidance.** Say what differs from the starter beyond its colours: layout, fonts, images, words.
For a choice you kept from the starter, say why it fits your users.

**Example:** Every event card starts with its date in large type, because users look for a day
first. We kept the starter's form layout, because most of our users reserve on a phone.

</td></tr></table>

- **What differs from the starter:** We transformed the bicycle-themed starter into a website for students looking for a quiet study place during the exam period. We introduced a book icon, a new tagline, study-related texts and an AI-generated image of a study hall. We replaced decorative red and purple shadows on the main study room pages with green accents and adapted the header, footer, homepage and study room pages to create a consistent visual identity.

- **What we kept from the starter, and why it fits our users:** We kept the Hanken Grotesk font, responsive typography, spacing tokens, visible keyboard focus indicators and the existing responsive layout. We retained yellow warning messages to distinguish important system feedback from decorative colours. These choices support readability, accessibility and consistency on both phones and laptops.
