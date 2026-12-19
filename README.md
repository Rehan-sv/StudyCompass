<p align="center">
  <img src="docs/images/social-preview.jpg" alt="StudyCompass: Learn anything. Prove it." width="100%" />
</p>

<h1 align="center">StudyCompass</h1>

<p align="center">
  <strong>Find the exact moment. Learn it with live visuals. Prove you got it.</strong><br />
  An AI study companion that takes a learner from “I need to learn X” to proof that they understand X,<br />
  and gets better at teaching that learner every time they use it.
</p>

<p align="center">
  <a href="https://rehan-sv.github.io/StudyCompass/"><img alt="Live demo" src="https://img.shields.io/badge/live_demo-open-d4ff3a?style=for-the-badge&labelColor=0e0e0d" /></a>
  <a href="https://rehan-sv.github.io/StudyCompass/StudyCompass-prototype.html"><img alt="Product demo" src="https://img.shields.io/badge/product_demo-try_it-d4ff3a?style=for-the-badge&labelColor=0e0e0d" /></a>
  <a href="docs/PITCH.md"><img alt="Investor brief" src="https://img.shields.io/badge/investor_brief-read-f1f0ea?style=for-the-badge&labelColor=0e0e0d" /></a>
</p>

<p align="center">
  <a href="https://github.com/Rehan-sv/StudyCompass/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/Rehan-sv/StudyCompass/actions/workflows/ci.yml/badge.svg" /></a>
  <img alt="Status: pre-seed demo" src="https://img.shields.io/badge/status-pre--seed_demo-d4ff3a?labelColor=0e0e0d" />
  <img alt="Launch audience: ages 16 to 25" src="https://img.shields.io/badge/launch-ages_16–25-f1f0ea?labelColor=0e0e0d" />
  <a href="LICENSE"><img alt="License: proprietary" src="https://img.shields.io/badge/license-proprietary-f1f0ea?labelColor=0e0e0d" /></a>
</p>

<p align="center">
  <a href="#try-it-in-30-seconds">Try it</a> ·
  <a href="#the-problem">Problem</a> ·
  <a href="#how-it-works">How it works</a> ·
  <a href="#screens">Screens</a> ·
  <a href="#why-studycompass-wins">Why it wins</a> ·
  <a href="#roadmap">Roadmap</a> ·
  <a href="#run-it-locally">Run locally</a> ·
  <a href="docs/DEPLOYMENT.md">Deploy</a>
</p>

---

## Try it in 30 seconds

