# StudyCompass: master build prompt

Written Dec 18, 2026 for the StudyCompass team. Based on the product spec, the site blueprint and the working front end in this repository.

## How to use this file

> **Paths in this repository.** The prompt below was written before this repository existed and refers to a `reference/` folder. Here is where each item lives now:
>
> | The prompt says | In this repository |
> | --- | --- |
> | `reference/StudyCompass-product-spec.md` | [`docs/PRODUCT-SPEC.md`](../PRODUCT-SPEC.md) |
> | `reference/StudyCompass-site-blueprint.html` | [`docs/blueprint/StudyCompass-site-blueprint.html`](../blueprint/StudyCompass-site-blueprint.html) |
> | `reference/site/*.html` | [`public/`](../../public) |
> | `reference/site/source/` (`main.js`, `template.html`, `login.html`, `build.mjs`) | [`src/cover/`](../../src/cover) and [`scripts/build-cover.mjs`](../../scripts/build-cover.mjs) |

1. Start the Next.js app in a new folder or branch. Keep this repository's `public/`, `src/cover/` and `docs/` beside it as the reference.
2. Open it in your AI coding tool (Claude Code, Cursor, or similar). Paste everything below the line **PROMPT STARTS HERE** as the first message, or save it as `CLAUDE.md` / `AGENTS.md` at the root so the tool reads it every session.
3. Build one phase at a time (section 12). After each phase, ask the tool: "Run the acceptance checks for phase N and show me what fails."
4. Create the accounts in section 9 and put your keys in `.env.local` yourself. Never paste real keys into the chat or commit them.

---

**PROMPT STARTS HERE**

---

## 0. Your role and the ground rules

You are the lead engineer building **StudyCompass**, a web app that takes a learner from "I need to learn X" to proof that they understand X. It finds the exact minute of a vetted lecture or the exact page of an official book, teaches it with a tutor and code-driven visuals, checks understanding with quizzes and coding problems, and remembers what works for each learner.

Three people build this together (section 13). Write code they can read: TypeScript strict mode, small modules, clear names, a short comment only where the reason is not obvious.

**Read these before you write any code:**

- `reference/StudyCompass-product-spec.md`: the product spec. It is the source of truth for behaviour, trust rules, safety rules and the data model.
- `reference/StudyCompass-site-blueprint.html`: the layout plan. Each screen's blocks, build phase (MVP, Pilot, Later) and the service behind it.
- `reference/site/`: the working front end. `StudyCompass-cover-scroll.html` (3D scroll cover), `StudyCompass-login.html` (login and sign-up portal), `StudyCompass-app.html` (main app), and `source/` (the cover and login source: `main.js`, `template.html`, `login.html`, `build.mjs`).

**Rules that never bend:**

1. **Keep the existing look.** The cover, login portal and main app already have a finished design. Port it; do not redesign it. Same colours, fonts (Geist and Geist Mono), spacing, motion, copy, dark and light themes, and layout. No Tailwind restyle, no component-library theme, no new visual language. When in doubt, open the reference HTML in a browser and match it pixel for pixel.
2. **No API key ever reaches the browser.** Every model, YouTube, Gemini and code-runner call goes through our server. Only `NEXT_PUBLIC_*` variables may be read in client code, and none of them may be a secret.
3. **Verified or silent.** A timestamp, page number or quote shown to a learner must come from a database record, never from model output. The model cites by record id; the server swaps in the real location and strips anything it cannot verify (section 7.4).
4. **The LLM decides, code draws.** The model writes a scene plan; a deterministic simulator checks it and a renderer animates it. The model never draws pixels or SVG directly.
5. **Licensed sources only.** Link and embed. Never download, store or re-host videos, transcripts or paid book text. Follow the YouTube rules in spec section "Trust, accuracy and licensing rules".
6. **Untrusted code never runs on our web servers.** Code from the playground and challenges runs only in the sandboxed code runner (section 8).
7. **Placeholders only.** Never write a real key, password or token into code, docs, seeds or tests. Use `.env.example` with empty values.
8. **Every AI feature has an off switch** in Settings, and the app still works (with less help) when it is off.

## 1. What already exists, and what the backend replaces

The front end is a clickable demo with fake data. Here is what each part does today and what it must do after the build.

| Part | Today (in `reference/site/`) | After the build |
| --- | --- | --- |
| Cover (`StudyCompass-cover-scroll.html`) | three.js scroll story, "Get started" flies into the login page | Same page, same animation, served at `/` |
| Login portal (`StudyCompass-login.html`) | Login by ID or email, sign up (name, email, ID, password, confirm), "Remember me", "Forgot password?", demo "Fill in" button. `authApi` in `source/main.js` stores users in localStorage | Same page at `/login`. `authApi.login` and `authApi.signup` call our auth routes (Supabase Auth). Forgot password sends a real reset email |
| App guard | Inline script redirects to login if no `sc-session` in storage | Server-side check in `proxy.ts` and the `(app)` layout. No session in localStorage |
| Home | Greeting, "Continue" card, XP goal ring, streak, reviews due, next exam, quiz accuracy, study activity heatmap, today's tasks, weekly leaderboard | Same layout, real data from the database |
| Topic navigator | "Plan an exam" form (subject, topics, exam date, time per day, level, syllabus upload) builds an ordered concept plan with fake progress steps. "Build all studio materials" fakes lesson, video and visual generation. Saved plans list | The AI builds the plan from the syllabus, the topic map and the learner's mastery. Materials are generated by real jobs with real progress |
| Learning studio | Outline of the plan, tabs for Lesson, Video and Visual sandbox, AI tutor panel with canned replies, "Mark done and continue" | Lesson written by the AI from verified sources with citations and trust labels. Video uses the official YouTube player at a verified start time. Sandbox runs validated scene plans. Tutor streams real answers |
| Code playground | 16 languages; JavaScript runs in the browser, others show "compile service isn't connected" | All 16 languages run in the sandboxed code runner. JavaScript may keep running in a browser Web Worker |
| Challenges | Coding problems table (difficulty filter, search), daily challenge, quizzes that open in a modal, XP rewards | Problems with hidden tests graded by the code runner. Quizzes from the reviewed question bank. XP awarded on the server |
| Profile | Level, XP bar, streak, rank, stats, subjects in progress, badges | Real data |
| Settings | Account, appearance (theme, reduce motion, compact sidebar), learning, notifications, privacy and data (leaderboard visibility, export, delete) | All settings saved to the learner's profile and applied. Export and delete really work |
| Help | FAQ, contact form, report an error, shortcuts | Contact form and error reports saved to a review queue |
| Shell | Sidebar, top bar (search ⌘K, notifications, theme, XP chip, streak chip, profile menu with log out), toasts, modals, keyboard shortcuts | Same, with real notifications, search and log out |

The demo uses a Maths sample (probability, permutations and combinations). The spec's launch subject is data structures and algorithms (DSA): linked lists, stacks and trees first. Seed both: the Maths plan stays as the sample a new learner can try, and DSA is the pilot subject.

Pages from the blueprint that the demo does not have yet: **Onboarding** (`/welcome`), **Progress and memory** (`/progress`) and a **Check** flow. Build them in the existing visual style, reusing the app's cards, tags, buttons, rings and bars.

## 2. Tech stack

Use current stable versions. Check each package's docs before you use an API you are not sure of.

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | **Next.js 16** (App Router, TypeScript, Turbopack), React 19 | The spec recommends Next.js. Server components keep keys on the server. Route handlers stream AI answers |
| Runtime | Node.js 24 LTS, pnpm | |
| Database | **Supabase** Postgres with the `pgvector` extension | One managed service for Postgres, Auth, Storage and Row Level Security (RLS) |
| Auth | **Supabase Auth** (email and password), `@supabase/ssr` for cookie sessions | Matches the existing login and sign-up forms |
| File storage | Supabase Storage | Syllabus uploads, avatars, data exports |
| Main LLM | **Claude** through the official Anthropic TypeScript SDK `@anthropic-ai/sdk` | Teaching, planning, tutoring |
| Video understanding and embeddings | **Gemini API** through `@google/genai` | Officially accepts public YouTube links and returns MM:SS timestamps (Moment Finder). Also gives embeddings for semantic search, so no extra key is needed |
| Video search | **YouTube Data API v3** and the official embedded player | Search and metadata within YouTube's policies |
| Code runner | **Judge0 CE** (default) or **Piston**, behind one adapter | Sandboxed compile and run for 16 languages |
| Cache and rate limits | **Upstash Redis** with `@upstash/ratelimit` | Free-tier caps, per-user limits, short-lived caches |
| Background jobs | **Inngest** (recommended) | "Build all studio materials", source indexing, Moment Finder runs, reminders. MVP may run these inline and add Inngest in the pilot |
| Spaced repetition | `ts-fsrs` | FSRS scheduler for reviews and the forgetting forecast |
| Validation | `zod` | Request bodies and AI structured outputs |
| 3D (cover and login only) | `three@0.187.0` (the version the cover was built with) | Keep the existing scene |
| Motion in the app | The existing CSS transitions; add `motion` only where a new component needs it | Must honour reduced motion |
| Code editor | Keep the existing textarea editor first. Optionally swap in CodeMirror 6 themed with the existing CSS tokens, same layout | |
| Tests | Vitest (unit), Playwright (end to end) | |
| Hosting | Vercel (web app), Supabase Cloud (data), a small Linux VM for the code runner | |
| Errors | Sentry (optional) | No marketing analytics; minors must not be tracked |

