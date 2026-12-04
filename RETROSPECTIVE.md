# Retrospective: what I learned building my portfolio

Dear Week 1 me,

You started with a portfolio that existed but proved nothing. It was a page with your name, a photo and a list of skills that anyone could have written. The first job of this track was to decide what you were proving, and you settled on one line: messy data in, clear decisions out.

## What I set out to do

I wanted a site a recruiter could trust within five minutes. My evidence was the customer churn project: 7,043 customers, a cleaned dataset (11 blank TotalCharges values handled, all rows kept), a Logistic Regression model, and results I could defend. I also wanted the site to do one real thing, so I added a working contact form that sends messages to my inbox.

## What changed

**How I report my own results.** When I re-ran the churn notebook, accuracy was 0.7395. The always-guess-no-churn baseline scores 0.7346, so accuracy told me almost nothing. I led with recall (0.786) and precision (0.506) instead, and I wrote the limitation on the page: the model catches about 79% of churners, but only half of the customers it flags actually churn. Publishing the weaker number made the page more honest, and it gave me something real to explain in the demo.

**What "done" means.** I used to call things finished when a dashboard said so. In Week 9 my hosting dashboard showed a domain as added, but the site would not open, because I had never bought that domain. Later, my footer went live with the words "PASTE BADGE CODE HERE" on it, because I pasted a placeholder and did not look at the live page. Now I open the real address, in a fresh window, before I say anything is done.

**Ownership of my own work.** My Netlify account paused production deploys while my site's source was not in GitHub, so I could not change my own site. I put the files in GitHub, moved hosting to GitHub Pages, and replaced Netlify Forms with Formspree. It cost me time, and it taught me to keep everything in version control from the first day.

## How I worked with AI

I used Claude to draft code, explain DNS and hosting, and write documentation. It was fast, but it was not always right. At one point it assumed I had already bought my domain, when I had not, and I only found out because I looked at what my screen actually showed. The best use of AI was step-by-step debugging with screenshots. The worst use would have been pasting its answers and trusting them. I tested everything myself: I re-ran the notebook, sent real messages through the form, and previewed the share card.

## What I would build next

A second case study, drawn from my Fly Rank machine-learning work, including a result that did not flatter my own ranking rule: the top 50 pages of my queue trended down 46% of the time against a 54.2% base rate (a 0.85x lift, in-sample). I would rather show that than hide it. I also want to buy a real domain, and I have set a reminder to start the second case study on Friday, December 18, 2026.

## The three most transferable things

1. **Compare every result with a baseline.** A number on its own means nothing. Accuracy of 0.7395 sounds fine until you see the do-nothing baseline of 0.7346.
2. **Check the live thing, not the dashboard.** Open it as a stranger would, in a fresh window, on a phone if you can.
3. **Name the limitation yourself.** Readers trust work more when you say where it breaks, and the places it breaks are the best material for what to build next.

You were a person with a claim. Now you have a link.

Anshuman