1. Open the **[live demo](https://rehan-sv.github.io/StudyCompass/)** and scroll through the five chapters. Sound is optional, but headphones help.
2. Press **Get started** at the end. The camera flies into the login portal.
3. Log in with the demo account, or press **Fill in**:

   | ID | Password |
   | --- | --- |
   | `demo` | `Study@2026` |

4. Explore Home, the Topic navigator, the Learning studio with its AI tutor, the Code playground and Challenges.
5. Then open the **[interactive product demo](https://rehan-sv.github.io/StudyCompass/StudyCompass-prototype.html)** and press **Watch the 1-minute demo** to see the full learning loop play out on its own.

> [!NOTE]
> This is a front-end demo with sample data. The AI, accounts and code runner are not connected yet, and accounts are stored only in your browser. The [roadmap](#roadmap) and [build plan](docs/engineering/master-build-prompt.md) show how each piece becomes real.

## The problem

Students already use AI for nearly everything, but they don’t trust it, and it often doesn’t teach.

- **95%** of UK undergraduates use generative AI, and explaining concepts is the top use ([HEPI 2026](https://www.hepi.ac.uk/wp-content/uploads/2026/03/HEPI-Report-199-Gen-AI-Survey-2026.pdf)).
- **53%** of students worry that AI gives them incorrect information, up from 47% the year before ([Chegg Global Student Survey](https://www.businesswire.com/news/home/20250128439546/en/Chegg-Global-Student-Survey-2025-80-of-Undergraduates-Worldwide-Have-Used-GenAI-to-Support-their-Studies-But-Accuracy-a-Top-Concern), n = 11,706).
- Unguarded AI can hurt learning: in a Wharton study, students who practised with plain GPT-4 scored **17% lower** once it was taken away, while a guarded tutor did no harm ([Wharton](https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education)).
- Students still lose time scrubbing through hour-long lectures and long textbooks to find the one part that matters.

## The solution

**Tell StudyCompass what you need to learn. It jumps to the exact minute of a vetted lecture and the exact page of the official book, teaches it with live visuals, checks that you got it, and remembers what works for you.**

Every claim links to a source you can open. When StudyCompass can’t verify something, it says so instead of guessing.

## How it works

Other tools do one or two of these steps. StudyCompass joins all five into one loop, and its memory makes the loop sharper for each learner over time.

```mermaid
flowchart LR
    A["🔎 Find<br/>exact lecture minute<br/>and book page"] --> B["🎓 Teach<br/>chat + code-drawn<br/>visuals, cited"]
    B --> C["✅ Check<br/>quiz or practice task,<br/>graded on the spot"]
    C --> D["🧠 Remember<br/>what you know, what you miss,<br/>what actually helped"]
    D --> E["🧭 Guide<br/>next topic, spaced review,<br/>study plan"]
    E --> A
```

| Step | What the learner gets |
| --- | --- |
| **Find** | The right segment of a video, or the right section of a book or course page, with a verified timestamp or page. Not a list of links. |
| **Teach** | A short explanation of that segment in chat, with code-driven animations and the source shown beside every claim. |
| **Check** | A short quiz or coding task, graded immediately. Code is run against tests. |
| **Remember** | A record of what the learner has mastered, their repeated mistakes, and which sources and formats actually helped them. |
| **Guide** | The next topic, a review scheduled before they forget, and a plan that fits their exam date. |

## Screens

<table>
  <tr>
    <td width="50%"><img src="docs/images/cover-hero.jpg" alt="Cinematic 3D scroll cover" /><br /><sub><b>Cover.</b> A scroll-driven 3D story through the five steps, with generated sound.</sub></td>
    <td width="50%"><img src="docs/images/cover-find.jpg" alt="Find chapter of the cover" /><br /><sub><b>Chapter 1: Find.</b> The exact lecture minute and book page.</sub></td>
  </tr>
  <tr>
    <td><img src="docs/images/cover-teach.jpg" alt="Teach chapter of the cover" /><br /><sub><b>Chapter 2: Teach.</b> Code-drawn visuals, like a linked list being built.</sub></td>
    <td><img src="docs/images/login.jpg" alt="Login portal" /><br /><sub><b>Login portal.</b> Same 3D world, with log in, sign up and a demo account.</sub></td>
  </tr>
  <tr>
    <td><img src="docs/images/app-home.jpg" alt="Home dashboard" /><br /><sub><b>Home.</b> XP goal, streak, reviews due, study heatmap, today’s plan and a weekly leaderboard.</sub></td>
    <td><img src="docs/images/app-navigator.jpg" alt="Topic navigator" /><br /><sub><b>Topic navigator.</b> Enter an exam and date; get concepts in the order that builds understanding.</sub></td>
  </tr>
  <tr>
    <td><img src="docs/images/app-studio.jpg" alt="Learning studio with AI tutor" /><br /><sub><b>Learning studio.</b> Lesson, video and visual sandbox, with an AI tutor alongside.</sub></td>
    <td><img src="docs/images/app-playground.jpg" alt="Code playground" /><br /><sub><b>Code playground.</b> An editor for 16 languages. JavaScript runs today; the sandboxed runner adds the rest.</sub></td>
  </tr>
  <tr>
    <td><img src="docs/images/app-challenges.jpg" alt="Challenges" /><br /><sub><b>Challenges.</b> Coding problems, quizzes and a daily challenge that earn XP.</sub></td>
    <td><img src="docs/images/demo.jpg" alt="Interactive product demo" /><br /><sub><b>Product demo.</b> The full loop on data structures, with a self-playing 1-minute pitch.</sub></td>
  </tr>
</table>

## Why StudyCompass wins

None of these features is new on its own. AI tutors, cited answers, quizzes and visual lessons all exist. **The edge is the joined loop.** In a scan of 30 products, none does all of find, teach, check and remember for one learner. Three things no rival does today:

1. **A verified timestamp inside a public video for a precise sub-question**, such as “the part that shows deleting a node with two children from a binary search tree”.
2. **Memory of which sources and formats work for each learner**, used the next time it searches and teaches.
3. **Exact, code-driven visuals of the learner’s own example**, such as their own array being sorted step by step. The model decides what to show; deterministic code draws it, so a diagram can never show a wrong pointer.

### Breakthrough features

Several of these already appear in the [product demo](https://rehan-sv.github.io/StudyCompass/StudyCompass-prototype.html) with sample data, and all are scheduled on the [roadmap](docs/ROADMAP.md#breakthrough-features).

| Feature | What it does | Evidence |
| --- | --- | --- |
| **Moment Finder** | Finds the exact start and end time where an idea is taught in a public lecture, including whether a diagram is on screen | Gemini’s API officially accepts public YouTube links and returns timestamps ([docs](https://ai.google.dev/gemini-api/docs/video-understanding)) |
| **Teach the AI** | The learner finds and fixes mistakes made by an AI “student” | Students who diagnosed an AI protégé’s errors gained 0.72 points on a 1 to 6 scale ([BEA 2025](https://aclanthology.org/2025.bea-1.19)) |
| **Predict, then watch** | The visual pauses before each key step and asks what happens next | Passive visuals alone did not raise test scores in an 829-student study ([arXiv](https://arxiv.org/html/2509.26466v1)) |
| **Your own code, animated** | Runs the learner’s code in a sandbox and animates exactly what it does to memory | LLMs can identify misconceptions in student code ([McMining](https://arxiv.org/abs/2510.08827v1)) |
| **Talk it through, live** | An interruptible voice tutor that shares the sandbox with the learner | Live voice APIs support interruption ([Gemini Live](https://ai.google.dev/gemini-api/docs/live-guide)) |
| **Forgetting forecast** | “You’ll start forgetting BST deletion around Friday. A 3-minute review today keeps it.” | Built on FSRS, which needs fewer reviews for the same retention ([Anki manual](https://docs.ankiweb.net/faqs/what-spaced-repetition-algorithm.md)) |
| **Syllabus to course in one minute** | Upload a syllabus; get a full path with a verified moment, book section, sandbox and check for every topic, scheduled to the exam | Combines the features above |

### The trust promise

StudyCompass does not promise “no hallucinations”, because no AI product can. It promises something it can enforce in code:

- **Locations come from the database, never from the model.** The model cites a segment by its record id, and the server swaps in the real time or page. Anything it can’t match is removed before the learner sees it.
- **Three visible trust labels:** “From your source”, “General explanation” and “Not verified”.
- **Visuals are simulated, not drawn by the model**, so they always match what the code would do.
- **A “This is wrong” button** on every card feeds a review queue, and fixes reach every learner.
- **Licensed sources only.** Link and embed; never copy videos or paid books. YouTube is used only through its official API and player.

The full rules are in the [product spec](docs/PRODUCT-SPEC.md#trust-accuracy-and-licensing-rules).

## Who it’s for

StudyCompass is built for anyone who needs to learn something. It launches with **learners aged 16 to 25 studying data structures and algorithms**, from final-year school computer science through university and interview prep, then widens one subject and age band at a time. Learners under 18 get parental-consent flows and memory that stays off until it’s turned on, as the law requires in places like India and the US. Details are in the [spec](docs/PRODUCT-SPEC.md#target-users).

## Business model

| Plan | Who | What they get |
| --- | --- | --- |
| **Free** | Every learner | A daily limit on tutor messages and Topic navigator searches, all visuals, basic memory |
| **Pro**, under $20 a month | Serious students and self-learners | Unlimited use, exam mode, full memory and study plans |
| **Campus**, per seat | Universities and colleges | Teacher spaces, approved sources, class insights, single sign-on |

Every plan has trial reminders and one-tap cancel, because surprise charges are the top complaint in rivals’ one-star reviews. Final prices come from pilot data. See the [investor brief](docs/PITCH.md).

## Roadmap

```mermaid
flowchart LR
    F["<b>Foundations</b><br/>weeks 1–3<br/>topic maps, reviewed segments,<br/>question bank, design system"] --> G1{{"Gate: index reviewed"}}
    G1 --> M["<b>Learning loop MVP</b><br/>weeks 4–10<br/>navigator, lesson + tutor,<br/>sandboxes, check, memory"] --> G2{{"Gate: 95% of shown<br/>times correct"}}
    G2 --> P["<b>Student pilot</b><br/>weeks 11–16<br/>30 to 50 learners vs.<br/>normal search"] --> G3{{"Gate: learning<br/>gain shown"}}
    G3 --> R["<b>Grow</b><br/>week 17 on<br/>all core DSA, creator partners,<br/>paid plan, teacher spaces"]
```

The first version covers three topics (linked lists, stacks and trees). Week counts assume two or three developers and are estimates. Full plan and pilot metrics: [ROADMAP.md](docs/ROADMAP.md).

## What’s in this repository

This repository holds the live front end and the plans for the full product.

| Page | File | What it is |
| --- | --- | --- |
| Cover | [`public/StudyCompass-cover-scroll.html`](public/StudyCompass-cover-scroll.html) | Scroll-driven 3D story built with three.js. All geometry, textures and sound are generated in code. |
| Login portal | [`public/StudyCompass-login.html`](public/StudyCompass-login.html) | Log in, sign up, remember me and a demo account, in the same 3D world |
| App | [`public/StudyCompass-app.html`](public/StudyCompass-app.html) | Home, Topic navigator, Learning studio, Code playground, Challenges, Profile, Settings and Help, in dark and light themes |
| Product demo | [`public/StudyCompass-prototype.html`](public/StudyCompass-prototype.html) | The full learning loop on data structures, with a self-playing pitch |

```text
studycompass/
├── public/                 The live site. Every page is one self-contained HTML file.
├── src/cover/              Source for the cover and login (three.js scene, layout, copy)
├── scripts/                Build, check and local server scripts (no dependencies)
├── docs/
│   ├── PITCH.md            Investor brief
│   ├── PRODUCT-SPEC.md     Full product spec with sources
│   ├── ROADMAP.md          Phases, gates and pilot metrics
│   ├── ARCHITECTURE.md     Today’s site and the target system
│   ├── DEMO-SCRIPT.md      A 3-minute walkthrough for meetings
│   ├── DEPLOYMENT.md       Put it on GitHub and take it live
│   ├── LAUNCH-CHECKLIST.md From demo to real product
│   ├── blueprint/          Every planned screen, block by block
│   └── engineering/        The master build prompt for the full stack
├── .github/                CI, GitHub Pages deploy, issue and PR templates
├── vercel.json             Vercel settings
└── netlify.toml            Netlify settings
```

### Tech

| Today (this demo) | Target product |
| --- | --- |
| Plain HTML, CSS and JavaScript | Next.js 16 and React 19 with TypeScript |
| three.js 0.187 bundled with esbuild | The same cover, ported unchanged |
| Accounts in the browser’s localStorage | Supabase Auth and Postgres with row-level security |
| Sample AI replies | Claude for teaching and tutoring; Gemini for video understanding and embeddings |
| JavaScript runs in the browser | Judge0 sandbox for 16 languages |
| Static hosting | Vercel, Supabase Cloud, Upstash Redis, Inngest |

See [ARCHITECTURE.md](docs/ARCHITECTURE.md) for diagrams.

## Run it locally

Every page is a single HTML file, so you can double-click `public/index.html`. For the full experience, including short links and the 404 page, run the local server. It needs Node.js 20 or later and installs nothing:

```bash
git clone https://github.com/Rehan-sv/StudyCompass.git
cd StudyCompass
npm run dev
# open http://localhost:8080
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Serves `public/` at http://localhost:8080 |
| `npm run build` | Builds the deployable site into `dist/` and stamps in the live address |
| `npm run preview` | Serves `dist/` |
| `npm run check` | Checks that every page exists and every link resolves |
| `npm install && npm run build:cover` | Rebuilds the cover and login from `src/cover/` after you edit them |

## Deploy

| Host | How |
| --- | --- |
| **GitHub Pages** (free) | Settings → Pages → Source: **GitHub Actions**. The included workflow publishes every push to `main`. |
| **Vercel** | [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FRehan-sv%2FStudyCompass) |
| **Netlify** | [![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/Rehan-sv/StudyCompass) |
| **Cloudflare Pages** | Build command `node scripts/build-site.mjs`, output folder `dist` |

Step-by-step instructions, custom domains and the GitHub profile setup are in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Security

The demo login is not real security: accounts and passwords sit in the browser so the flow can be shown without a server. Don’t enter a real password. Real authentication replaces it before launch, as described in the [launch checklist](docs/LAUNCH-CHECKLIST.md). To report a problem privately, see [SECURITY.md](SECURITY.md).

## Team

StudyCompass is built by a three-person founding team covering product and design, front end, and back end and AI.

<!-- Add each founder: name, role, photo and a LinkedIn or GitHub link. Investors look here first. -->

Interested in investing, piloting StudyCompass at your institution, or joining the team? Open an issue titled **“Contact”** and we’ll get back to you.

<!-- Replace the line above with a direct email address once you have one, e.g. founders@yourdomain.com -->

## License

Copyright © 2026 StudyCompass. All rights reserved. The code is shared for viewing and evaluation only; see [LICENSE](LICENSE). Third-party software and fonts are listed in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
