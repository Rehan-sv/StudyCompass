# From demo to real product: launch checklist

The live site is a front-end demo. This is everything that has to be true before real students sign up. Items link to where the [master build prompt](engineering/master-build-prompt.md) or [product spec](PRODUCT-SPEC.md) covers them.

## Accounts and security

- [ ] Replace the browser-only `authApi` in `src/cover/main.js` with Supabase Auth. Passwords never touch our code or the browser’s storage.
- [ ] Remove the built-in demo account and the **Fill in** button from production. Keep them only on a staging site.
- [ ] Real **Forgot password** and email confirmation, sent from our own domain.
- [ ] Server-side session checks replace the inline guard in `StudyCompass-app.html`.
- [ ] Row-level security on every table, with tests that one learner can never read another’s data.
- [ ] Rate limits on login, sign-up and every AI route.
- [ ] No API key in the browser. Only server code calls Claude, Gemini, YouTube and the code runner.
- [ ] A Content Security Policy once the inline scripts are moved into the Next.js build.
- [ ] Private vulnerability reporting turned on in GitHub (see [SECURITY.md](../SECURITY.md)).

## The AI loop

- [ ] Citation enforcement: timestamps, pages and quotes come only from database records, and anything unmatched is stripped ([build prompt §7.4](engineering/master-build-prompt.md#74-citation-enforcement-verified-or-silent)).
- [ ] Trust labels on every lesson claim: “From your source”, “General explanation”, “Not verified”.
- [ ] A “This is wrong” button on every answer, feeding a review queue.
- [ ] Every AI feature has an off switch, and the app still works with it off.
- [ ] A distress check that responds with care and shows help resources.
- [ ] Monthly spend limits and budget alerts on the Anthropic and Google Cloud accounts.
- [ ] Cost per active learner measured and below the planned price.

## Sources and licensing

- [ ] YouTube only through the official Data API and embedded player. Nothing downloaded, scraped or re-hosted, and API data kept no longer than 30 days.
- [ ] A YouTube quota increase applied for before launch.
- [ ] Only sources whose licences allow it are indexed, with the licence and publisher shown on every source card.
- [ ] A lawyer confirms that keeping Moment Finder timestamps beyond 30 days is allowed by the Gemini and YouTube terms.

## Privacy, safety and legal

- [ ] Privacy policy and terms of service, reviewed by a lawyer, linked from the sign-up form.
- [ ] Date of birth at sign-up. Learners aged 16 and 17 get minor accounts with memory off by default.
- [ ] Verifiable parental consent for under-18s in India (DPDP Rules) and under-13s in the US (COPPA). Check local rules for each launch country.
- [ ] Learners can view, export and delete all of their data from the app.
- [ ] Model providers used under terms that exclude training on our learners’ data.
- [ ] No ads, no marketing trackers, and no public profiles for minors.
- [ ] A data processing agreement template ready for universities.

## Quality

- [ ] Works on Chrome, Safari, Firefox and Edge, on desktop and on a mid-range phone.
- [ ] Reduced-motion mode honoured everywhere, and a performance budget per screen.
- [ ] Keyboard navigation, visible focus and screen-reader labels on every control (WCAG 2.2 AA).
- [ ] Automated tests: Vitest unit tests and Playwright end-to-end tests run in CI.
- [ ] Error monitoring (for example Sentry) without marketing analytics.

## Operations

- [ ] Separate staging and production environments.
- [ ] Daily database backups or point-in-time recovery in production.
- [ ] The code runner on its own firewalled VM, monitored and restarted on failure.
- [ ] Uptime monitoring and a status page.
- [ ] A support email that a human answers.

## Business

- [ ] Company registered, with a domain and a founders’ email address.
- [ ] Trademark search for “StudyCompass” in each launch country.
- [ ] Billing with trial reminders and one-tap cancel, before the paid plan opens.
- [ ] Pilot agreement and consent form for the 30 to 50 pilot students.
- [ ] A sourced market-size figure added to the [investor brief](PITCH.md).
