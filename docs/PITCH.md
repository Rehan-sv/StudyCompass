# StudyCompass investor brief

> **Learn anything. Prove it.**
> Tell StudyCompass what you need to learn. It jumps to the exact minute of a vetted lecture and the exact page of the official book, teaches it with live visuals, checks that you got it, and remembers what works for you.

[Live demo](https://rehan-sv.github.io/StudyCompass/) · [Product demo](https://rehan-sv.github.io/StudyCompass/StudyCompass-prototype.html) · [Product spec](PRODUCT-SPEC.md) · [Roadmap](ROADMAP.md) · [3-minute demo script](DEMO-SCRIPT.md)

---

## At a glance

| | |
| --- | --- |
| **What** | An AI study companion that joins five steps into one loop: find, teach, check, remember, guide |
| **Who first** | Learners aged 16 to 25 studying data structures and algorithms (DSA), from final-year school CS to university and interview prep |
| **Edge** | A verified index of where each concept is taught inside videos and books, plus a memory of what actually works for each learner. Both grow with every session. |
| **Stage** | Pre-seed. Working front end and interactive product demo; full product spec, architecture and 16-week build plan done |
| **Model** | Free tier, Pro under $20 a month, Campus per-seat licences |
| **Next milestone** | Working learning loop on 3 DSA topics in 10 weeks, pilot with 30 to 50 students by week 16 |

## 1. The problem

Students already use AI almost universally. What they lack is AI they can trust, that their university allows, and that teaches instead of just answering.

- **95%** of UK undergraduates use generative AI ([HEPI 2026](https://www.hepi.ac.uk/wp-content/uploads/2026/03/HEPI-Report-199-Gen-AI-Survey-2026.pdf)).
- **53%** worry that it is wrong, up from 47% ([Chegg Global Student Survey](https://www.businesswire.com/news/home/20250128439546/en/Chegg-Global-Student-Survey-2025-80-of-Undergraduates-Worldwide-Have-Used-GenAI-to-Support-their-Studies-But-Accuracy-a-Top-Concern), n = 11,706).
- **Only 38%** of UK students say their university provides an AI tool ([HEPI 2026](https://www.hepi.ac.uk/wp-content/uploads/2026/03/HEPI-Report-199-Gen-AI-Survey-2026.pdf)).
- Unguarded AI can lower exam scores by **17%** once it is taken away ([Wharton](https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education)).
- Students still lose time hunting through long videos and books for the part that matters.

## 2. The product

Ask once, land on the exact moment in a vetted lecture or the exact book page, watch it simulated, prove you got it, and get a plan that remembers you. Every claim links to a source.

| Step | What happens |
| --- | --- |
| **Find** | The right segment of a video or book, with a verified timestamp or page |
| **Teach** | A short, paced explanation with code-driven animations and the source beside every claim |
| **Check** | A quiz or practice task, graded on the spot |
| **Remember** | What the learner knows, what they still miss, and which sources and formats helped |
| **Guide** | The next topic, a review before they forget, and a plan to the exam date |

**The one-minute demo that sells it:** upload a syllabus, and StudyCompass builds a full course with a verified video moment, book section, interactive visual and check for every topic, scheduled up to the exam.

## 3. Why now

- **AI tutoring works when it is designed well.** A carefully designed AI tutor roughly doubled learning gains compared with an active-learning class, in less time ([Harvard study](https://pmc.ncbi.nlm.nih.gov/articles/PMC12179260/), n = 194).
- **Models can now watch video.** Google’s Gemini API officially accepts public YouTube links and returns timestamps, seeing both picture and sound ([docs](https://ai.google.dev/gemini-api/docs/video-understanding)). That makes “find the exact moment” possible within the platform’s rules for the first time.
- **Investors back study apps with traction.** Gizmo raised a $22M Series A at 13 million users, built on streaks, challenges and leaderboards ([TechCrunch](https://techcrunch.com/2026/04/15/ai-learning-app-gizmo-levels-up-with-13m-users-and-a-22m-investment/)).

## 4. Competition

None of StudyCompass’s individual features is new on its own. The edge is the joined loop. In a scan of 30 products, none does find, teach, check and remember together for one learner.

| Product | Strong at | What it leaves open |
| --- | --- | --- |
| Gemini Notebook (formerly NotebookLM) | Cited answers from sources the user adds | The learner must find the sources; no learner memory or practice loop |
| ChatGPT Study Mode | Guided questions in a chat everyone uses | No verified source locations; general memory, not a learning record |
| Khanmigo | Tutoring tied to a trusted library | Limited to Khan Academy content |
| Brilliant | Polished interactive visual lessons | Fixed hand-built courses; can’t follow a learner’s syllabus |
| YouLearn, StudyFetch | Tutoring over material the learner uploads | Works on what the learner brings; doesn’t find the best segment |
| Quizlet, Knowt, RemNote | Flashcards and spaced repetition | Practice without teaching or finding sources |

Full landscape, with evidence for each rival’s weak spots: [product spec, competitive landscape](PRODUCT-SPEC.md#competitive-landscape).

## 5. The moat

Every rival’s weakness can be fixed by that rival. What lasts is what StudyCompass builds up from use:

1. **A verified moment map**: where each concept is taught inside the world’s lectures and books, ranked by learning outcomes, not views.
2. **A learner model**: mastery, repeated mistakes and spacing for each learner, and which formats work for them.
3. **Visuals that are correct by design**: the model decides, deterministic code draws.
4. **A Proof-of-Learning record** that protects students from false cheating accusations and gives campuses evidence.

## 6. Trust is the product

No AI product can promise zero hallucinations. StudyCompass promises what it can enforce in code: every timestamp, page and quote comes from a database record, never from the model; three visible trust labels; simulated visuals; an error button on every card; and a published citation accuracy rate. YouTube is used only through its official API and player, and only licensed sources are indexed.

## 7. Business model

| Plan | Who | What they get |
| --- | --- | --- |
| **Free** | Every learner | Daily limit on tutor messages and Topic navigator searches, all visuals, basic memory |
| **Pro**, under $20 a month | Serious students and self-learners | Unlimited use, exam mode, full memory and study plans, priority on new topics |
| **Campus**, per seat | Universities and colleges | Teacher spaces, approved sources, class insights, single sign-on |

Pro is priced under $20 because students compare it with free ChatGPT and rivals sit at that level. Every plan has trial reminders and one-tap cancel, because surprise charges and hard cancellation dominate rivals’ one-star reviews. Final prices come from pilot data on cost per learner and willingness to pay.

## 8. Go to market

1. **Launch** with 18 to 25 year olds studying DSA, the subject where exact visuals and graded code matter most. Add 16 and 17 year olds once their consent flow is built.
2. **Grow** through streaks, friend challenges and leaderboards, the habits that took Gizmo to 13 million users.
3. **Campus** licences through teacher spaces with approved sources and class insights.
4. **Widen** to other STEM subjects, then other age bands, each with its own topic maps, sources and safety settings.

## 9. Proof plan

The pilot runs with 30 to 50 students by week 16 and compares StudyCompass with their usual search plus a general chatbot.

| Metric | Pilot target |
| --- | --- |
| Shown timestamps and pages that point to the claimed content | At least 95% |
| Time from question to the right segment playing | Under 30 seconds |
| Score on a comparable quiz after studying, against normal search | A clear improvement |
| Tutor claims with no backing passage | Under 2% |
| Pilot students still studying in week 4 | At least 40% |
| Students rating the result a fit for their level and need | At least 4 out of 5 |

These are targets for the team to adjust, not results.

## 10. Risks we’ve planned for

| Risk | How we handle it |
| --- | --- |
| Exact timestamps don’t scale beyond a hand-built index | Gemini video understanding, creator chapters, partner channels, open lecture collections and learner feedback, all within YouTube’s rules |
| Google or OpenAI move into the same space | Win on what happens after the video: teaching, checking, memory, and an index ranked by learning outcomes |
| Model errors in teaching | Source-tied claims, trust labels, simulated visuals, an error button and a published accuracy rate |
| Cost per learner | A small model for simple tasks, prompt caching, results reused across learners, a free-tier limit |
| Privacy of minors | Pilot with adults first, consent flows for 16 and 17, memory off by default for minors, legal review per country |

## 11. Where we are

- ✅ Cinematic 3D cover and login portal, live
- ✅ Full clickable app: Home, Topic navigator, Learning studio with AI tutor, Code playground, Challenges, Profile, Settings
- ✅ Interactive product demo of the full loop on data structures
- ✅ Product spec with sourced research, site blueprint, architecture and a phase-by-phase build plan
- ⏳ Next: real accounts, the AI teaching loop and the code runner (weeks 1 to 10)
- ⏳ Then: student pilot (weeks 11 to 16)

## Talk to us

We’d love to show you the product live and walk through the pilot plan. Open an issue titled **“Contact”** on this repository and the founders will reply.

<!-- Founders: add the raise amount, use of funds and a direct email here before sending this to investors. -->
