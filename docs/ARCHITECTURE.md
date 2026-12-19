# Architecture

This page covers two things: how the site in this repository works today, and the system it grows into. The full schema, routes and service design are in the [master build prompt](engineering/master-build-prompt.md) and the [product spec](PRODUCT-SPEC.md#data-design-and-architecture).

## Today: a static front end

Every page is one self-contained HTML file. There is no server, so the site runs on any static host, or straight from the file system.

```mermaid
flowchart LR
    I["index.html<br/>redirect"] --> C["Cover<br/>StudyCompass-cover-scroll.html<br/>three.js scroll story"]
    C -- "Get started<br/>(camera flight)" --> L["Login portal<br/>StudyCompass-login.html"]
    L -- "Back to cover" --> C
    L -- "Log in / Sign up" --> A["App<br/>StudyCompass-app.html<br/>Home · Navigator · Studio ·<br/>Playground · Challenges"]
    A -- "Log out" --> L
    C -- "Open the prototype" --> P["Product demo<br/>StudyCompass-prototype.html"]
    A -. "no session" .-> L
```

| Piece | How it works |
| --- | --- |
| **Cover and login** | Built from [`src/cover/`](../src/cover). `main.js` holds the shared three.js scene, the camera path, page transitions, generated sound and the login logic; `template.html` and `login.html` hold each page’s layout and CSS. [`scripts/build-cover.mjs`](../scripts/build-cover.mjs) bundles three.js and `main.js` with esbuild and inlines the result into both pages. |
| **Copy** | The chapter titles and lines are in the `CONTENT` block at the top of `src/cover/main.js`; the login copy is in the `AUTH` block below it. |
| **Accounts (demo)** | `authApi` in `src/cover/main.js` keeps a built-in demo account and any new sign-ups in `localStorage`. A successful login writes `sc-session` to `sessionStorage`, and also to `localStorage` when “Remember me” is ticked. |
| **App guard** | An inline script at the top of `StudyCompass-app.html` sends visitors without `sc-session` back to the login page. |
| **App** | Plain HTML, CSS and JavaScript with a hash router (`#/home`, `#/navigator`, `#/studio`, `#/playground`, `#/challenges`, `#/profile`, `#/settings`, `#/help`). Theme and sidebar state persist in `localStorage`. AI replies, plans and compile results are sample data. JavaScript runs in the browser; other languages show that the compile service isn’t connected. |
| **Fonts** | Geist and Geist Mono (cover, login, app) and Inter, Space Grotesk and JetBrains Mono (product demo), loaded from Google Fonts. |
| **Build and deploy** | [`scripts/build-site.mjs`](../scripts/build-site.mjs) copies `public/` to `dist/`, stamps the live address into share tags and canonical links, and writes `robots.txt` and `sitemap.xml`. [`scripts/check-site.mjs`](../scripts/check-site.mjs) fails the build on a missing page or broken link. |

## Target: the full product

The browser only talks to our server. The server builds every prompt from the learner’s memory and verified source passages, calls the service the request needs, and never exposes a key to the browser.

```mermaid
flowchart TB
    subgraph Browser["Browser (Next.js 16 · React 19)"]
        UI["Cover · Login · Home · Navigator · Studio · Playground · Challenges · Progress"]
    end

    subgraph Server["Next.js server on Vercel"]
        API["Route handlers<br/>auth · rate limits · citation enforcement · keys"]
        NAV["Topic navigator<br/>plan builder · ranking"]
        TUT["Tutor and grading<br/>streaming answers · quizzes · mistake tagging"]
        VIS["Visual engine<br/>scene plans · simulators"]
        MEM["Memory and planner<br/>mastery · FSRS reviews · forecast"]
    end

    subgraph Services["Managed services"]
        SB[("Supabase<br/>Postgres + pgvector · Auth · Storage")]
        CL["Claude<br/>teaching · tutoring · planning"]
        GM["Gemini<br/>video moments · embeddings"]
        YT["YouTube Data API<br/>+ official player"]
        J0["Judge0 sandbox<br/>16 languages"]
        RD["Upstash Redis<br/>cache · rate limits"]
        IN["Inngest<br/>background jobs"]
    end

    UI --> API
    API --> NAV & TUT & VIS & MEM
    NAV --> YT & GM & SB
    TUT --> CL & SB
    VIS --> CL
    MEM --> SB
    API --> J0 & RD & IN
```

### Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, TypeScript), React 19 |
| Database, auth, storage | Supabase: Postgres with `pgvector`, Auth, Storage, row-level security |
| Main model | Claude through the Anthropic TypeScript SDK (`claude-opus-5-5` for teaching, `claude-haiku-5-5` for quick tasks), set by environment variables |
| Video understanding and embeddings | Gemini API |
| Video search and playback | YouTube Data API v3 and the official embedded player |
| Code runner | Judge0 CE, self-hosted on a small VM in production |
| Cache and rate limits | Upstash Redis |
| Background jobs | Inngest |
| Spaced repetition | `ts-fsrs` |
| Tests | Vitest and Playwright |

### Rules the architecture enforces

1. **No key reaches the browser.** Every model, YouTube, Gemini and code-runner call goes through the server.
2. **Verified or silent.** The model cites a segment by record id. The server swaps in the real time or page and strips any time, page or quote it can’t match to a record.
3. **The model decides, code draws.** The model writes a scene plan; a deterministic simulator checks it and the renderer animates it.
4. **Untrusted code never runs on the web servers.** Playground and challenge code runs only in the sandboxed runner.
5. **Every AI feature has an off switch**, and the app still works with less help when it’s off.

### Main data records

| Record | Purpose |
| --- | --- |
| Learner | Login, goals, exam dates, settings |
| Concept | The reviewed topic map: prerequisites and common mistakes |
| Mastery | One row per learner per concept: score, confidence, next review |
| Mistake record | Repeated mistakes that drive targeted re-teaching |
| Format outcome | Which source and format led to a passed check, for personal ranking |
| Source and segment | Each resource, its licence, and the verified start and end time or page |
| Question and attempt | The reviewed quiz bank and the raw evidence behind mastery |

Learners can view, export and delete all of their data. Memory is never used to train outside models.