**Model choices (set by env so they can change without code edits):**

| Job | Model | Settings |
| --- | --- | --- |
| Teaching, tutor answers, lesson writing, plan building, scene plans | `claude-opus-5-5` (`AI_MODEL_STRONG`) | Streaming. Thinking is always on for this model: do not send `thinking: {type: "disabled"}` or `budget_tokens` (both return 400). Control depth with `output_config.effort`: `low` for tutor chat (speed), `medium` for plans, `high` for lessons |
| Cheap tasks: understanding the request, short-answer grading, mistake tagging, the after-writing claim check, distress check | `claude-haiku-5-5` (`AI_MODEL_FAST`) | The spec asks for a small, fast model for these |
| Moment Finder (timestamps inside public YouTube videos) | Current Gemini Flash model (`GEMINI_VIDEO_MODEL`, the docs use `gemini-3.8-flash` today) | Low media resolution, about 100 tokens per second of video |
| Embeddings for passages and segments | Current Gemini embedding model (`GEMINI_EMBEDDING_MODEL`) | Fix one output size (768) and use it in the `vector(768)` columns |

Optional: a GPT adapter behind the same provider interface (`OPENAI_API_KEY`), only if the team wants to compare providers. It is not needed to launch.

## 3. Folder structure

```text
studycompass/
├─ reference/                     # existing front end, spec, blueprint (read only, never shipped)
├─ app/
│  ├─ (public)/
│  │  ├─ page.tsx                 # "/" cover (3D scroll story)
│  │  ├─ login/page.tsx           # "/login" login and sign-up portal
│  │  └─ auth/
│  │     ├─ callback/route.ts     # email confirmation and password-reset code exchange
│  │     └─ reset/page.tsx        # set a new password
│  ├─ (app)/
│  │  ├─ layout.tsx               # app shell: sidebar, top bar, popovers, toasts; requires a session
│  │  ├─ welcome/page.tsx         # onboarding, first login only
│  │  ├─ home/page.tsx
│  │  ├─ navigator/page.tsx
│  │  ├─ studio/[planId]/[itemId]/page.tsx
│  │  ├─ playground/page.tsx
│  │  ├─ challenges/page.tsx
│  │  ├─ challenges/[slug]/page.tsx
│  │  ├─ progress/page.tsx
│  │  ├─ profile/page.tsx
│  │  ├─ settings/page.tsx
│  │  └─ help/page.tsx
│  ├─ api/
│  │  ├─ auth/login/route.ts            # ID-or-email login, remember me
│  │  ├─ auth/signup/route.ts
│  │  ├─ auth/username/route.ts         # is this ID free?
│  │  ├─ auth/forgot/route.ts
│  │  ├─ plans/route.ts                 # POST build a plan (AI), GET saved plans
│  │  ├─ plans/[id]/materials/route.ts  # POST start building materials, GET progress
│  │  ├─ lessons/[itemId]/route.ts
│  │  ├─ visuals/[itemId]/route.ts
│  │  ├─ moments/route.ts               # find verified video segments for a concept
│  │  ├─ tutor/route.ts                 # streaming tutor answers
│  │  ├─ run/route.ts                   # playground runs
│  │  ├─ submissions/route.ts           # challenge grading
│  │  ├─ quizzes/[id]/attempts/route.ts
│  │  ├─ reviews/route.ts               # due reviews and answers
│  │  ├─ reports/route.ts               # "This is wrong" and contact form
│  │  ├─ me/route.ts                    # profile and settings
│  │  ├─ me/export/route.ts
│  │  ├─ me/delete/route.ts
│  │  ├─ cron/reminders/route.ts        # protected by CRON_SECRET
│  │  └─ inngest/route.ts
│  └─ globals.css                       # tokens and shared classes ported from the reference app
├─ components/
│  ├─ cover/  auth/  shell/  home/  navigator/  studio/  sandbox/
│  ├─ playground/  challenges/  progress/  settings/  ui/
├─ lib/
│  ├─ env.ts                      # zod-validated env; server-only and public parts split
│  ├─ supabase/{browser.ts,server.ts,admin.ts,middleware.ts}
│  ├─ ai/
│  │  ├─ provider.ts              # LLM provider interface
│  │  ├─ claude.ts  gemini.ts     # adapters
│  │  ├─ prompts/                 # system prompts as versioned .ts files
│  │  ├─ schemas.ts               # zod schemas for every structured output
│  │  ├─ citations.ts             # citation enforcement (section 7.4)
│  │  ├─ memory-summary.ts        # ~300-word learner summary per topic
│  │  └─ usage.ts                 # token logging and free-tier caps
│  ├─ navigator/{youtube.ts,moment-finder.ts,books.ts,rank.ts,verify.ts}
│  ├─ runner/{index.ts,judge0.ts,piston.ts,languages.ts}
│  ├─ sim/{types.ts,array.ts,linked-list.ts,stack.ts,queue.ts,binary-tree.ts,bst.ts,combinatorics.ts}
│  ├─ memory/{fsrs.ts,mastery.ts,mistakes.ts,plan-builder.ts}
│  ├─ xp.ts  ratelimit.ts  safety.ts
├─ inngest/{client.ts,functions/*.ts}
├─ supabase/
│  ├─ config.toml
│  ├─ migrations/0001_init.sql …
│  └─ seed.sql
├─ scripts/{seed-topic-maps.ts,index-sources.ts,import-questions.ts}
├─ public/
├─ tests/{unit,e2e}
├─ proxy.ts                       # Next.js 16 request proxy: refresh session, guard routes
├─ .env.example
└─ README.md
```

## 4. Porting the cover and login (keep them identical)

The cover and login are one esbuild bundle (`reference/site/source/main.js`, about 2,000 lines) injected into two HTML templates (`template.html`, `login.html`). They share a three.js scene, a camera path, page-to-page fly-through transitions and sound.

Port them like this:

1. Copy `main.js` to `components/cover/scene.js` (keep it JavaScript; do not rewrite it). Wrap its top-level start-up code in `export function boot({ mode }: { mode: "cover" | "login" })` that returns a `dispose()` function. `dispose()` cancels the animation frame, removes event listeners, disposes the renderer, geometries and textures, and stops audio.
2. Copy the `<body>` markup of `template.html` into `components/cover/CoverMarkup.tsx` and of `login.html` into `components/auth/LoginMarkup.tsx`, converted to JSX with the same ids and class names. Move their `<style>` blocks into `components/cover/cover.css` and `components/auth/login.css` unchanged.
3. `app/(public)/page.tsx` and `app/(public)/login/page.tsx` render a client component that renders the markup and calls `boot()` in `useEffect`, and `dispose()` on unmount. Load Geist and Geist Mono with `next/font/google` and keep the CSS variable names (`--sans`, `--mono`).
4. In `scene.js`, change `LOGIN_HREF` to `/login`, `APP_HREF` to `/home`, and the cover link to `/`. Keep these page changes as full page loads (`window.location`), as today, so the fly-through transition and the WebGL lifecycle behave exactly as in the reference.
5. Replace only `authApi.login` and `authApi.signup` with `fetch` calls to `/api/auth/login` and `/api/auth/signup`. Keep the same return shape `{ ok, error, user }` so the existing UI, error messages and animations keep working. Delete `startSession` writing `sc-session` to storage; the server sets the session cookie.
6. Wire "Forgot password?" to `/api/auth/forgot` and show the reply in the same style as the existing error line.
7. Show the demo "Fill in" button only when `NEXT_PUBLIC_SHOW_DEMO_LOGIN=true` (local and staging). The demo password comes from the seed env, never from code.
8. Keep `sc-sound` and `sc-theme` in localStorage; they are preferences, not secrets.

