# Plan to keep building: how I add the next case

Live site: https://dev-anshu11.github.io/anshugportfolio/
Repo: https://github.com/dev-anshu11/anshugportfolio

## 1. Where the next case goes, and the steps to add it

The next case study goes in the **Projects** section of `index.html` (the section with `id="projects"`), as one more card below the churn case. I reuse the three-beat shape from Week 2: **problem, what I did, what came of it.**

Steps (about 30 minutes):
1. Open a chat in my Claude Project and say: "Add a new case study. Here are my notes." Paste my raw notes: the problem, what I did, the real numbers, and one limitation.
2. Let Claude draft the three beats in my voice, then I cut anything I cannot back up with a number or a file.
3. Save any chart or screenshot I will use (a real capture, not a generated image) into the repo root as `case2-chart.png`.
4. Open `index.html` on GitHub (pencil icon), find the Projects section, copy the existing churn card, paste it below, and replace the title, the three beats, the image name and the link.
5. Commit, wait 1 to 2 minutes, then open the live site in a fresh window and press Ctrl + Shift + R.
6. Check it on my phone, click every link in the new card, and confirm the page title and share preview still look right.
7. Add one row to `INDEX.md` for the new case, and post one short update on LinkedIn.

Rule for every case: it must include **one real number and one real limitation**, and nothing on the card that I cannot show.

## 2. The next real piece of work

**Case 2: Fly Rank content refresh queue (machine learning internship).**

- **Problem:** Fly Rank manages thousands of web pages, and a human reviewer can only look at a few each week. Which stale pages with real traffic should they look at first?
- **What I did:** Built a rule-based ranked queue on 30,000 pages: pages not updated in 91+ days with at least 100 impressions in the previous 30 days, ranked by those impressions. Added reason codes, an archetype for each page, human-review rules and a list of things that must never be automated.
- **What came of it:** Of the 30,000 pages, 7,025 were queued. Pages that were stale trended down 9.6 points more often than recently updated ones. But the top 50 queued pages declined 46% of the time against 62.9% across all queued pages (a 0.73x lift, in-sample, AUC 0.45), so the rule triages by traffic at stake and does not predict decline. A small model reached an AUC of 0.59, a modest gain.
- **Limitation I will state on the page:** the check is in-sample, only two signals are used, and no expert has reviewed the list yet.

Before publishing: I will ask my Fly Rank mentor whether sharing these aggregate numbers publicly is fine.

## 3. Reminder (evidence attached in the submission)

- **Reminder:** Friday, December 18, 2026, 5:00 PM to 6:00 PM: "Add Case 2 (Fly Rank refresh queue) to my portfolio."
- **Recurring note:** every second Friday, "Add or update one case on my portfolio."
- **Where it lives:** my phone calendar and Google Calendar, with a notification 1 hour before. Screenshot attached.

## 4. Keeping the build context cheap (Claude Project)

I keep my Claude Project, which holds my voice card, stack, identity kit and the site's content, so the next update is a short conversation and not a rebuild.

To keep it useful, I add these to the Project's knowledge: `README.md`, `RETROSPECTIVE.md`, `BUILD_WRITEUP.md` and this note. I also add one line to the Project instructions: "Next piece: Case 2, the Fly Rank refresh queue. Use the three-beat shape and include one real number and one real limitation."
