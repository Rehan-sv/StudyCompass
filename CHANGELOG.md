# Changelog

All notable changes to StudyCompass are listed here. Versions follow [semantic versioning](https://semver.org).

## [0.1.0] · 2026-12-19

The first public version: the full StudyCompass front end, live.

### Added

- **Cover:** a scroll-driven 3D story through the five steps (Find, Teach, Check, Remember, Guide), with a loader, optional generated sound, chapter navigation and a camera-flight transition into the login portal.
- **Login portal:** log in by ID or email, sign up, remember me and a demo account, in the same 3D world as the cover.
- **App:** Home with XP goal, streak, study heatmap, today’s plan and leaderboard; Topic navigator; Learning studio with lesson, video and visual sandbox tabs and an AI tutor; Code playground for 16 languages; Challenges with coding problems and quizzes; Profile, Settings and Help; dark and light themes.
- **Product demo:** the full learning loop on data structures, with Topic Navigator, Predict then watch, Teach the AI, a quick check, the forgetting forecast, Syllabus to course and a self-playing 1-minute demo.
- **Docs:** investor brief, product spec, roadmap, architecture, demo script, deployment guide, launch checklist, site blueprint and the master build prompt for the full stack.
- **Deployment:** one-step deploys to GitHub Pages, Vercel, Netlify and Cloudflare Pages, share previews, favicon and app icons, a 404 page, short links and security headers.
- **Quality:** CI that rebuilds the cover from source, checks the built pages match, and checks every page and link.

### Known limitations

- AI replies, study plans and compile results are sample data.
- Accounts are stored only in the browser.
- Only JavaScript runs in the Code playground.

[0.1.0]: https://github.com/Rehan-sv/studycompass/releases/tag/v0.1.0
