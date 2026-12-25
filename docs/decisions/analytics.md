# Decision: analytics

Whether the site measures how it is used, and with which tool. Its reader comes later, with one
question: can I change this, and what happens if I do? The starter's
analytics are off until `NEXT_PUBLIC_ANALYTICS` names a tool; see `src/lib/analytics.ts`.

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

**Guidance.** Write in one sentence what had to be decided. Add the need or the requirement behind
it, and what you want the numbers to tell you.

**Example:** Do we measure how the site is used, and with which tool? The library wants to know how
many people who open an event's page go on to reserve a seat (requirement R1).

</td></tr></table>

- **The question:** Should The Study Room measure how students use the website, and which analytics tool should we use?
- **The need or requirement behind it:** The team needs to understand how students use the website, particularly whether they reach the booking and confirmation pages (R1 and R2). We need to choose an analytics tool before deployment so that we can evaluate website usage.

## Options considered

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write at least two options, one row each: what the option would give, and what it
would cost. One of them is the simplest thing, which is the first row here. The other usual options
for analytics are Vercel Web Analytics, which the starter can switch on, and Matomo, only if someone
already hosts it for you. Add a row for each further option.

**Example:** No analytics: it costs nothing and collects nothing, but we cannot see whether anyone
opens an event's page.

</td></tr></table>

| Option | What it would give | What it would cost |
|---|---|---|
| No analytics | No additional tracking or maintenance. | No financial cost, but no insight into website usage. |
| Vercel Web Analytics | Page views, popular pages and device information, with support already provided by the starter. | Free within the Hobby plan limits, with an estimated 30 minutes for setup and initial testing. |

## The decision

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the option you chose as one sentence. Once it is installed, add what you
installed, where its settings are, and how you checked that it does what you expected: the grading
list asks for it. Until then, write "Not installed yet" on those lines. In a team, name who took part
in the decision. Working alone, delete that line.

**Example:** We chose Vercel Web Analytics. It is switched on with `NEXT_PUBLIC_ANALYTICS=vercel` in
Vercel's settings and with **Enable** on the project's Analytics tab. We opened the live site with
the browser's Network tab open, and saw the request named `view` that records a page view.

</td></tr></table>

- **We chose:** Proposed choice: Vercel Web Analytics, pending team approval.
- **What we installed, and where its settings are:** Not installed yet.
- **How we checked that it does what we expected:** Not installed yet.
- **Who took part in the decision:** Cato prepared the proposal. Team approval is pending.

## Why

<table width="100%"><tr></tr><tr><td>

**Guidance.** Give each reason with its evidence: what you checked before you decided. Then say what
that evidence cannot tell you. Two or three reasons are enough.

**Example:** It needs no second account, because the site already runs on Vercel. We read Vercel's
pricing page: the free plan includes page views. That page cannot tell us whether page views alone
will answer our question.

</td></tr></table>

- **Why we chose it:** Vercel Web Analytics is our proposed choice because the starter already supports it, which reduces installation and maintenance effort. Page views can help us understand how often students reach the booking and confirmation pages.
- **What this evidence cannot tell us:** Page views alone cannot tell us why students abandon the booking process, whether they experience difficulties, or exactly how many reservations are successfully saved. We will use usability tests and saved reservation records to evaluate these aspects.

## Consequences

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write what you accepted with the choice, both the good and the bad. One line for each
point below is enough.

**Example:** On the free plan we see page views only, so we cannot count saved reservations. To
leave the tool, we remove the setting and switch Analytics off in Vercel.

</td></tr></table>

- **Its cost in money and in time:** No additional financial cost within the Vercel Hobby plan, which includes 50,000 events per month. We estimate 30 minutes for setup and initial testing and 10 minutes per week to review the analytics.
- **Who maintains it:** Proposed responsibility: Cato reviews the analytics results, while Luka maintains the technical configuration.
- **What we give up:** The Hobby plan does not support custom events and has a reporting window of one month. Page views alone cannot measure successful reservations or explain user behaviour.
- **How we could leave the tool later:** Disable Web Analytics in the Vercel dashboard, remove the NEXT_PUBLIC_ANALYTICS setting and redeploy the website.
- **The data it collects about our users, and whether it needs a cookie banner:** Vercel Web Analytics collects page views, referrers, approximate location, device and browser information. It does not use cookies. We do not expect a cookie banner to be necessary for this tool alone, but we will verify the privacy requirements before deployment. Names, email addresses and student numbers must not be sent to the analytics tool.

## Facts read on

<table width="100%"><tr></tr><tr><td>

**Guidance.** List each provider's page you read, with its link and the date you read it. Plans and
limits change, so the date tells the next reader how old the facts are. Add a row for each page.

**Example:** Vercel's pricing page for Web Analytics, with its link, read on 20 April 2026.

</td></tr></table>

| Page | Its link | Read on |
|---|---|---|
| Vercel Web Analytics – Overview | https://vercel.com/docs/analytics | 25 December 2026 |
| Vercel Web Analytics – Limits and pricing | https://vercel.com/docs/analytics/limits-and-pricing | 25 December 2026 |
| Vercel Web Analytics – Privacy | https://vercel.com/docs/analytics/privacy-policy | 25 December 2026 |

## Review when

<table width="100%"><tr></tr><tr><td>

**Guidance.** Name the event that should make someone look at this decision again. One line is
enough.

**Example:** We review it when the library asks how many reservations come from each event's page,
because the free plan cannot answer that.

</td></tr></table>

We will review this decision when we need to measure successful reservations directly, when the free plan limits are reached, or when the pricing or privacy conditions change.
