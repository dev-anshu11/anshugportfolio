# Anshuman Mittal — Portfolio

**Live site:** https://dev-anshu11.github.io/anshugportfolio/

A one-page portfolio for hiring managers and recruiters who want to see, in about five minutes, that I can turn messy data into a clear decision. It leads with a customer churn project and a data-focused internship, and has a working contact form so a visitor can reach me from the page.

**One-line claim:** *Messy data in. Clear decisions out.*

## What it does
- Presents my work: a customer churn case study (featured), my Fly Rank internship, skills and contact options.
- Lets a visitor send me a message through a contact form that arrives in my inbox.
- Downloads my CV (`cv.pdf`).
- Works on phones and desktops, with a light/dark toggle and a custom 404 page.
- Counts visits with privacy-friendly analytics (GoatCounter).

## Setup (for a stranger)
No build step. It is plain HTML, Tailwind CSS and vanilla JavaScript.

1. Clone the repo:
   ```bash
   git clone https://github.com/dev-anshu11/anshugportfolio.git
   cd anshugportfolio
   ```
2. Open `index.html` in a browser, or serve it locally (recommended):
   ```bash
   python3 -m http.server 8000
   ```
   Then visit http://localhost:8000
3. **To make the contact form send to you:** create a free form at https://formspree.io, copy its form URL, and replace the form's `action` URL in `index.html` with yours. Without this change, form submissions go to my inbox, not yours.
4. **To publish your own copy:** push to your own GitHub repo, then Settings → Pages → Deploy from branch `main`, folder `/ (root)`.
5. **To use your own analytics:** replace the GoatCounter script near the bottom of `index.html` with your own, or delete it.

## Usage examples
- Click **Contact Me**, fill in name, email and message, press **Send message**. A message arrives by email via Formspree.
- Press **Download CV** to get `cv.pdf`.
- Paste the site link into LinkedIn: the share card shows the title, description and `og-image.png`.

## Architecture
```
Visitor's browser
   │  loads static files
   ▼
GitHub Pages  ──  index.html, script.js, cv.pdf, og-image.png, 404.html
   │                    │
   │ form submit        │ page view
   ▼                    ▼
Formspree  ──► my email     GoatCounter (visit counts)
```
There is no server of my own and no database.

## Evaluation results (featured churn project)
The churn project is a Logistic Regression model on 7,043 customers. Results on the held-out test set, confirmed by re-running the notebook:

| Metric | Value |
|---|---|
| Accuracy | 0.7395 |
| Recall (churners caught) | 0.786 |
| Precision (flagged who truly churn) | 0.506 |
| Always-predict-"no churn" baseline accuracy | 0.7346 |

Confusion matrix (rows = actual, columns = predicted): `[[748, 287], [80, 294]]`.

**Reading it honestly:** accuracy is only 0.005 above the do-nothing baseline, so it is not the number to trust. The useful result is recall (about 79% of churners caught), at the cost of precision (about half of flagged customers would not have churned).

## Site checks I ran
- Share preview checked in LinkedIn Post Inspector (title, description and image appear).
- Analytics receiving visits (GoatCounter dashboard).
- Contact form tested with a real submission.
- Raw `TotalCharges` data had 11 blank values; all 7,043 rows were kept after cleaning.

## Limitations
- **Free subdomain, not a custom domain.** The site is on `github.io`, not a domain I own.
- **Graduate badge pending.** It will be added once my credential is confirmed and the verification link works.
- **The contact form depends on a third-party service (Formspree).** If it goes down or hits its plan limits, messages may not arrive.
- **The churn model is a baseline.** Precision is 0.506, so it should rank customers for human follow-up, not trigger automatic action.
- **No automated tests.** I checked behaviour by hand (empty and junk form input, links, phone view).
- **Analytics undercounts.** Visitors with ad blockers are not counted.
- **The site was moved off Netlify** after the account's production deploys were paused, so some earlier setup (Netlify Forms) was replaced.

## Built with AI — what and how
I built this with Claude (Anthropic) as an assistant: it helped draft HTML/Tailwind/JavaScript, debug hosting and DNS problems, and write documentation. The design decisions, the content, the project work and the churn analysis are mine. What I checked myself: I re-ran the churn notebook and confirmed the numbers above, tested the form with real submissions, previewed the share card, and verified the live site and analytics in my browser.

## Contact
anshumanmittal3@gmail.com · Chandigarh, India
