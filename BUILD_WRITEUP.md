# Build write-up: Anshuman Mittal portfolio

Live site: https://dev-anshu11.github.io/anshugportfolio/

## The stack I chose and why
Plain HTML, Tailwind CSS and vanilla JavaScript, hosted on GitHub Pages. There is no build step and hosting is free, so a stranger can clone the repo and open `index.html`. The contact form uses Formspree because it works on any static host and emails me directly. Visit counts come from GoatCounter, which needs one script tag and no cookie banner.

## The hardest thing that broke
My hosting. Two things went wrong in a row:

1. My Netlify account paused production deploys, and I had never put the site's source in GitHub, so I could not change the live site. I fixed it by uploading the files to GitHub, moving hosting to GitHub Pages, and replacing Netlify Forms with Formspree.
2. I tried to connect a custom domain I had never bought. The site showed a DNS error until I realised the domain did not exist. I now check what I own before I configure it, and I keep source in version control from day one.

A smaller break: my footer went live showing the placeholder text "PASTE BADGE CODE HERE". I fixed it by deleting the placeholder, and I now check the live page after every change.

## Where AI did the heavy lifting
Claude drafted the HTML, Tailwind and JavaScript, set up the contact form, and walked me through hosting and DNS problems. I decided what the site says and shows, and I checked every result myself.

## What I would build next
A second case study from my Fly Rank machine-learning work, including a result that did not flatter my own rule (the top 50 pages of my queue had a 0.85x lift over the base rate, in-sample). After that, a real domain.

## Plan to keep building
Next piece: the second case study. Reminder: calendar event on Friday, December 18, 2026.