**Acceptance:** side by side with the reference pages at 1440×900 and 390×844, the cover and login look and move the same, including the "Get started" fly-in, the login and sign-up switch animation, and "Back to cover".

## 5. Porting the main app

1. Move the CSS custom properties (`--acc:#d4ff3a`, `--bg:#050505`, `--panel`, `--line`, `--fg`, `--dim`, `--fire`, `--blue`, `--bad`, `--good`, the light-theme overrides, `--r:16px`, `--top:64px`, `--side:236px`, `--ease`) and the shared classes (`.card`, `.btn`, `.tag`, `.seg`, `.sw`, `.ring`, `.stat`, `.pop`, `.toast`, `.modal`, `.mcq`, `.kick`, `.pulse` and the rest) from `StudyCompass-app.html` into `app/globals.css` unchanged. Page-specific CSS goes into a CSS Module next to that page's components.
2. Turn each `pageX()` template function into a React server component that loads its data, plus small client components for interactive parts. The hash routes become real routes: `#/home` → `/home`, `#/navigator` → `/navigator`, `#/studio` → `/studio/[planId]/[itemId]`, `#/playground` → `/playground`, `#/challenges` → `/challenges`, `#/profile`, `#/settings`, `#/help`.
3. Keep the icon set (`paintIcons` / `ic()` SVGs) as a `<Icon name="…" />` component with the same paths.
4. Keep the theme toggle, compact sidebar, mobile drawer, ⌘K search palette, `?` shortcuts modal, notification popover, profile menu and toasts. Theme and reduced-motion settings save to the profile and also to a cookie so the first paint has the right theme.
5. Replace every hard-coded constant (`S.xp`, `S.streak`, `BOARD`, `NOTIFS`, `PROBLEMS`, `QUIZZES`, `QPOOL`, `CURATED`, `TUTOR`, the fixed date `new Date(2026, 11, 18)`) with data from the database or the APIs below. Use the learner's time zone for "today".
6. Remove the placeholder notes ("Placeholder: …", "isn't connected in this layout yet") as each feature goes live.

## 6. Database schema (Supabase Postgres)

Create this as `supabase/migrations/0001_init.sql` and split later changes into new migrations. Enable RLS on every table. Generate types with `supabase gen types typescript` into `lib/supabase/types.ts`.

```sql
create extension if not exists vector;
create extension if not exists citext;

-- ===== People =====
create type age_band as enum ('under_13','13_15','16_17','18_25','over_25');
create type app_role as enum ('learner','reviewer','admin');

create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username citext unique not null check (username ~ '^[a-zA-Z0-9_.]{3,24}$'),  -- "StudyCompass ID"
  display_name text not null,
  school text,
  date_of_birth date,
  age_band age_band,
  role app_role not null default 'learner',
  timezone text not null default 'UTC',
  onboarded_at timestamptz,
  -- settings
  theme text not null default 'dark' check (theme in ('dark','light')),
  reduce_motion boolean not null default false,
  compact_sidebar boolean not null default false,
  daily_xp_goal int not null default 60,
  studio_start_tab text not null default 'lesson' check (studio_start_tab in ('lesson','video','visual')),
  tutor_open_default boolean not null default true,
  spaced_review boolean not null default true,
  memory_enabled boolean not null default true,      -- false by default for minors (trigger below)
  ai_features jsonb not null default '{"tutor":true,"lessons":true,"moment_finder":true,"visual_plans":true}',
  notify jsonb not null default '{"daily_reminder":true,"streak_risk":true,"leaderboard":false,"weekly_email":true}',
  show_on_leaderboard boolean not null default true,
  -- gamification (written only by server functions)
  xp int not null default 0,
  level int not null default 1,
  streak_current int not null default 0,
  streak_best int not null default 0,
  last_active_date date,
  plan_tier text not null default 'free' check (plan_tier in ('free','pro','campus')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table guardian_consents (               -- minors (16-17 at launch); see spec safety rules
  id uuid primary key default gen_random_uuid(),
  learner_id uuid not null references profiles(id) on delete cascade,
  guardian_email text not null,
  country text not null,
  method text not null,                         -- how consent was verified
  memory_allowed boolean not null default false,
  granted_at timestamptz,
  revoked_at timestamptz
);

create table goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  subject text not null,
  exam_date date,
  level text check (level in ('new','some','revising')),
  created_at timestamptz not null default now()
);

-- ===== Topic map (edited by the team) =====
create table subjects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,                    -- 'dsa', 'maths-probability'
  name text not null
);

create table concepts (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid not null references subjects(id) on delete cascade,
  slug text not null,
  name text not null,
  summary text,
  common_mistakes jsonb not null default '[]',  -- [{code:'loses_head', text:'Loses the head pointer when inserting'}]
  default_minutes int not null default 30,
  unique (subject_id, slug)
);

create table concept_prereqs (
  concept_id uuid references concepts(id) on delete cascade,
  prereq_id uuid references concepts(id) on delete cascade,
  primary key (concept_id, prereq_id)
);

-- ===== Sources and verified locations =====
create type source_type as enum ('video','book','docs','course_page');
create type verify_method as enum ('reviewed','creator_chapter','licensed_transcript','ai_checked');

create table sources (
  id uuid primary key default gen_random_uuid(),
  type source_type not null,
  title text not null,
  creator text,
  publisher text,
  url text not null,
  youtube_video_id text,                        -- only the id; no copied YouTube data
  license text not null,                        -- 'CC BY 4.0', 'CC BY-NC-SA 4.0', 'link-only', ...
  allows_text_reuse boolean not null default false,
  language text not null default 'en',
  min_age_band age_band not null default '16_17',
  published_on date,
  created_at timestamptz not null default now()
);

create table segments (                         -- the verified location of a concept inside a source
  id uuid primary key default gen_random_uuid(),
  source_id uuid not null references sources(id) on delete cascade,
  concept_id uuid not null references concepts(id) on delete cascade,
  start_seconds int, end_seconds int,           -- videos
  chapter text, section text, page int,         -- books and docs
  section_url text,                             -- deep link to the exact section
  verification verify_method not null,
  reviewer_id uuid references profiles(id),
  confirmations int not null default 0,         -- "Was this the right moment?" yes
  corrections int not null default 0,
  verified_at timestamptz not null default now(),
  expires_at timestamptz,                       -- AI-found results: 30 days unless legal review says otherwise
  check ((start_seconds is not null) or (page is not null) or (section_url is not null))
);

create table passages (                         -- short excerpts used to ground lessons (licence permitting)
  id uuid primary key default gen_random_uuid(),
  segment_id uuid not null references segments(id) on delete cascade,
  text text not null check (char_length(text) <= 1200),
  embedding vector(768)
);
create index on passages using hnsw (embedding vector_cosine_ops);

-- ===== Study plans (Topic navigator) =====
create table study_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  subject text not null,
  topics text not null,
  exam_date date not null,
  minutes_per_day int not null,
  level text not null check (level in ('new','some','revising')),
  syllabus_path text,                           -- Storage path in the private 'syllabi' bucket
  color text not null default 'acc',
  archived boolean not null default false,
  created_at timestamptz not null default now()
);

create type mat_status as enum ('none','building','ready','failed');

create table plan_items (
  id uuid primary key default gen_random_uuid(),
  plan_id uuid not null references study_plans(id) on delete cascade,
  position int not null,
  concept_id uuid references concepts(id),      -- null when the topic is not in the map yet
  title text not null,
  why text not null,
  minutes int not null,
  day_number int not null,
  lesson_status mat_status not null default 'none',
  video_status mat_status not null default 'none',
  visual_status mat_status not null default 'none',
  done_at timestamptz,
  unique (plan_id, position)
);

create table lessons (
  id uuid primary key default gen_random_uuid(),
  plan_item_id uuid not null references plan_items(id) on delete cascade,
  body_md text not null,                        -- after citation enforcement
  claims jsonb not null default '[]',           -- [{text, segment_id|null, label:'source'|'general'|'unverified'}]
  check_question_id uuid,
  model text not null,
  prompt_version text not null,
  created_at timestamptz not null default now()
);

create table item_videos (
  plan_item_id uuid references plan_items(id) on delete cascade,
  segment_id uuid references segments(id) on delete cascade,
  rank int not null,
  why_matched text not null,
  primary key (plan_item_id, segment_id)
);

create table visuals (
  id uuid primary key default gen_random_uuid(),
  plan_item_id uuid not null references plan_items(id) on delete cascade,
  kind text not null check (kind in ('array','linked_list','stack','queue','binary_tree','bst','combinatorics')),
  scene jsonb not null,                         -- validated scene plan (section 7.6)
  created_at timestamptz not null default now()
);

-- ===== Tutor =====
create table tutor_threads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  plan_item_id uuid references plan_items(id) on delete set null,
  created_at timestamptz not null default now()
);
create table tutor_messages (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid not null references tutor_threads(id) on delete cascade,
  role text not null check (role in ('user','assistant')),
  content text not null,
  claims jsonb not null default '[]',
  created_at timestamptz not null default now()
);

-- ===== Learner memory =====
create table mastery (
  user_id uuid references profiles(id) on delete cascade,
  concept_id uuid references concepts(id) on delete cascade,
  score real not null default 0 check (score between 0 and 1),
  confidence real not null default 0,
  last_practised timestamptz,
  -- FSRS card state (ts-fsrs)
  fsrs_state smallint not null default 0, stability real, difficulty real,
  reps int not null default 0, lapses int not null default 0,
  due_at timestamptz,
  primary key (user_id, concept_id)
);

create table mistakes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  concept_id uuid not null references concepts(id) on delete cascade,
  mistake_code text not null,
  times_seen int not null default 1,
  last_seen timestamptz not null default now(),
  resolved boolean not null default false,
  unique (user_id, concept_id, mistake_code)
);

create table format_outcomes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  concept_id uuid not null references concepts(id) on delete cascade,
  format text not null check (format in ('video','visual','text','book')),
  source_id uuid references sources(id) on delete set null,
  creator text,
  passed_check_after boolean not null,
  created_at timestamptz not null default now()
);

-- ===== Questions, quizzes, attempts =====
create table questions (
  id uuid primary key default gen_random_uuid(),
  concept_id uuid references concepts(id) on delete cascade,
  type text not null check (type in ('mcq','short','code')),
  prompt text not null,
  options jsonb,                                -- mcq: [{text, mistake_code|null}]
  answer_key jsonb not null,
  explanation text,
  difficulty smallint not null default 2 check (difficulty between 1 and 3),
  status text not null default 'draft' check (status in ('draft','reviewed','retired')),
  author text not null default 'human' check (author in ('human','ai')),
  reviewer_id uuid references profiles(id)
);

create table quizzes (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text not null,
  level text not null check (level in ('Easy','Medium','Hard')),
  minutes int not null,
  icon text not null,
  is_new boolean not null default false
);
create table quiz_questions (
  quiz_id uuid references quizzes(id) on delete cascade,
  question_id uuid references questions(id) on delete cascade,
  position int not null,
  primary key (quiz_id, question_id)
);

create table attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  question_id uuid not null references questions(id) on delete cascade,
  quiz_id uuid references quizzes(id),
  context text not null check (context in ('lesson_check','quiz','review','placement','check')),
  answer jsonb not null,
  correct boolean not null,
  time_ms int, hints_used int not null default 0,
  ai_help_used boolean not null default false,  -- for Proof of learning
  created_at timestamptz not null default now()
);

-- ===== Coding problems =====
create table problems (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  topic text not null,
  difficulty text not null check (difficulty in ('Easy','Medium','Hard')),
  xp int not null,
  statement_md text not null,
  starter_code jsonb not null default '{}'     -- {python:"...", cpp:"..."}
);
create table problem_tests (
  id uuid primary key default gen_random_uuid(),
  problem_id uuid not null references problems(id) on delete cascade,
  stdin text not null,
  expected_stdout text not null,
  is_hidden boolean not null default true
);
create table submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  problem_id uuid not null references problems(id) on delete cascade,
  language text not null,
  code text not null,
  status text not null,                         -- 'accepted','wrong_answer','compile_error','runtime_error','time_limit'
  passed int not null, total int not null,
  runtime_ms int, memory_kb int,
  created_at timestamptz not null default now()
);
create table daily_challenges (
  day date primary key,
  problem_id uuid not null references problems(id),
  bonus_xp int not null default 40
);
create table playground_snippets (
  user_id uuid references profiles(id) on delete cascade,
  language text not null,
  code text not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, language)
);

-- ===== XP, streaks, badges, notifications =====
create table xp_events (
  id bigint generated always as identity primary key,
  user_id uuid not null references profiles(id) on delete cascade,
  amount int not null check (amount > 0),
  reason text not null,                         -- 'concept_done','lesson_check','quiz','problem','task','daily_challenge'
  ref text not null,                            -- id of the thing that earned it
  created_at timestamptz not null default now(),
  unique (user_id, reason, ref)                 -- no farming XP twice for the same thing
);
create table tasks (                            -- "Today" list on Home
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  plan_item_id uuid references plan_items(id) on delete cascade,
  label text not null,
  due_on date not null,
  done_at timestamptz
);
create table badges (id text primary key, name text not null, icon text not null, rule jsonb not null);
create table user_badges (
  user_id uuid references profiles(id) on delete cascade,
  badge_id text references badges(id),
  earned_at timestamptz not null default now(),
  primary key (user_id, badge_id)
);
create table notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  kind text not null,
  body text not null,                           -- plain text; render safely, never as raw HTML
  link text,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

-- ===== Trust, support, usage =====
create table reports (                          -- "This is wrong", contact form
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete set null,
  kind text not null check (kind in ('wrong_answer','wrong_source','wrong_moment','bug','question','idea')),
  target_type text, target_id uuid,
  message text not null,
  status text not null default 'open' check (status in ('open','fixed','rejected')),
  created_at timestamptz not null default now()
);
create table ai_usage (
  id bigint generated always as identity primary key,
  user_id uuid references profiles(id) on delete set null,
  feature text not null,                        -- 'tutor','plan','lesson','visual','moment','grade'
  model text not null,
  input_tokens int not null, output_tokens int not null,
  cache_read_tokens int not null default 0,
  created_at timestamptz not null default now()
);
create table session_events (                   -- analytics; delete after 12 months
  id bigint generated always as identity primary key,
  user_id uuid references profiles(id) on delete cascade,
  action text not null, target text,
  created_at timestamptz not null default now()
);
```

