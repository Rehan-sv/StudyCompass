# StudyCompass product spec

Dec 16, 2026 · StudyCompass team

## Vision

StudyCompass takes a learner from “I need to learn X” to proof that they understand X, and it gets better at teaching that specific learner each time they use it.

**One-line pitch:** Tell StudyCompass what you need to learn, and it jumps to the exact minute of a vetted lecture and the exact page of the official book, teaches it with live visuals, checks that you got it, and remembers what works for you.

Other tools do one or two of these steps. StudyCompass joins five steps into one loop, and memory makes the loop sharper for each learner over time:

1. **Find.** It locates the right segment of a video or the right section of a book or course page, with a verified timestamp or page. It does not return a list of links.
2. **Teach.** It explains that segment in chat, with code-driven animations and the source shown beside every claim.
3. **Check.** It gives a short quiz or practice task and grades it.
4. **Remember.** It records what the learner now knows, what they still miss, and which sources and formats actually helped them.
5. **Guide.** It picks the next topic, schedules review before the learner forgets, and fits it into their study plan.

**Design principles**

- **Verified or silent.** Every timestamp, page and quote shown to a learner points to a real place in a real source. When the system can’t verify a location, it says so.
- **Evidence over labels.** Personalisation comes from what the learner did (quiz results, which explanation fixed a mistake, where they stopped watching). It does not come from self-declared “learning styles”, which research does not support.
- **One clear action per screen.** Each screen asks the learner to do one thing. Animations show state changes and never just decorate.
- **The LLM decides, code draws.** The model picks what to explain and which steps to animate. Deterministic code renders the visual, so a linked-list diagram can never show a wrong pointer.
- **Licensed sources only.** Link and embed. Never copy videos or paid books.

## Target users

StudyCompass is for anyone who needs to learn something, at any age, from a young child learning to read to a researcher. It launches with learners aged 16 to 25 studying data structures and algorithms (DSA), from final-year school computer science to university and early career, and widens one age band at a time. The pilot runs with 18 to 25 year olds first, and 16 and 17 year olds join once their consent flow is built, before public launch. Each band gets its own topic maps, sources, tone and safety settings.

| Segment | Who they are | What they need most | When we serve them |
| --- | --- | --- | --- |
| Launch, ages 16 to 25 | Final-year school CS students, university and college CS students, early-career learners and interview prep | The right explanation fast, practice, exam and interview readiness | Pilot with 18 to 25; 16 and 17 added before public launch |
| Adults over 25 | Bootcamp learners, job switchers, lifelong learners | A path through scattered videos and docs | Open from launch, not the marketing focus |
| Other subjects for 16 to 25 | STEM first, then humanities | The same loop with new topic maps | After the pilot proves the loop |
| Teens, 13 to 15 | Secondary school students | Homework help that teaches, exam prep, safe content | After the teen safety work is done |
| Children, under 13 | Primary and middle school learners, with a parent or school account | Short, playful, voice-first lessons, picture-based visuals, adult oversight | After the child safety and consent work is done |
| Teachers and parents | Instructors, parents of young learners | Approved sources, progress insight, controls | With the school and child releases |

**What students want.** Students already use AI almost universally. What they lack is AI they can trust, that their university allows, and that teaches instead of just answering.

