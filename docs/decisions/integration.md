# Decision: an integration

Whether the site connects to another service, and to which. Its reader comes later, with one
question: can I change this, and what happens if I do?

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

## The question

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write in one sentence what had to be decided. Add the need of your users behind it,
or the requirement it serves, and what forces a choice now.

**Example:** Do we show a map of the way to the library, and from which service? Users who reserve
a seat need to find the building (requirement R4).

</td></tr></table>

- **The question:** Should The Study Room integrate an interactive map to help students find the study hall?
- **The need or requirement behind it:** Students need to know where the study hall is located before visiting it. This supports R3. We need to decide how to present the location before building the study hall page.

## Options considered

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write at least two options, one row each: what the option would give, and what it
would cost. No integration at all is an option too: it is the first row here. Choose your
integration from the course's suggested list (Integration Patterns: APIs and Webhooks, Your
integration project's candidates):
- a chat window (tawk.to);
- an e-mail service for confirmations (Resend);
- a booking calendar (Cal.com);
- a newsletter sign-up;
- a map (OpenStreetMap).

None of these has been tried with this starter, so check the one you choose yourself. The brief rules
out payments, so the list has no payment provider. Add a row for each further option.

**Example:** No integration: the address as text on the "Visit us" page. It costs nothing and sends
no data to anyone, but a user must look up the way in another app.

</td></tr></table>

| Option | What it would give | What it would cost |
|---|---|---|
| No integration | Display the address of the study hall as text. Students can look up directions themselves. | No additional financial cost and minimal maintenance, but less convenience for students. |
| OpenStreetMap | An interactive map showing the location of the study hall directly on the website. | No expected financial cost for a standard map embed. We estimate 30–60 minutes for integration and testing. |

## The decision

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the option you chose as one sentence. Once it is installed, add what you
installed, where its settings are, and how you checked that it does what you expected: the grading
list asks for it. Until then, write "Not installed yet" on those lines. In a team, name who took part
in the decision. Working alone, delete that line.

**Example:** We chose a map from OpenStreetMap on the "Visit us" page. Its code is in the page's
file, with the library's place in it. We opened the page on the live site, on a phone and on a
laptop: the map shows the marker on the library.

</td></tr></table>

- **We chose:** Proposed choice: integrate an OpenStreetMap map on the study hall page (/study-hall), pending team approval.
- **What we installed, and where its settings are:** Not installed yet.
- **How we checked that it does what we expected:** Not installed yet.
- **Who took part in the decision:** Cato prepared the proposal. Team approval is pending.

## Why

<table width="100%"><tr></tr><tr><td>

**Guidance.** Give each reason with its evidence: what you checked before you decided. Then say what
that evidence cannot tell you. Two or three reasons are enough.

**Example:** The map needs no account and no key: we read OpenStreetMap's page on embedding a map.
The events coordinator told us that people phone the library to ask the way. Her answer cannot tell
us how many users would look at a map.

</td></tr></table>

- **Why we chose it:** OpenStreetMap is our proposed choice because an interactive map can help students locate the study hall before their visit. It supports R3 and complements the written address without requiring a separate booking system or additional user input.
- **What this evidence cannot tell us:** We do not yet know whether students find the interactive map more useful than a written address alone. We also need to test whether the map works correctly on mobile devices and is accessible. We will evaluate this through usability and accessibility tests.

## Consequences

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write what you accepted with the choice, both the good and the bad. One line for each
point below is enough.

**Example:** OpenStreetMap receives each user's internet address when the map loads, and our
privacy page says so. When the service is down, the page still shows the address as text.

</td></tr></table>

- **Its cost in money and in time:** No expected financial cost for a standard OpenStreetMap embed. We estimate 30–60 minutes for integration and testing.
- **Who maintains it:** Proposed responsibility: Julia maintains the location information and Luka maintains the technical integration.
- **What we give up:** We depend on an external map service and have limited control over its appearance and availability.
- **How we could leave the tool later:** Remove the embedded map from the study hall page and keep the written address and directions available.
- **The data it collects about our users, and whether it needs a cookie banner:** Loading the embedded map may share technical information, such as IP addresses and browser information, with the external map provider. No reservation details will be shared. We will verify the provider's privacy and cookie policies before deployment to determine whether consent is required.

## Facts read on

<table width="100%"><tr></tr><tr><td>

**Guidance.** List each provider's page you read, with its link and the date you read it. Plans and
limits change, so the date tells the next reader how old the facts are. Add a row for each page.

**Example:** OpenStreetMap's page on embedding a map, with its link, read on 20 April 2026.

</td></tr></table>

| Page | Its link | Read on |
|---|---|---|
| OpenStreetMap – Copyright and attribution | https://www.openstreetmap.org/copyright | 25 December 2026 |
| OpenStreetMap – Privacy policy | https://osmfoundation.org/wiki/Privacy_Policy | 25 December 2026 |
| OpenStreetMap – Tile usage policy | https://operations.osmfoundation.org/policies/tiles/ | 25 December 2026 |

## Review when

<table width="100%"><tr></tr><tr><td>

**Guidance.** Name the event that should make someone look at this decision again. One line is
enough.

**Example:** We review it when the library moves, or when the map stops loading on the live site.

</td></tr></table>

We will review this decision if the study hall location changes, if the map causes accessibility or performance issues, or if the provider's usage, pricing or privacy conditions change.