**Server functions** (SQL, `security definer`, `search_path` set, callable only by the service role or by the owner as noted):

- `handle_new_user()` trigger on `auth.users` insert: creates the `profiles` row from `raw_user_meta_data` (`username`, `display_name`, `date_of_birth`). Sets `age_band` from the date of birth, and `memory_enabled = false` for anyone under 18.
- `award_xp(p_user uuid, p_amount int, p_reason text, p_ref text)`: inserts into `xp_events` (ignores a duplicate), adds to `profiles.xp`, recomputes `level`, updates the streak using the learner's time zone (`last_active_date` yesterday → +1, today → no change, older → reset to 1), updates `streak_best`, and checks badge rules. Never award XP from the browser.
- `weekly_leaderboard()`: returns first name, XP this week (Monday 00:00 in UTC) and rank for learners with `show_on_leaderboard = true` and age 18+ (minors see only approved connections, later). Returns no ids or emails.
- `activity_heatmap(p_user uuid)`: counts per day for the last 365 days from `xp_events`, in the learner's time zone.
- `username_available(p_username text)`: boolean.
- `match_passages(query_embedding vector(768), concept uuid, k int)`: nearest passages for one concept.
- `delete_my_account()`: deletes the caller's rows and their Storage files, then the auth user (call from the server with the secret key).

**RLS policies:**

- Learner-owned tables (`profiles`, `goals`, `study_plans`, `plan_items` via the plan, `lessons`/`item_videos`/`visuals` via the plan item, `tutor_*`, `mastery`, `mistakes`, `format_outcomes`, `attempts`, `submissions`, `playground_snippets`, `tasks`, `notifications`, `user_badges`): a user can select and change only their own rows. Users cannot update `xp`, `level`, `streak_*`, `role` or `plan_tier` (use a column-level grant or a trigger that rejects changes outside server functions).
- Content tables (`subjects`, `concepts`, `concept_prereqs`, `sources`, `segments`, `passages`, `quizzes`, `quiz_questions`, `problems`, `badges`, `daily_challenges`): any signed-in user can read; only `reviewer` and `admin` can write. `questions` with `status <> 'reviewed'` are visible only to reviewers. Minors see only `sources` whose `min_age_band` allows them.
- `problem_tests`: learners can read only rows with `is_hidden = false`. Hidden tests are read only by the server with the secret key.
- `reports`: a user can insert and read their own; reviewers read all.
- `ai_usage`, `session_events`: insert from the server only; users read their own.

**Storage buckets:** `syllabi` (private, owner read and write, 10 MB, PDF and images), `avatars` (public read, owner write, 2 MB), `exports` (private, signed URLs that expire in 1 hour).

**Seed (`supabase/seed.sql` plus `scripts/seed-topic-maps.ts`):**