| Student need | Evidence | Feature that answers it |
| --- | --- | --- |
| Help they can trust | 53% of students fear incorrect AI information, up from 47% ([Chegg survey](https://www.businesswire.com/news/home/20250128439546/en/Chegg-Global-Student-Survey-2025-80-of-Undergraduates-Worldwide-Have-Used-GenAI-to-Support-their-Studies-But-Accuracy-a-Top-Concern), n=11,706); hallucinations are a main reason students hold back ([HEPI 2026](https://www.hepi.ac.uk/wp-content/uploads/2026/03/HEPI-Report-199-Gen-AI-Survey-2026.pdf)) | Every claim linked to a source, trust labels, “I can’t verify this” instead of guessing |
| Clear explanations of concepts | Almost two-thirds use AI to explain concepts, the top use ([HEPI 2026](https://www.hepi.ac.uk/wp-content/uploads/2026/03/HEPI-Report-199-Gen-AI-Survey-2026.pdf)) | Short, paced, visual lessons tied to the exact video moment or book page |
| Fast help, not a quiz in return | In a Tennessee trial, most students stopped using Khanmigo when it asked questions instead of helping ([KQED](https://www.kqed.org/mindshift/66662/students-didnt-get-answers-from-khanmigo-they-didnt-want-its-questions-either)) | Answer first with a short worked example, then one quick check |
| Tools built for learning | 50% want education-specific tools and 49% want human expertise in answers ([Chegg](https://www.businesswire.com/news/home/20250128439546/en/Chegg-Global-Student-Survey-2025-80-of-Undergraduates-Worldwide-Have-Used-GenAI-to-Support-their-Studies-But-Accuracy-a-Top-Concern)); only 38% of UK students say their university provides one ([HEPI 2026](https://www.hepi.ac.uk/wp-content/uploads/2026/03/HEPI-Report-199-Gen-AI-Survey-2026.pdf)) | Human-reviewed segment index, teacher-approved sources, campus licence |
| Protection from cheating accusations | HEPI free-text answers show anxiety about false accusations and losing skills | Proof-of-Learning record of what was studied and answered without AI help |
| Control over generated content | Students report switching off AI that dumps generated content ([Elevated](https://www.elevatedmagazines.com/single-post/ai-study-features-why-students-are-turning-them-off), a signal only) | Learners make and edit their own cards with AI help; every AI feature has an off switch |
| No billing traps | One-star reviews of StudyFetch and Brilliant centre on surprise charges, hard cancellation and chat caps ([StudyFetch](https://uk.trustpilot.com/review/studyfetch.com), [Brilliant](https://uk.trustpilot.com/review/brilliant.org?page=2)) | Generous free tier, trial reminders, one-tap cancel, a human on support |

The study habits that work best are practice testing and spaced practice, the only two rated high-utility in the [Dunlosky review](https://www.psychologicalscience.org/news/releases/which-study-strategies-make-the-grade.html). The Check step and spaced reviews are built on them. Guardrails matter too: plain GPT-4 cut exam scores by 17% once it was taken away, while a guarded tutor did no harm ([Wharton](https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education)).

## Competitive landscape

None of StudyCompass’s individual features is new on its own. AI tutors, cited answers, quizzes, flashcards and visual lessons all exist. The edge is the joined loop: find the exact segment, teach it visually, check understanding, and remember what worked, all for one learner. No product in the 30-product scan does all four.

| Product | What it does well | What it leaves open for StudyCompass |
| --- | --- | --- |
| [Gemini Notebook (formerly NotebookLM)](https://workspace.google.com/intl/en_us/products/gemini-notebook/) | Cited answers from sources the user adds; imports YouTube transcripts | The learner must find and add the sources; no learner memory or practice loop |
| [LearnHarness](https://github.com/amosblomqvist/learnharness) | Adaptive sessions, a learning graph, interactive visuals | Open-source project, not a product; no verified video and book finder |
| [ChatGPT Study Mode](https://chatgpt.com/features/study-mode/) | Guided questions and quizzes in a chat everyone already uses | No verified source locations; memory is general, not a learning record |
| [YouLearn](https://www.youlearn.ai/) | Tutoring over videos, PDFs and lectures the learner uploads | Works on what the learner brings; does not find the best segment |
| [StudyFetch](https://www.studyfetch.com/tools) | Many study tools built on uploaded course material | Upload-first; no discovery or visual simulations |
| [Khanmigo](https://www.khanacademy.org/khanmigo) | Tutoring tied to a trusted content library | Limited to Khan Academy content |
| [Brilliant](https://brilliant.org/faq/) | Polished interactive visual lessons | Fixed hand-built courses; no open-ended questions or outside sources |
| [Quizlet](https://quizlet.com/features/ai-study-tools), [Knowt](https://help.knowt.com/en/articles/16905163-what-s-included-in-the-free-plan-for-students), [RemNote](https://help.remnote.com/en/articles/10103884-ai-tutor-chat) | Flashcards and spaced repetition | Practice without teaching or finding sources |

**What to borrow, so StudyCompass is never worse on the basics**

| Feature | Seen in | Why it matters |
| --- | --- | --- |
| Chat over the learner’s own uploads, with citations | Gemini Notebook, YouLearn | Students now expect it |
| Spaced-repetition review queue | RemNote, Knowt, Anki | One of the two highest-value study techniques |
| Streaks, friend challenges, leaderboards | Gizmo, Duolingo | Gizmo reached 13 million users with these ([TechCrunch](https://techcrunch.com/2026/04/15/ai-learning-app-gizmo-levels-up-with-13m-users-and-a-22m-investment/)) |
| Polished interactive visual lessons | Brilliant | The moment that impresses in a demo |
| Audio overview of a topic | Gemini Notebook, YouLearn | Study on the commute; cheap to add |
| Photo of a problem, stepwise help | Gauth, Brainly | The most common way school students start |
| Teacher space with approved materials | Khanmigo, MagicSchool | The route to campus licences |

**What no rival does, and StudyCompass will.**

- Return a verified timestamp inside a public video for a precise sub-question, such as “the part of a video that shows deleting a node from a binary search tree”.
- Learn which sources and formats work for each learner, and use that the next time it searches.
- Draw exact, code-driven visuals of the learner’s own example, such as their own array being sorted step by step.

**Where the top rivals are weak**

| Rival | Weakness, with evidence | StudyCompass answer |
| --- | --- | --- |
| Gemini Notebook | University of Michigan instructors found it fills gaps with “benignly incorrect” text and makes slides with errors ([UMich LSA](https://sites.lsa.umich.edu/learningteachingconsulting/2026/03/12/a-critical-look-at-notebooklm/)); it only knows what the learner uploads | Find the source for the learner, then check they learned it. Don’t compete on “chat with your PDF”, which Google gives away |
| LearnHarness | Desktop install, users bring their own API and search keys, built for power users ([GitHub](https://github.com/amosblomqvist/learnharness)). Its AGPL licence means its code can’t go into a closed product | The same teaching loop with zero setup on web and phone, plus verified sources |
| ChatGPT Study Mode | Edutopia’s test found two pages of dense text for one question and pacing that assumed mastery ([Edutopia](https://www.edutopia.org/article/putting-chatgpts-study-mode-through-its-paces/)); one click turns it off | Short, paced, visual teaching and a learning record that lasts |
| Khanmigo | Students quit when it asked questions instead of helping, and it added no measurable benefit over practice alone ([KQED](https://www.kqed.org/mindshift/66662/students-didnt-get-answers-from-khanmigo-they-didnt-want-its-questions-either)) | Answer first, then check, then fade help as mastery grows |
| YouLearn | No adaptive learning, progress tracking or spaced review; free tier of 5 chats a day; Pro is $20 a month ([Fast.io review](https://fast.io/resources/youlearn-ai-review-2026/)) | Find the right segment, not just summarise a video the learner already found, and keep going with practice and memory |
| StudyFetch | 19% of 307 Trustpilot reviews are one-star, mostly about cancelling, repeat charges and a 20-chat cap ([Trustpilot](https://uk.trustpilot.com/review/studyfetch.com)) | Honest limits, one-tap cancel, a human on support |
| Brilliant | One-star reviews centre on surprise annual charges; lessons are hand-built and can’t follow a learner’s syllabus ([Trustpilot](https://uk.trustpilot.com/review/brilliant.org?page=2)) | Brilliant-quality visuals generated for the learner’s own topics |

Every one of these weaknesses can be fixed by the rival. The lasting advantage is what StudyCompass builds up from use: the verified segment index and learning outcome data.

## Core features

StudyCompass has five core features. Topic Navigator is the hardest and most distinctive, so it gets the most detail.

### 1. Fast, animated, friendly interface

- **Speed targets:** first words of an answer within 1 second, first Topic Navigator result within 3 seconds, and every animation at 60 frames per second on a mid-range laptop.
- **Streaming everywhere:** answers type out as they are written, and source cards appear one by one as each is verified.
- **Motion with meaning:** transitions show where something came from and where it went. Learners who turn on reduced motion in their system settings get fades instead.
- **One input to start:** the home screen is a single box that reads “What do you want to learn?” with suggestions below it.
- **Keyboard first, phone friendly:** every action has a shortcut, and every screen works on a phone.

### 2. LLM through an API

- All model calls go through the StudyCompass server. API keys never reach the browser.
- A small, fast model handles cheap tasks: understanding the request, tagging transcripts and grading short answers. A stronger model handles teaching and hard explanations.
- A provider layer lets the team switch between Claude, GPT and Gemini without changing the product.
- Every teaching request carries three things: the learner’s memory summary, the verified source passages for the topic, and the rules for citing them.
- Stable parts of the prompt, such as the rules and the topic map, are cached to cut cost and speed up replies.

### 3. Learner memory

Each learner has a profile built from what they did, which they can see, edit and delete at any time.

| What memory holds | How it is learned | How it is used |
| --- | --- | --- |
| Mastery per concept, from 0 to 1 | Quiz and practice results, weighted by recency | Picks the next topic and the difficulty of questions |
| Known mistakes, such as “loses the head pointer when inserting” | Wrong answers that the model classifies against a list of common mistakes for each topic | Teaching targets that exact mistake first |
| What helped | Whether a quiz right after a video, a visual or a text explanation was passed | Topic Navigator ranks that format and that creator higher for this learner |
| Pace and level | Time on task, hint use, explicit “too easy” or “too hard” taps | Sets the depth and length of explanations |
| Goals and dates | Set by the learner, such as “DSA exam on 20 January” | Shapes the study plan |
| Review schedule | A spaced-repetition algorithm such as FSRS | Brings concepts back just before the learner is likely to forget them |

Before each model call, the system builds a short memory summary of about 300 words for the current topic only. The full record stays in the database and is never stored inside the LLM.

### 4. Graphical explanations

The approach follows LearnHarness: the model plans the lesson, and code draws it.

1. The model writes a scene plan, a list of operations such as “create node 5”, “point head to node 5” and “highlight node 3”.
2. A simulator for each data structure runs those operations and rejects any that are impossible, such as following a pointer that doesn’t exist.
3. A renderer animates each step, with play, pause, step back and speed controls.
4. The learner can type their own input, such as their own array, and watch the algorithm run on it.

The first visuals are arrays, linked lists, stacks, queues, binary trees and binary search trees. Graphs, heaps and sorting algorithms follow.

### 5. Topic Navigator

The learner asks for something specific, such as “a video showing deletion from a binary search tree, the case with two children”. Topic Navigator returns a short list of exact segments and sections, each with a verified location, a reason it matched and a one-tap way to open it.

**How it finds video segments**

1. The fast model turns the request into a structured query: topic, sub-question, level, language, format and preferred length.
2. The topic map widens the query with related terms, such as “successor” and “in-order” for that example.
3. Candidates come from four places, in this order:
   1. **The reviewed segment index:** StudyCompass’s own tags, made by reviewers who watched the video. It stores only the video id and the team’s own tags, not data copied from YouTube.
   2. **Partner channels and universities** that opt in and authorise access to their captions. They get traffic in return.
   3. **Open lecture collections** that publish their own transcripts and licences.
   4. **Live [YouTube Data API search](https://developers.google.com/youtube/v3/docs/search/list)** to fill gaps, with results cached only as long as YouTube’s policies allow.
4. The location inside a video comes from, in order of trust: a reviewer’s tag, the creator’s own chapter marks in the public description, or a partner’s transcript.
5. If none of these gives a location, the card shows the video with the label “Whole video, no exact time verified”.
6. After watching, the learner can answer “Was this the right moment?” Confirmed answers strengthen the index, and corrections go to a reviewer.

StudyCompass does not “search all of YouTube for the exact timestamp”, because YouTube’s rules don’t allow it. The captions download [requires permission to edit the video’s captions](https://developers.google.com/youtube/v3/docs/captions/download). The [developer policies](https://developers.google.com/youtube/terms/developer-policies) forbid scraping or buying scraped data, forbid building derived metrics from API data, and cap storage of most API data at 30 days. The default quota is 10,000 units a day, and search has its own limit of 100 calls a day ([quota costs](https://developers.google.com/youtube/v3/determine_quota_cost)). The honest promise is: **StudyCompass jumps you to the exact moment in a vetted lecture where your subtopic is taught.** The Gemini API’s official support for public YouTube links (see Breakthrough features, Moment Finder) can widen this beyond the reviewed index.

**How it ranks**

1. Topic match: does the segment teach the exact sub-question?
2. Learning signal: did learners who used this segment pass the check afterwards, and how did reviewers rate it? This is StudyCompass’s own data, not YouTube’s.
3. Personal fit: formats, creators and lengths that have helped this learner before.
4. Views: shown on the card for context and used only to break ties at search time, never stored or ranked on.

Each card says why it was picked, for example “covers the two-children case at 6:42; creator’s chapter mark; this creator’s videos helped you before”.

**How it finds book and document sections**

- It searches a curated index of open and official sources, such as open textbooks, university course pages and official language documentation. Each source is split into sections that keep their book, chapter, section and page.
- Results link to the exact section or page on the publisher’s site. Answers quote only short excerpts with attribution.
- License rules apply per source. For example, [OpenStax textbooks use CC BY-NC-SA](https://help.openstax.org/s/article/Openstax-textbook-licensing-and-customization?language=en_US), which forbids commercial reuse, so a paid StudyCompass can link to them but must not copy their text into lessons.
- Paid textbooks are only linked by title and chapter, never scraped. Publisher deals can come later.

## Breakthrough features

The most important find is that Google’s Gemini API officially accepts public YouTube links and answers with MM:SS timestamps, seeing both the picture and the sound ([Gemini video understanding](https://ai.google.dev/gemini-api/docs/video-understanding)). That gives StudyCompass an approved way to find the exact moment in almost any public lecture, which the YouTube Data API alone can’t do. Six more features turn the loop into something no rival offers together.

### 1. Moment Finder for any public video

The learner asks for a precise sub-question. StudyCompass sends the top candidate videos to the Gemini API, asks where that exact idea is taught and whether a diagram or animation is shown on screen, and gets back start and end times.

- **What the API allows today:** public videos only, up to 10 videos per request on Gemini 2.5 and later, timestamps in MM:SS, and 8 hours of YouTube video a day on the free tier with no length limit on the paid tier. The feature is in preview, so pricing and limits may change.
- **Cost:** at low media resolution a video costs about 100 tokens per second, so a 10-minute lecture is about 60,000 tokens. Each video is analysed once and the result reused for every learner who asks about that topic.
- **Still verified:** a second, cheaper check confirms each moment before it is shown, and the reviewed index and learner feedback (“Was this the right moment?”) correct it over time. The card says “Found by AI, checked” or “Reviewed by a person”.
- **Before building:** a lawyer confirms that the Gemini API terms and YouTube’s policies allow keeping these timestamps beyond 30 days. If they don’t, results are recomputed on demand and only StudyCompass’s own learner outcomes are kept.

This also fixes a weakness noted earlier: a transcript can’t prove a video shows a diagram, but a model that watches the frames can.

### 2. Teach the AI

The learner becomes the tutor. An AI “student” makes the kind of mistake real learners make, such as losing the rest of a linked list during insertion, and the learner has to find and fix it. In an introductory algorithms class, students who diagnosed an AI protégé’s errors gained 0.72 points on a 1 to 6 scale, and the authors estimate full use would cut the second-midterm failure rate from 28% to 8% ([LLM Protégés, BEA 2025](https://aclanthology.org/2025.bea-1.19)). It is also the fastest way for StudyCompass to see what a learner truly understands.

### 3. Predict, then watch

Watching a visual is not enough. In a 12-week study of 829 students, Python Tutor-style visuals lowered mental effort but did not improve test scores over text, and text-only students did better on some later items ([Multiple Coordinated Views study](https://arxiv.org/html/2509.26466v1)). So the sandbox pauses before each key step and asks “Where does head point next?” The learner taps an answer, then sees the step. Wrong predictions feed the mistake record.

### 4. Your own code, animated

The learner pastes their own linked list, stack or tree code. StudyCompass runs it in a safe sandbox and animates exactly what their code does to memory, step by step, side by side with the correct version. When their code breaks, they see the exact step where the pointer went wrong. LLMs from the Gemini, Claude and GPT families can find misconceptions in student code ([McMining](https://arxiv.org/abs/2510.08827v1)), so the tutor names the misconception, not just the bug.

### 5. Talk it through, live

A voice tutor the learner can interrupt, like a real study partner, while both look at the same sandbox. Live voice APIs already support this: the Gemini Live API cancels its answer when the learner starts talking, though sessions are limited to 15 minutes for audio and 2 minutes for audio with video unless the app manages sessions ([Live API guide](https://ai.google.dev/gemini-api/docs/live-guide)). Voice is also the natural way in for younger learners later.

### 6. Forgetting forecast

The memory becomes visible and useful: “You’ll start forgetting BST deletion around Friday. A 3-minute review today keeps it.” It is based on FSRS, which needs fewer reviews than older schedulers for the same retention ([Anki manual](https://docs.ankiweb.net/faqs/what-spaced-repetition-algorithm.md)). The learner sees a forecast for each concept on the Progress screen.

### 7. Syllabus to course in one minute

The learner uploads their course syllabus or exam topics. StudyCompass maps each line to concepts and builds a complete path: the best verified moment, a book section, a sandbox and a check for every topic, scheduled up to the exam date. This is the demo that sells the product to investors in one minute, and it combines the original StudyCompass study planner with features 1 and 6.

**How the features compare**

| Feature | Rival closest to it | Evidence it works | Build effort (team estimate) | When |
| --- | --- | --- | --- | --- |
| Moment Finder for any video | YouLearn, Gemini Notebook (only for a video the learner supplies) | API capability confirmed; accuracy to be measured | Medium | Prototype in phase 1, launch in phase 2 |
| Teach the AI | None in the top rivals | Algorithms-class study, 0.72-point gain | Low | Phase 1 |
| Predict, then watch | Brilliant (hand-built) | 829-student study shows passive visuals fall short | Low | Phase 1 |
| Your own code, animated | Python Tutor (no tutor or memory) | McMining shows LLMs find code misconceptions | Medium | Phase 2 |
| Talk it through, live | ChatGPT voice, Gemini Live (no shared sandbox) | API capability confirmed | Medium | Phase 3 |
| Forgetting forecast | Anki, RemNote (cards only) | FSRS needs fewer reviews | Low | Phase 2 |
| Syllabus to course | None in the top rivals | Combines proven parts | Medium | Investor demo by end of phase 2 |

## Screens and user flows

Version 1 has seven screens. A learner can get from sign-up to a verified video segment in under a minute.

| Screen | The one thing it asks the learner to do | What is on it |
| --- | --- | --- |
| Welcome and onboarding | Say what you’re studying and by when | Three questions: subject, goal date, current level. A 2-minute placement quiz is optional |
| Home | Type what you want to learn | One input box, “Continue where you left off”, reviews due today, streak |
| Topic Navigator results | Pick a source | 3 to 5 source cards, each with title, creator, verified time or page, length, why it matched, trust label |
| Lesson | Understand the concept | Embedded video at the timestamp or the book section on the left; chat tutor and visual sandbox on the right |
| Visual sandbox | Watch it work, then try your own input | The animation with play, step and speed controls, and an input field for the learner’s own data |
| Check | Answer 3 to 5 questions | One question at a time, hints before answers, an explanation of each mistake |
| My progress and memory | See what you know and what’s next | A concept map coloured by mastery, the study plan, and “What StudyCompass knows about you” with edit and delete |

**Main flow: learn a new topic**

1. On Home, the learner types “how does deleting from a BST work, I want a video”.
2. Topic Navigator shows three cards. The top one reads “Two-children case at 6:42, verified by creator chapter”.
3. The learner taps it. The Lesson screen opens with the video starting at 6:42 and the tutor ready beside it.
4. The learner asks “why the in-order successor?” The tutor answers with the video’s timestamp and a textbook section cited, then offers the visual.
5. The sandbox animates deleting node 50 from the learner’s own tree.
6. The Check screen asks four questions. The learner misses one about the successor’s right child.
7. Memory records the mistake and that the video plus visual worked. The tutor re-explains only the missed case.
8. The study plan schedules a 3-question review in 2 days and suggests AVL rotations next.

**Other flows**

- **Daily review:** Home shows “4 reviews due”. The learner answers them in under 5 minutes, and each answer updates mastery.
- **Stuck on homework:** the learner pastes or photographs a problem. The tutor gives a short worked example of a similar problem straight away, then one quick check, then hints on the learner’s own problem. It doesn’t hand over the full answer to graded work, and help fades as mastery grows.
- **Explain it back:** the learner explains a concept in their own words, typed or spoken. The tutor finds the specific mistake in it and re-teaches only that.
- **Exam mode:** the learner sets an exam date or uploads a syllabus. StudyCompass builds a day-by-day plan from mastery gaps, including short sessions and catch-up after missed days, and runs a timed practice test the week before.
- **Proof of learning:** the learner exports a record of what they studied, which sources they used and what they answered correctly without AI help, to show a teacher.
- **Nothing verified:** when no exact location is found, the card says so and offers the whole video or the chapter instead.

## Data design and architecture

StudyCompass is a web app talking to one API server, which calls four services and never exposes model or API keys to the browser.

**System architecture: every prompt is built on the server from memory and verified sources**

```text
Web app
  Home and Navigator · Lesson and chat · Visual sandbox · Check · Progress
        |
        v
API server
  Sign-in · memory summary · prompt and citation rules · rate limits · API keys
        |
        +--> Topic Navigator      (query parsing, search and ranking, location verifier)
        +--> Tutor and grading    (teaching answers, hints and quizzes, mistake tagging)
        +--> Visual engine        (scene plan checks, structure simulators, step renderer)
        +--> Memory and planner   (mastery updates, review schedule, study plan)
                    |
                    v
  YouTube Data API · Source index (segments and pages) · LLM providers (Claude, GPT or Gemini) · Learner database (Postgres and pgvector)
```

The browser only talks to the API server. The server builds each prompt from the learner’s memory summary and verified source passages, then calls the service that the request needs.

**Recommended stack.** A React web app (for example Next.js) with an animation library for transitions, a TypeScript API server, PostgreSQL with the pgvector extension for both learner data and semantic search, Redis for caching and job queues, and background workers that index sources. The existing Java and CouchDB prototype can stay as a reference for the planning and readiness logic, which moves into the Memory and planner service.

**Main data records**

| Record | Key fields | Notes |
| --- | --- | --- |
| Learner | id, name, email, goals, exam dates, settings | Login and preferences |
| Concept | id, subject, name, prerequisites, common mistakes | The reviewed topic map, edited by the team |
| Mastery | learner, concept, score 0 to 1, confidence, last practised, next review | One row per learner per concept |
| Mistake record | learner, concept, mistake type, times seen, last seen, resolved | Feeds targeted re-teaching |
| Format outcome | learner, concept, format, source, creator, passed check after | Feeds personal ranking in Topic Navigator |
| Source | id, type (video, book, docs, course page), title, creator, URL, license, date | One row per resource |
| Segment | source, concept tags, start and end time or page and section, verification method, reviewer | The verified location. Verification method is one of reviewed, creator chapter, licensed transcript |
| Question | concept, type, difficulty, answer key, mistake each wrong option reveals | Quiz bank, partly written by the model and checked by reviewers |
| Attempt | learner, question, answer, correct, time taken, hints used | Raw evidence behind mastery |
| Session event | learner, time, action, target | Clicks, watch time and taps used for analytics, kept for 12 months |

**Memory privacy rules**

- Learners can view, export and delete all of their data from the Progress screen.
- Memory is never used to train outside models. Model providers are used under terms that exclude training on API data.
- Learners under 18 need extra consent steps before launch in schools.

## Trust, accuracy and licensing rules

StudyCompass shows a timestamp, page or quote only when the system found it in a real source. These rules are enforced in code, not just requested in the prompt.

**Citation rules.** No LLM product can promise zero hallucinations, and even source-grounded Gemini Notebook fills gaps with incorrect text ([UMich LSA](https://sites.lsa.umich.edu/learningteachingconsulting/2026/03/12/a-critical-look-at-notebooklm/)). The StudyCompass promise is: every claim links to a page or timestamp you can open, and it says “I can’t verify this” instead of guessing. The measured citation accuracy rate is published.

1. **Locations come from the database, never from the model.** The model can only cite a segment by its record id. The server swaps the id for the real time or page. If the model writes a time or page that isn’t in a segment record, the server removes it before the learner sees it.
2. **Every factual claim in a lesson is tied to a passage.** The tutor answers from the passages retrieved for that topic and marks each claim with its source. A check after writing flags claims that no passage supports.
3. **Three visible trust labels.** “From your source” for claims backed by a cited passage, “General explanation” for model knowledge without a source, and “Not verified” when the system couldn’t confirm something.
4. **Visuals are simulated, not drawn.** Every animation step is run by the data structure simulator, so the picture always matches what the code would do.
5. **Quiz answers are checked.** Code questions are run against tests. Model-written questions are reviewed before they enter the shared question bank.
6. **Learners can report errors.** A “This is wrong” button on every card and answer goes to a review queue. Fixes update the segment or question for everyone.

**YouTube rules**

- Use the official YouTube Data API for search and metadata, and the official embedded player for playback at a start time.
- Don’t download, store or re-host video or audio, and don’t scrape transcripts or buy scraped data. The [developer policies](https://developers.google.com/youtube/terms/developer-policies) forbid all of these.
- Don’t build stored metrics from API data, and keep API data no longer than the 30 days the policies allow. The reviewed segment index holds only video ids and StudyCompass’s own tags.
- Plan for the quota: 10,000 units a day by default and 100 search calls a day ([quota costs](https://developers.google.com/youtube/v3/determine_quota_cost)). Serve most requests from the reviewed index and apply for a quota increase before launch.

**Book and web source rules**

- Index only sources whose terms allow it. Respect robots.txt and never go behind logins or paywalls.
- Store the link, metadata, location and short excerpts. Copy full text only when the license allows commercial use, such as CC BY.
- Show the license and the original publisher on every source card.
- Non-commercial licenses such as CC BY-NC-SA, used by OpenStax and MIT OpenCourseWare, allow linking but not reuse inside a paid product without permission.

**Child and teen safety rules**

These must be in place before StudyCompass opens to anyone under 18.

**16 and 17 year olds at launch.** They are minors, so the launch group needs these rules from day one:

- Sign-up asks for date of birth. A 16 or 17 year old gets a minor account.
- In India, a parent gives verifiable consent before the account opens, because the DPDP Rules cover everyone under 18. In the US, COPPA consent applies only under 13, and in the UK and EU most countries let 16 year olds consent themselves; local rules are checked per country.
- Adaptive memory is off by default for minors, and the parent or the learner (where the law allows) turns it on with a clear explanation of what it stores. With memory off, the learner still gets lessons, quizzes and a study plan, but no personal ranking or mistake history. This memory-limited mode stays until legal advice confirms what India’s ban on monitoring children allows; adults aged 18 to 25 get full memory.
- No ads, no marketing tracking, no public profiles, and friend challenges only between approved connections.
- On the 18th birthday the account converts to an adult account, and the learner confirms their own settings.

* **Age check at sign-up.** A neutral age question sets the account’s band. Under 13 cannot finish sign-up without a parent or school.
* **Parental or school consent for under 13.** Verified consent before any data is collected, as the amended COPPA rule requires in the US ([K-12 Dive](https://www.k12dive.com/news/new-coppa-rule-effective-date-2025-ftc/746406/)). In India, the DPDP Rules require verifiable parental consent for anyone under 18 and ban tracking or behavioural monitoring of children, with duties starting around May 2027 ([India Briefing](https://www.india-briefing.com/news/dpdp-rules-2025-india-data-protection-law-compliance-40769.html), [King Stubb & Kasiva](https://ksandk.com/data-protection-and-data-privacy/childrens-data-protection-under-indias-dpdp-rules/)). GDPR in the UK and EU has its own consent ages, which vary by country.
* **Parent dashboard.** Parents see progress and settings, can pause the account, and can export or delete the child’s data at any time.
* **Less data for minors.** Adaptive memory is off by default for minors, because it may count as behavioural monitoring. A parent or school can turn it on, and can see and delete everything it holds. Collect only what learning needs, keep it for a short fixed time, no advertising, no tracking for marketing, and no public profiles.
* **Safer content.** Video results for minors come only from the reviewed index of age-appropriate channels, never from live open search. The tutor uses stricter content filters and refuses off-topic or unsafe chats.
* **No open social features for under 13.** No chat with strangers. Friend challenges for teens only between approved connections.
* **Help for learners in distress.** If a learner says something that suggests harm or abuse, the tutor responds with care and shows age-appropriate help resources.
* **School use.** Schools sign a data agreement and control class rosters, following FERPA in the US and local rules elsewhere.
* **Review before launch.** An outside privacy and child-safety review before each younger age band opens.

## Risks and weak spots

The biggest risk is that exact video timestamps don’t scale beyond a hand-built index, because the official API doesn’t give transcripts of other creators’ videos. The plan has to work even if that stays true.

| Risk | Why it matters | How we handle it |
| --- | --- | --- |
| Timestamps don’t scale | YouTube’s rules block transcripts of others’ videos, scraping, derived metrics and storage past 30 days | A reviewed index of our own tags, creator chapters, opted-in partner channels, open lecture collections and learner feedback |
| Google moves into the same spot | Google Search shows key moments in videos, and YouTube tested an “Ask YouTube” search with timestamps from April to June 2026 ([Android Authority](https://www.androidauthority.com/youtube-ai-chatbot-search-experiment-3661438/)) | Win on what happens after the video: teaching, checking, memory, and an index ranked by learning outcomes |
| Big players copy the loop | ChatGPT and Gemini are free, already remember users and keep adding study features | Depth in one area first, plus assets they can’t copy quickly: the reviewed index, topic maps per course and outcome data |
| Students avoid a tutor that withholds help | Khanmigo users quit when it asked questions instead of helping ([KQED](https://www.kqed.org/mindshift/66662/students-didnt-get-answers-from-khanmigo-they-didnt-want-its-questions-either)) | Answer first with a worked example, then check; streaks and challenges for habit |
| “Most viewed” isn’t “best” | Popular videos can be long, off-topic or wrong | Rank on topic match and learning outcomes; views break ties only |
| Model errors in teaching | One wrong explanation breaks trust | Source-tied claims, trust labels, simulated visuals, an error report button, a published accuracy rate |
| AI that harms learning | Plain GPT-4 cut exam scores by 17% once removed ([Wharton](https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education)) | Guardrails, practice without AI, and a pilot that measures exam-style results |
| Cost per learner | Model calls on every message add up | Small model for simple tasks, prompt caching, cached results, a planned free-tier limit |
| Licensing mistakes | Copying non-commercial or paid content is a legal risk | A licence field on every source, links instead of copies, a legal review before launch |
| Privacy of learner data | Memory holds detailed learning records. US users under 13 need parental or school consent under the amended COPPA rule ([K-12 Dive](https://www.k12dive.com/news/new-coppa-rule-effective-date-2025-ftc/746406/)); FERPA and GDPR also apply | Pilot with 18 to 25 year olds, add a consent flow for 16 and 17, export and delete for everything, no training on learner data, a privacy review before any school use |
| Trying to cover every subject | Quality drops when the topic map is thin | DSA only until the pilot shows learning gains |
| Animations slow the app | A pretty but slow app feels worse than a plain fast one | Performance budget per screen, reduced-motion mode, test on low-end phones |

## Build order and metrics

The first version covers three DSA topics (linked lists, stacks and trees) and is tested with 30 to 50 students by week 16. Each phase ends at a gate that must pass before the next one starts. Week counts assume a team of two or three developers and are estimates.

**Build order: a working learning loop in 10 weeks, a student pilot by week 16**

| Phase | Weeks | Delivers | Gate to pass |
| --- | --- | --- | --- |
| Foundations | 1 to 3 | Topic maps for 3 topics, reviewed segments, question bank, design system | Index reviewed |
| Learning loop MVP | 4 to 10 | Home and Navigator, Lesson and tutor, linked list sandbox, Check and memory | 95% of shown times correct |
| Student pilot | 11 to 16 | 30 to 50 students, progress and reviews, feedback and fixes, comparison with normal search | Learning gain shown |
| Grow | 17 onward | All core DSA topics, creator partners, paid plan, teacher spaces | Ongoing |

The green diamonds are the gates. Phase 1 is the minimum product: the full learning loop on three topics.

**What each phase delivers**

1. **Foundations, weeks 1 to 3.** Reviewed topic maps for linked lists, stacks and trees, with prerequisites and common mistakes. About 150 reviewed video segments and 40 book or documentation sections. A bank of about 150 reviewed questions. The design system and motion rules.
2. **Learning loop MVP, weeks 4 to 10.** Home, Topic Navigator, Lesson with tutor, the linked-list and stack sandboxes, Check, and basic memory (mastery and mistakes). Trust labels and the location rules from day one.
3. **Student pilot, weeks 11 to 16.** Progress screen, spaced reviews, the tree sandbox, the error report queue, and a study comparing StudyCompass with students’ usual search plus a general chatbot.
4. **Grow, week 17 onward.** The rest of core DSA (heaps, graphs, sorting, hashing), creator partnerships for transcripts, a mobile app, the paid plan, and teacher spaces.

**Metrics**

| Metric | What it measures | Pilot target |
| --- | --- | --- |
| Location accuracy | Shown timestamps and pages point to the claimed content | At least 95% |
| Time to useful content | Seconds from question to the right segment playing | Under 30 seconds, against several minutes with normal search |
| Learning gain | Score on a comparable quiz after studying, compared with normal search | A clear improvement in the comparison study |
| Unsupported claims | Tutor claims with no backing passage, from audits | Under 2% |
| Week-4 retention | Pilot students still studying in week 4 | At least 40% |
| Usefulness rating | Students saying the result fit their level and need | At least 4 out of 5 |
| Cost per active learner | Model and API cost per month | Known and below the planned price |

The pilot targets are starting points for the team to adjust, not results.

## Investor story and business model

The pitch to investors is that StudyCompass owns two assets that get harder to copy with every learner: a verified index of where each concept is taught inside the world’s videos and books, and a memory of what actually works for each learner.

**The story in five beats**

1. **The problem.** 95% of UK undergraduates use AI ([HEPI 2026](https://www.hepi.ac.uk/wp-content/uploads/2026/03/HEPI-Report-199-Gen-AI-Survey-2026.pdf)), but 53% worry it is wrong ([Chegg](https://www.businesswire.com/news/home/20250128439546/en/Chegg-Global-Student-Survey-2025-80-of-Undergraduates-Worldwide-Have-Used-GenAI-to-Support-their-Studies-But-Accuracy-a-Top-Concern)), and unguarded AI can lower exam scores ([Wharton](https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education)). Students still lose time hunting through long videos and books for the part that matters.
2. **The product.** Ask once, land on the exact moment in a vetted lecture or the exact book page, watch it simulated, prove you got it, and get a plan that remembers you. Every claim links to a source.
3. **Why now.** A carefully designed AI tutor roughly doubled learning gains against an active-learning class, in less time ([Harvard study](https://pmc.ncbi.nlm.nih.gov/articles/PMC12179260/), n=194). Investors back study apps with traction: Gizmo raised a $22M Series A at 13 million users ([TechCrunch](https://techcrunch.com/2026/04/15/ai-learning-app-gizmo-levels-up-with-13m-users-and-a-22m-investment/)).
4. **The moat.** A verified moment map ranked by learning outcomes, a learner model built on mastery, mistakes and spacing, visuals that are correct by design, and a Proof-of-Learning record. The index and outcome data grow with every session.
5. **The proof.** A working demo on 3 DSA topics, and a pilot measuring citation accuracy, time to useful content, quiz gains against plain search, and week-4 retention.

**Business model (to test in the pilot)**

| Plan | Who | What they get |
| --- | --- | --- |
| Free | Every learner | A daily limit on tutor messages and Topic Navigator searches, all visuals, basic memory |
| Pro, monthly subscription | Serious students and self-learners | Unlimited use, exam mode, full memory and study plans, priority on new topics |
| Campus, per-seat licence | Universities and colleges | Teacher spaces, approved sources, class insights, single sign-on |

Pro should cost under $20 a month, because students compare it with free ChatGPT and rivals sit at that level: YouLearn Pro is $20 a month or $12 a month paid yearly, and its Max plan is $60 a month ([Fast.io review](https://fast.io/resources/youlearn-ai-review-2026/)). Every plan has trial reminders and one-tap cancel. Final prices come from pilot data on cost per learner and willingness to pay.

**Words to drop from the pitch:** “searches all of YouTube”, “scrapes the official textbook”, “no hallucinations”, “learning styles” and “for every student” as a launch claim, since the vision covers every age but the pitch starts with the launch group. Each has a true replacement in this spec.

**Open question:** no credible market size figure has been found yet, only low-quality report sites. Use the Gizmo raise and the student survey figures until a sound source turns up.

**Sources for research figures:** every figure above links to its source. The full competitive research write-up is available from the team on request. Review-site figures reflect self-selected reviewers, and the Chegg survey was paid for by a company that sells AI study products.
