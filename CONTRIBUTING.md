# Contributing

Thanks for helping build StudyCompass. This guide is for the team and invited contributors.

## Set up

You need [Node.js](https://nodejs.org) 20 or later (24 LTS recommended; see `.nvmrc`) and Git.

```bash
git clone https://github.com/Rehan-sv/StudyCompass.git
cd StudyCompass
npm install        # only needed to rebuild the cover and login
npm run dev        # http://localhost:8080
```

## Where things live

| You want to change | Edit | Then run |
| --- | --- | --- |
| Cover chapters and copy | `CONTENT` block in `src/cover/main.js` | `npm run build:cover` |
| Login copy | `AUTH` block in `src/cover/main.js` | `npm run build:cover` |
| Cover or login layout and styles | `src/cover/template.html`, `src/cover/login.html` | `npm run build:cover` |
| The 3D scene, transitions or sound | `src/cover/main.js` | `npm run build:cover` |
| The app | `public/StudyCompass-app.html` | Nothing |
| The product demo | `public/StudyCompass-prototype.html` | Nothing |
| Docs | `docs/` | Nothing |

`public/StudyCompass-cover-scroll.html` and `public/StudyCompass-login.html` are build output. Don’t edit them by hand; your changes would be overwritten by the next build.

## Workflow

1. Create a branch from `main`: `git switch -c feature/short-name`.
2. Make your change and check it in the browser with `npm run dev`.
3. Run `npm run check`. If you edited `src/cover/`, run `npm run build:cover` and commit the rebuilt pages.
4. Push and open a pull request. Fill in the template, with screenshots for anything visual.
5. CI must pass and one other team member reviews before merging. Merging to `main` deploys to the live site.

## Design rules

These come from the [product spec](docs/PRODUCT-SPEC.md) and apply to every change:

- **Keep the look.** Same colours (`#d4ff3a` accent on near-black), fonts (Geist and Geist Mono), spacing and motion. No new visual language.
- **One clear action per screen.** Animations show a change of state; they never just decorate.
- **Honour reduced motion.** Every animation needs a calm fallback for `prefers-reduced-motion`.
- **Verified or silent.** Never show a timestamp, page or quote that doesn’t come from a real source.
- **Accessible by default.** Keyboard reachable, visible focus, labels on icon buttons, enough contrast in both themes.

## Commit messages

Short and in the imperative: `Add forgetting forecast to Progress`, `Fix login redirect on Safari`.