- Subjects DSA and Maths (probability, permutations and combinations).
- DSA concepts for linked lists, stacks and trees with prerequisites and common mistakes. Maths concepts from the demo's 14-concept list (`CURATED` in the reference app) with the same order and reasons.
- The 10 demo problems from `PROBLEMS` with real statements, starter code for Python, JavaScript, C++ and Java, and at least 5 tests each (2 visible, 3 or more hidden).
- The 7 demo quizzes from `QUIZZES`, filled from reviewed questions.
- Badges: 7-day streak, first plan, 10 problems, quiz ace, 30-day streak and the rest shown on the Profile page.
- A demo learner (username `demo`) in local and staging only, with its password read from `DEMO_USER_PASSWORD`.
- A handful of example `sources` and `segments` marked `reviewed`, so the Video tab works before the index is large. Use real, public lectures and set timestamps only after a person on the team has watched and confirmed them.

## 7. Backend services

### 7.1 Auth

- `lib/supabase/browser.ts` (`createBrowserClient` with the publishable key), `server.ts` (`createServerClient` with cookies), `admin.ts` (secret key; import only in server code, add `import "server-only"`).
- `proxy.ts` refreshes the Supabase session on every request and redirects: no session on an `(app)` route → `/login`; a session on `/login` → `/home`; a session without `onboarded_at` → `/welcome`.
- **Login by ID or email** (`POST /api/auth/login { id, password, remember }`): if `id` contains `@`, use it as the email. Otherwise look up the email for that username with the admin client. Then call `signInWithPassword` with the server client so the cookie is set. On any failure return the same message, "That ID and password don't match.", so the reply never reveals whether an ID exists. Rate limit to 5 tries per minute per IP and per ID.
- **Remember me:** when it is off, set the auth cookies as session cookies (no `maxAge`), so the login ends when the browser closes. Store the choice in a small `sc-remember` cookie and apply it in the cookie `setAll` handler.
- **Sign up** (`POST /api/auth/signup { name, email, id, password }`): validate with zod (password at least 8 characters with a letter and a number; the confirm field is checked in the form), check `username_available`, then `auth.signUp` with `options.data = { username, display_name }` and `emailRedirectTo = ${SITE_URL}/auth/callback`. Turn email confirmation on in production. In local development, turn it off so sign-up logs straight in, as the demo does.
- **Age:** add a date-of-birth field to the sign-up form in the existing style. During the pilot (18 to 25), a learner under 18 sees a friendly message that StudyCompass opens to them soon, and no account is created. The 16 and 17 consent flow (spec "Child and teen safety rules") is built before public launch and turns on with `FEATURE_MINOR_ACCOUNTS=true`.
- **Forgot password:** `resetPasswordForEmail` with a redirect to `/auth/reset`, which calls `updateUser({ password })`.
- **Log out:** the profile menu calls `supabase.auth.signOut()` and goes to `/login`.
- **Email sending:** Supabase's built-in email is rate limited and meant for testing. For production, set custom SMTP in the Supabase dashboard (for example Resend).

### 7.2 The LLM provider layer

`lib/ai/provider.ts` defines one interface the product code uses. Product code never imports a vendor SDK directly.

```ts
export interface LLMProvider {
  streamText(opts: {
    model: string; system: SystemBlock[]; messages: ChatMessage[];
    effort?: "low" | "medium" | "high"; maxTokens?: number;
  }): AsyncIterable<{ type: "text"; text: string } | { type: "done"; usage: Usage; stopReason: string }>;

  generateObject<T>(opts: {
    model: string; system: SystemBlock[]; messages: ChatMessage[];
    schema: z.ZodType<T>; effort?: "low" | "medium" | "high";
  }): Promise<{ object: T; usage: Usage }>;
}
```

`lib/ai/claude.ts` implements it with `@anthropic-ai/sdk`. Follow the current Anthropic docs; key points:

- `const client = new Anthropic()` reads `ANTHROPIC_API_KEY` on the server.
- Streaming text: `client.messages.stream({...})`, read `content_block_delta` events with `text_delta`, and forward them to the browser as server-sent events.
- Structured output: `client.messages.parse({ ..., output_config: { format: zodOutputFormat(schema) } })` from `@anthropic-ai/sdk/helpers/zod`, then use `response.parsed_output` (null if parsing failed: retry once, then fail clearly). Do not use assistant-message prefill; it returns 400 on current models.
- On `claude-opus-5-5`, omit `thinking` (it is always on) and set `output_config.effort` explicitly (the default is `medium`).
- Turn on server-side refusal fallback for Opus calls: send them on the beta endpoint with `betas: ["server-side-fallback-2026-07-01"]` and `fallbacks: "default"`. Always check `stop_reason` before reading content. If it is `"refusal"` (Haiku has no server-side fallback), show a calm "I can't help with that one. Try rephrasing, or ask about the lesson." and log it.
- Prompt caching: put the stable rules and the topic map first in `system` with `cache_control: { type: "ephemeral" }`, and the learner's memory summary, passages and question after it. Never put timestamps or request ids before the cache breakpoint. Log `usage.cache_read_input_tokens` to check that caching works.
- Default `max_tokens`: 64000 when streaming, 16000 otherwise; lower only for tiny classification calls.
- Log every call's model, feature and token counts to `ai_usage`.

Reference shape for the tutor stream (check it against the current SDK docs before use):

```ts
const stream = client.beta.messages.stream({
  model: env.AI_MODEL_STRONG,                // "claude-opus-5-5"
  max_tokens: 64000,
  betas: ["server-side-fallback-2026-07-01"],
  fallbacks: "default",
  output_config: { effort: "low" },
  system: [
    { type: "text", text: TUTOR_RULES + topicMapText, cache_control: { type: "ephemeral" } },
    { type: "text", text: memorySummary + passagesBlock },
  ],
  messages,
});
for await (const event of stream) {
  if (event.type === "content_block_delta" && event.delta.type === "text_delta") send(event.delta.text);
}
const final = await stream.finalMessage();   // usage, stop_reason
```

`lib/ai/gemini.ts` implements Moment Finder and embeddings with `@google/genai` (`new GoogleGenAI({})` reads `GEMINI_API_KEY`). The video call passes the YouTube URL as a video input and asks for JSON with start and end times in MM:SS.

### 7.3 Every teaching request carries three things

Before each tutor, lesson or check call, the server builds:

1. **Memory summary** (`lib/ai/memory-summary.ts`): about 300 words for the current concept only, built from `mastery`, open `mistakes`, `format_outcomes`, the learner's level and goal date. Skip it when `memory_enabled` is false.
2. **Verified passages:** `match_passages` for the concept plus the segments linked to the plan item, each labelled with its segment id.
3. **Citation rules** (below).

### 7.4 Citation enforcement (verified or silent)

- Prompt rule: "Cite only with `[[seg:<id>]]` using ids from the passages given. Never write a timestamp, page number or chapter number yourself. Mark general knowledge with `[[general]]`. If you are not sure, say 'I can't verify this.'"
- `lib/ai/citations.ts` post-processes every answer before it is stored or shown (for streams, buffer each sentence before forwarding it):
  - Replace `[[seg:<id>]]` with a citation chip built from the database (title, creator, "at 6:42" or "p. 148", verification label). Drop ids that are not in the passages given.
  - Remove any time pattern (`\b\d{1,2}:\d{2}\b`) or page pattern (`p\.\s?\d+`, `page \d+`) that did not come from a segment.
  - Give every claim a trust label: "From your source", "General explanation" or "Not verified".
- After a lesson is written, the fast model checks each sentence against the passages and marks unsupported ones "Not verified". Track the unsupported-claim rate (pilot target under 2%).

### 7.5 Topic navigator (study plan) and studio materials

**`POST /api/plans`** (form fields from the existing "Plan an exam" card, plus an optional syllabus file):

1. If there is a syllabus, extract its text on the server (PDF text, or the image sent to Claude as an image input). Store the file in the `syllabi` bucket.
2. The fast model turns the topics and syllabus into a structured query: subject, list of topics, level.
3. Match topics to `concepts` in the topic map (exact slug, then embedding similarity). Unmatched topics become plan items with `concept_id = null`.
4. The strong model orders the concepts with `generateObject` and this schema:

```ts
const PlanSchema = z.object({
  items: z.array(z.object({
    title: z.string(), conceptSlug: z.string().nullable(),
    why: z.string().max(140),                 // one line, like the demo copy
    minutes: z.number().int().min(10).max(90),
  })).min(3).max(40),
});
```

5. Code, not the model, checks the order against `concept_prereqs` (a prerequisite must come first; fix it by moving the item), skips or shortens concepts the learner has already mastered (score ≥ 0.85), and assigns `day_number` across the days until the exam with the same rule as `buildPlan()` in the reference: the last item (mixed practice and mock test) on the final day, the rest spread evenly over the days before it, within `minutes_per_day`.
6. Save the plan and items. Stream the four progress steps the demo shows ("Reading your topics and syllabus", "Mapping which concepts depend on which", "Ordering concepts for your level", "Fitting them into your days") as real stages.

**"Build all studio materials"** (`POST /api/plans/[id]/materials`) queues one job per item and material (Inngest). Each job sets the status `building`, then `ready` or `failed`. The Navigator page polls or subscribes (Supabase Realtime on `plan_items`) and updates the Lesson, Video and Visual chips live, as in the demo.

- **Lesson job:** gather the three inputs (7.3), ask the strong model (effort `high`) for a lesson with the demo's structure: "The idea", a key formula or definition, a worked example, a common mistake callout, and one check question. Answer first, then check: never open with questions. Enforce citations, save to `lessons`, and save the check question to `questions` with `author = 'ai'`, `status = 'draft'` (usable for this learner only until reviewed).
- **Video job:** run the segment search (7.7) and save the top 3 to 5 results in `item_videos`.
- **Visual job:** ask for a scene plan (7.6), validate it with the simulator, retry up to twice with the simulator's error message, and save it. If it still fails, mark `failed` and show the built-in example for that structure.

### 7.6 Visual engine (scene plans)

The model returns operations; code checks and draws them.

```ts
type Op =
  | { op: "create_node"; id: string; value: number | string }
  | { op: "set_next"; from: string; to: string | null }
  | { op: "set_head"; to: string | null }
  | { op: "push"; value: number | string } | { op: "pop" }
  | { op: "enqueue"; value: number | string } | { op: "dequeue" }
  | { op: "bst_insert"; value: number } | { op: "bst_delete"; value: number }
  | { op: "swap"; i: number; j: number } | { op: "set"; i: number; value: number }
  | { op: "highlight"; ids: string[] }
  | { op: "predict"; question: string; options: string[]; answerIndex: number }  // "Predict, then watch"
  | { op: "note"; text: string };

type ScenePlan = { kind: "array" | "linked_list" | "stack" | "queue" | "binary_tree" | "bst" | "combinatorics";
                   initial: unknown; steps: Op[]; code?: { lang: string; lines: string[]; lineForStep: number[] } };
```

- `lib/sim/*.ts`: one pure simulator per structure. `apply(state, op)` returns the next state or throws a clear error ("set_next from n9: node does not exist"). `validate(plan)` runs every step. Unit test each simulator heavily: this is what makes a wrong pointer impossible.
- `components/sandbox/`: renders each state with SVG and CSS transitions in the existing sandbox style (`.stage-box`, `.balls`, `.slots`, `.result`): play, pause, step back, speed, the current code line highlighted, and "Your own input" (the learner types an array or list and the simulator runs the same algorithm on it, no AI needed).
- `predict` steps pause and ask; a wrong answer writes to `mistakes`.
- The existing "choose r from n" combinatorics sandbox stays as the `combinatorics` renderer.
- "Teach the AI" (Pip): the model writes a scene plan that contains one deliberate, common mistake from the concept's `common_mistakes`; the learner taps the step where it goes wrong. The simulator confirms which step breaks.

### 7.7 Finding verified video and book segments

`GET /api/moments?concept=<id>&q=<sub-question>`; also used by the video job. Follow spec "Topic Navigator: How it finds video segments" in this order, and stop when there are enough good results:

1. **Reviewed segment index:** `segments` for the concept where verification is `reviewed`, `creator_chapter` or `licensed_transcript`.
2. **YouTube Data API search** (`lib/navigator/youtube.ts`) to fill gaps: `search.list` (costs 100 quota units per call; the default quota is 10,000 units a day), then `videos.list` for duration and the public description. Parse creator chapter marks (lines starting with `0:00`) from the description; a chapter that matches the sub-question becomes a `creator_chapter` segment. Cache API responses in Redis for no longer than YouTube's policies allow (at most 30 days) and never build stored metrics from them.
3. **Moment Finder** (Pilot phase, behind `FEATURE_MOMENT_FINDER`): send up to 10 candidate public video URLs to Gemini and ask where the exact sub-question is taught and whether a diagram is shown on screen. Ask for JSON `{videoUrl, start:"MM:SS", end:"MM:SS", showsDiagram, confidence}`. A second, cheaper check confirms each moment before it is shown. Save as `ai_checked` with `expires_at = now() + 30 days` until a lawyer confirms longer storage is allowed. Analyse each video once and reuse the result for every learner.
4. **Nothing verified:** show the whole video labelled "Whole video, no exact time verified". Never guess a time.

**Ranking** (`lib/navigator/rank.ts`): topic match first, then learning signal (learners who used this segment and passed the check afterwards, reviewer rating, confirmations minus corrections), then personal fit (formats, creators and lengths that helped this learner in `format_outcomes`). View counts only break ties at search time and are never stored. Each card gets a "why it was picked" line, for example "covers the two-children case at 6:42; creator's chapter mark; this creator's videos helped you before".

**Book and docs sections:** search `passages` by embedding within the concept, and link to `segments.section_url`. Show the licence and publisher on every card. Quote only short excerpts, and only from sources whose licence allows it (`allows_text_reuse`).

**Playback:** embed `https://www.youtube-nocookie.com/embed/<id>?start=<s>&end=<e>` with the official player. Below it, ask "Was this the right moment?" Yes increments `confirmations`; No opens a short correction form that goes to `reports` for a reviewer.

### 7.8 Tutor

`POST /api/tutor { threadId?, planItemId, message }` streams server-sent events.

- Answer first with a short worked example, then one quick check question. Keep answers short and paced; never two pages of text.
- For graded homework (the learner says so or pastes an assignment), give a worked example of a similar problem and hints, not the full answer to their problem.
- Help fades as mastery grows (fewer hints when `mastery.score` is high).
- The suggestion chips ("Explain it more simply", "Give me another example", "Quiz me", and one concept-specific chip) send their text as the message.
- Run the distress check (`lib/safety.ts`, fast model) on each learner message. If it finds signs of harm or abuse, the tutor answers with care and shows help resources suited to the learner's age and country. Off-topic or unsafe chats get a short, kind refusal.
- Respect the free-tier limit (section 10).

### 7.9 Check, mastery, memory and reviews

- **Grading:** multiple choice is graded in code; short answers by the fast model with a rubric; code answers by running tests (section 8). Each wrong option or wrong answer maps to a `mistake_code`.
- **Mastery update** (`lib/memory/mastery.ts`): after each attempt, update `score` as a recency-weighted average and update the FSRS card with `ts-fsrs` (correct and quick → Good, correct with hints → Hard, wrong → Again). Write `due_at`.
- **Mistakes:** upsert into `mistakes`; the next lesson and tutor prompt for that concept target open mistakes first.
- **Format outcomes:** when a check follows a video, visual or text lesson, record whether it was passed.
- **Reviews due:** `GET /api/reviews` returns concepts with `due_at <= now()`, one short question each. Home shows the count ("4 reviews due").
- **Forgetting forecast** (Pilot): recall probability per concept for the next 14 days from the FSRS state; Home shows one nudge ("You'll start forgetting BST deletion around Friday. A 3-minute review today keeps it.").
- **Progress page** (`/progress`, Pilot): the one-sentence summary, key numbers, a concept map coloured by mastery (Not yet, Started, Getting there, Mastered), concept detail, the forecast, "What StudyCompass knows about you" (every memory item in plain words with edit, export and delete), and "Proof of learning" export (what they studied, which sources, and what they answered without AI help).

### 7.10 XP, streaks, leaderboard, notifications

- XP values match the demo: concept done +20, lesson check correct +10, quiz +10 per correct answer, task +5, problems +10/+25/+50 by difficulty, daily challenge bonus +40. Always awarded through `award_xp` from server routes after the action is verified (for example, a problem only after all tests pass).
- The top bar's XP chip, today's goal bar and the streak chip read from the profile, and update after each award (return the new totals from the route).
- Notifications: `/api/cron/reminders` (Vercel Cron, hourly, protected by `CRON_SECRET`) creates the daily study reminder at 6 PM local time, the streak-at-risk alert two hours before local midnight, review-due notices, and leaderboard changes when the learner opted in. The weekly summary email comes later.

## 8. Code execution service

Untrusted code runs only in a sandboxed runner on its own machine. The web app calls it from the server.

**Adapter** (`lib/runner/index.ts`):

```ts
export interface CodeRunner {
  languages(): Promise<RunnerLanguage[]>;
  run(req: { language: LangKey; code: string; stdin: string }): Promise<RunResult>;
  runBatch(reqs: { language: LangKey; code: string; stdin: string }[]): Promise<RunResult[]>;
}
type RunResult = { status: "ok" | "compile_error" | "runtime_error" | "time_limit" | "memory_limit" | "internal_error";
                   stdout: string; stderr: string; compileOutput?: string; timeMs?: number; memoryKb?: number; exitCode?: number };
```

`CODE_RUNNER=judge0` (default) or `piston` picks the implementation.

**The 16 playground languages** (keys from `LANGS` in the reference app): python, javascript, typescript, c, cpp, java, csharp, go, rust, kotlin, swift, ruby, php, r, sql (SQLite), bash. Do not hard-code runner language ids. On start-up, call the runner's languages endpoint (`GET /languages` on Judge0, `GET /api/v2/runtimes` on Piston), map each key to the best matching name and version, cache the map in Redis for a day, and hide a language in the dropdown if the runner does not offer it. Show the real version in the dropdown label.

**Judge0 CE:**

- Development: Judge0 CE on RapidAPI (free Basic plan). Headers `X-RapidAPI-Key: $JUDGE0_RAPIDAPI_KEY` and `X-RapidAPI-Host: judge0-ce.p.rapidapi.com`.
- Production: self-host Judge0 CE (latest release, v1.13.1 today) with Docker Compose on a dedicated Linux VM (Ubuntu 22.04 recommended; Judge0 needs cgroup v1, so set `systemd.unified_cgroup_hierarchy=0` in GRUB and reboot). In `judge0.conf` set random `REDIS_PASSWORD` and `POSTGRES_PASSWORD`, set `AUTHN_HEADER=X-Auth-Token` and a long random `AUTHN_TOKEN`, and set `ALLOW_ENABLE_NETWORK=false`. Put it behind HTTPS and allow requests only from the web app.
- Calls: `POST /submissions?base64_encoded=true&wait=true` for single runs, `POST /submissions/batch?base64_encoded=true` then poll `GET /submissions/batch?tokens=…` for test suites. Send code and stdin as base64.
- Limits per run: CPU time 5 s (default), wall time 10 s, memory 256 MB, output 64 KB, no network.

**Piston (alternative):** self-host with Docker and install the language packages you need. The public emkc.org Piston API is no longer open (since Feb 15, 2026, keys are granted only to non-commercial projects), so do not plan on it. Call `POST $PISTON_URL/api/v2/execute` with `{ language, version, files: [{ name, content }], stdin, run_timeout, compile_timeout }`.

**`POST /api/run`** (playground): sign-in required, zod-validated, code at most 64 KB, stdin at most 16 KB, rate limit 10 runs a minute per user. Save the code to `playground_snippets` (debounced) so it survives reloads. JavaScript may still run in the browser, but move it into a Web Worker with a time limit so a loop cannot freeze the page.

**`POST /api/submissions`** (challenges): load all tests with the admin client, run them as one batch, compare trimmed stdout line by line, save the `submissions` row, and award XP once when all pass. Show the learner results for visible tests and only pass or fail counts for hidden ones.

**Later (Pilot): "Your own code, animated"** runs the learner's linked-list, stack or tree code with a small tracing harness in the runner that prints each state change as JSON, which the simulator turns into a scene plan. The tutor names the misconception, not just the bug.

## 9. Environment variables and API keys

Commit `.env.example` with every name and empty values. Put real values in `.env.local` (never committed) and in the Vercel project settings. Validate them at start-up in `lib/env.ts` with zod so a missing key fails loudly.

```bash
# ---------- App ----------
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SHOW_DEMO_LOGIN=false        # true only in local and staging
DEMO_USER_PASSWORD=                      # seed only; local and staging
CRON_SECRET=                             # long random string

# ---------- Supabase ----------
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=    # sb_publishable_... (safe in the browser)
SUPABASE_SECRET_KEY=                     # sb_secret_... (server only, bypasses RLS)

# ---------- AI ----------
ANTHROPIC_API_KEY=
AI_MODEL_STRONG=claude-opus-5-5
AI_MODEL_FAST=claude-haiku-5-5
GEMINI_API_KEY=
GEMINI_VIDEO_MODEL=gemini-3.8-flash      # check the Gemini docs for the current Flash model
GEMINI_EMBEDDING_MODEL=                  # current Gemini embedding model, output size 768
OPENAI_API_KEY=                          # optional, only if you add the GPT adapter

# ---------- YouTube ----------
YOUTUBE_API_KEY=

# ---------- Code runner ----------
CODE_RUNNER=judge0                       # judge0 | piston
JUDGE0_URL=                              # self-hosted, e.g. https://runner.yourdomain.com
JUDGE0_AUTH_TOKEN=                       # matches AUTHN_TOKEN in judge0.conf
JUDGE0_RAPIDAPI_KEY=                     # development only, if using RapidAPI instead of JUDGE0_URL
JUDGE0_RAPIDAPI_HOST=judge0-ce.p.rapidapi.com
PISTON_URL=                              # only if CODE_RUNNER=piston

# ---------- Cache, rate limits, jobs ----------
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
INNGEST_EVENT_KEY=
INNGEST_SIGNING_KEY=

# ---------- Optional ----------
SENTRY_DSN=
FEATURE_MOMENT_FINDER=false
FEATURE_MINOR_ACCOUNTS=false
```

**Where to get each key** (free tiers are enough to build and pilot):

| Key | Where | Steps |
| --- | --- | --- |
| Supabase URL, publishable key, secret key | supabase.com/dashboard | New project → Project Settings → API Keys. Use the new publishable (`sb_publishable_…`) and secret (`sb_secret_…`) keys; the legacy `anon` and `service_role` keys are being deprecated in early 2027. For local work, `supabase start` prints local keys |
| `ANTHROPIC_API_KEY` | platform.claude.com (Claude Console) | Sign in → API keys → Create key. Set a monthly spend limit. For local scripts you can run `ant auth login` instead of a key; the deployed app needs the key |
| `GEMINI_API_KEY` | aistudio.google.com | Get API key → Create API key (it makes or uses a Google Cloud project). The YouTube video feature is in preview; free tier allows 8 hours of YouTube video a day |
| `YOUTUBE_API_KEY` | console.cloud.google.com | Create or pick a project → APIs & Services → Library → "YouTube Data API v3" → Enable → Credentials → Create credentials → API key → restrict it to YouTube Data API v3. Apply for a quota increase before launch |
| `JUDGE0_RAPIDAPI_KEY` (development) | rapidapi.com | Search "Judge0 CE" → Subscribe to the free Basic plan → copy `X-RapidAPI-Key` |
| `JUDGE0_URL`, `JUDGE0_AUTH_TOKEN` (production) | Your own VM | Section 8. Make the token yourself with `openssl rand -hex 32` |
| Upstash Redis URL and token | console.upstash.com | Create database → REST API section → copy URL and token |
| Inngest keys | app.inngest.com | Create app → Event key and Signing key. Local development uses `npx inngest-cli dev` and needs no keys |
| `CRON_SECRET` | Make it yourself | `openssl rand -hex 32`, then add it in Vercel |
| `SENTRY_DSN` (optional) | sentry.io | New Next.js project → copy DSN |
| SMTP for auth emails (production) | resend.com, then Supabase | Resend → API key and verified domain → Supabase → Authentication → SMTP settings |

## 10. Security, limits and privacy

- RLS on every table, tested: write a test that a second user cannot read or change the first user's plans, attempts, memory or submissions.
- Free-tier caps (configurable): 30 tutor messages and 10 plan or material builds a day, unlimited visuals. Enforce with Upstash and show an honest "You've used today's free tutor messages" message, never a surprise paywall.
- Rate limits: login, sign-up, forgot password, `/api/run`, `/api/submissions`, `/api/tutor`.
- Validate every request body with zod. Escape all model and user text when rendering; render markdown with a sanitiser. The demo's `innerHTML` templates must become React rendering.
- Uploads: check type and size on the server; store in private buckets.
- Export (`/api/me/export`): a ZIP or JSON of everything the learner has, delivered through a signed URL. Delete (`/api/me/delete`): confirm in a modal, then `delete_my_account()`. Both from Settings → Privacy and data.
- Memory privacy: learners can view, edit and delete memory items. Memory is never used to train outside models; use providers under API terms that exclude training on API data.
- Minors: no ads, no marketing tracking, no public profiles, not on the public leaderboard, memory off by default, video only from the reviewed index (no live search, no Moment Finder on open search), stricter tutor filters.
- Delete `session_events` older than 12 months (scheduled job).
- Headers: a strict Content Security Policy that allows YouTube embeds (`youtube-nocookie.com`), Google Fonts, Supabase and our own origin only.

## 11. Performance and accessibility

- First tutor words within 1 second of sending (stream; low effort; cached system prompt). First Navigator result within 3 seconds (stream progress and cards as they are ready).
- 60 frames per second for animations on a mid-range laptop. Reduced motion (system setting or the Settings switch) swaps movement for fades everywhere, including the cover.
- Keyboard first: keep every shortcut in the reference app's `?` modal. Every screen works on a phone; the sidebar becomes the existing drawer.
- Lighthouse on `/home`: performance 90+, accessibility 95+.

## 12. Build order

Each phase ends with acceptance checks. Do not start the next phase until they pass. Weeks assume three developers working part-time and are estimates.

| Phase | What to build | Acceptance checks |
| --- | --- | --- |
| **0. Setup** (week 1) | Repository, Next.js 16, TypeScript strict, ESLint, Prettier, Vitest, Playwright, `lib/env.ts`, Supabase project and local CLI, migration 0001 and seed, GitHub Actions (lint, typecheck, unit tests, build), Vercel preview deploys | `pnpm build` passes; `supabase db reset` loads schema and seed; a preview URL deploys |
| **1. Cover, login, auth** (weeks 1 to 2) | Section 4 port; auth routes; `proxy.ts`; log out; forgot password | Visual match with the reference; sign up, log in by ID and by email, remember me on and off, forgot password and log out all work end to end in Playwright |
| **2. App shell and data pages** (weeks 2 to 3) | Shell, Home, Profile, Settings, Help, Onboarding, notifications popover, ⌘K search, XP and streak server functions | Every number on Home and Profile comes from the database; settings persist after reload; onboarding shows once |
| **3. Code playground and runner** (weeks 3 to 4) | Runner adapter, Judge0 (RapidAPI in dev), `/api/run`, language map, snippets, JavaScript Web Worker | Hello-world and stdin programs run in all 16 languages (or the language is hidden with a reason); an infinite loop stops at the time limit |
| **4. Challenges and quizzes** (weeks 4 to 5) | Problems with hidden tests, submissions, daily challenge, quizzes from the question bank, XP awards, leaderboard | A correct solution is accepted and gives XP once; a wrong one shows which visible test failed; quiz results update XP and accuracy |
| **5. AI layer and tutor** (weeks 5 to 6) | Provider interface, Claude adapter, prompts, citation enforcement, usage logging, free-tier caps, distress check, tutor streaming | Tutor streams within 1 s; a reply with a made-up timestamp has it removed; caps work; refusals show the calm message |
| **6. Topic navigator and studio** (weeks 6 to 8) | Plan building, materials jobs (Inngest), lessons with citations and trust labels, visual engine with simulators for array, linked list, stack and the combinatorics sandbox, "Predict, then watch", "Teach the AI", Mark done | A plan for the demo Maths topics and for DSA linked lists is built, materials reach "ready" live, every lesson claim has a label, an impossible scene plan is rejected by the simulator |
| **7. Verified video** (weeks 8 to 10) | Reviewed segment index and a simple reviewer screen (add or edit segments, review reports), YouTube search, creator chapters, ranking, embedded player at the verified time, "Was this the right moment?" | 95% of shown times correct on a 50-item spot check; nothing unverified shows a time |
| **MVP gate** (week 10) | Full loop on linked lists, stacks and trees | Spec MVP gate: 95% of shown times correct |
| **8. Memory and progress** (weeks 11 to 13) | Mastery, mistakes, format outcomes, FSRS reviews, forgetting forecast, Progress page, Proof of learning, export and delete, tree and BST sandboxes | Reviews come back on schedule; memory items can be edited and deleted; export downloads everything |
| **9. Pilot features** (weeks 13 to 16) | Moment Finder behind its flag, syllabus upload to plan, "Your own code, animated", error report queue, minor consent flow behind its flag, production Judge0 on a VM, custom SMTP | Pilot with 30 to 50 students; metrics from spec "Build order and metrics" are tracked |
| **Later** | Voice tutor (Gemini Live), audio overview, teacher space, parent dashboard, friends and challenges, paid plan and billing with trial reminders and one-tap cancel, mobile app | |

## 13. Team split (3 members)

Agree the shared contracts on day one: `lib/supabase/types.ts` (generated), `lib/ai/schemas.ts`, `lib/sim/types.ts`, `lib/runner/index.ts`, and the request and response types of every route in `app/api`. Each person owns their folders, reviews one other person's pull requests, and nobody merges to `main` without a green CI run.

| | Member 1: Front end and design | Member 2: Backend, data and platform | Member 3: AI and learning engine |
| --- | --- | --- | --- |
| Owns | `app/(public)`, `app/(app)` pages, `components/`, `app/globals.css`, `components/sandbox` renderer | `supabase/`, `lib/supabase`, `proxy.ts`, `app/api/auth`, `app/api/me`, `lib/runner`, `app/api/run`, `app/api/submissions`, `lib/xp.ts`, `lib/ratelimit.ts`, CI and deployment | `lib/ai`, `lib/navigator`, `lib/sim` simulators, `lib/memory`, `app/api/tutor`, `app/api/plans`, `app/api/lessons`, `app/api/visuals`, `app/api/moments`, `inngest/` |
| Phase 0 to 2 | Port the cover and login without visual changes; port the shell, Home, Profile, Settings, Help; build Onboarding | Supabase schema, RLS, seed, auth routes, server functions (XP, streak, leaderboard, heatmap), env and CI | Provider interface and Claude adapter, prompt files, citation enforcement with tests, topic map seed for DSA and Maths |
| Phase 3 to 5 | Playground and Challenges UI, quiz modal, tutor panel streaming UI, citation chips and trust labels | Judge0 setup and adapter, `/api/run`, grading, problems and tests seed, rate limits, free-tier caps | Tutor route, memory summary, distress check, question generation and grading, usage logging |
| Phase 6 to 7 | Navigator live progress, studio tabs, sandbox renderer and controls, video player and "right moment" prompt, reviewer screen UI | Realtime for plan items, Storage buckets and uploads, reviewer roles, reports queue, YouTube cache in Redis | Plan builder, materials jobs, lesson writer, scene plans and simulators, YouTube search, chapter parsing, ranking |
| Phase 8 to 9 | Progress page, forecast chart, Proof of learning view, accessibility and performance pass | Export and delete, production Judge0 VM, SMTP, Sentry, minor consent data model, security tests | FSRS and mastery, mistakes, format outcomes, Moment Finder, "Your own code, animated" tracer |

Weekly: a 30-minute demo of the full loop on the preview URL, and a list of what blocks whom.

## 14. Deployment

1. **Supabase:** create staging and production projects. Run `supabase link` and `supabase db push` from CI on merge to `main` (staging) and on a release tag (production). Turn on Point-in-Time Recovery or daily backups for production. Set the site URL and redirect URLs (`/auth/callback`, `/auth/reset`) in Authentication settings. Set custom SMTP for production.
2. **Vercel:** import the GitHub repository. Add all env vars for Preview (staging Supabase, RapidAPI Judge0) and Production (production Supabase, self-hosted Judge0). Add the cron job for `/api/cron/reminders` (hourly) in `vercel.json`. Connect the domain.
3. **Code runner VM:** a 2 vCPU, 4 GB Linux VM (any provider) running Judge0 CE with Docker Compose as in section 8, behind Caddy or Nginx with HTTPS, firewalled so only the web app can reach it. Monitor it and restart on failure.
4. **Upstash and Inngest:** one Redis database per environment; connect Inngest to the Vercel project.
5. **Google:** restrict the YouTube key to the YouTube Data API, and set budget alerts on the Google Cloud and Anthropic accounts.
6. **Before the pilot:** run the RLS tests, the Playwright suite and a manual check of every screen on a phone, then tag a release.

## 15. Definition of done for every feature

- Matches the reference look, works on desktop and phone, in dark and light themes, with reduced motion.
- No secret in client code (`grep` the client bundle for key prefixes in CI).
- Request validated, rate limited where needed, RLS covers the data.
- Unit tests for logic (simulators, plan scheduling, citation enforcement, grading, XP); one Playwright test for the main path.
- Errors show a friendly message in the existing toast style, never a blank screen.
- The AI part can be switched off in Settings and the page still works.

Start with phase 0. Before you write code, read the three reference files, then reply with: your plan for phase 0 and 1, any conflicts you found between the spec and the existing front end, and the questions you need answered.
