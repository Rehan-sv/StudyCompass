# Roadmap

The first version covers three DSA topics (linked lists, stacks and trees) and is tested with 30 to 50 students by week 16. Each phase ends at a gate that must pass before the next one starts. Week counts assume a team of two or three developers and are estimates.

## Phases

| Phase | Weeks | Delivers | Gate to pass |
| --- | --- | --- | --- |
| **0. Front end** | Done | Cover, login portal, full clickable app, interactive product demo, spec, blueprint, build plan | ✅ Passed |
| **1. Foundations** | 1 to 3 | Topic maps for 3 topics, about 150 reviewed video segments, 40 book or documentation sections, a bank of about 150 reviewed questions, design system and motion rules | Index reviewed |
| **2. Learning loop MVP** | 4 to 10 | Real accounts; Home and Topic navigator; Lesson with tutor; linked-list and stack sandboxes; Check; basic memory (mastery and mistakes); trust labels and location rules from day one | 95% of shown times correct |
| **3. Student pilot** | 11 to 16 | 30 to 50 students; progress screen; spaced reviews; tree sandbox; error report queue; comparison with normal search plus a chatbot | Learning gain shown |
| **4. Grow** | 17 onward | The rest of core DSA (heaps, graphs, sorting, hashing), creator partnerships, a mobile app, the paid plan, teacher spaces | Ongoing |

## Breakthrough features

| Feature | Build effort (team estimate) | When |
| --- | --- | --- |
| Teach the AI | Low | Phase 2 |
| Predict, then watch | Low | Phase 2 |
| Moment Finder for any public video | Medium | Prototype in phase 2, launch in phase 3 |
| Forgetting forecast | Low | Phase 3 |
| Your own code, animated | Medium | Phase 3 |
| Syllabus to course in one minute | Medium | Investor demo by end of phase 3 |
| Talk it through, live (voice) | Medium | Phase 4 |

## Pilot metrics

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

## Audience expansion

| Band | When |
| --- | --- |
| Ages 18 to 25 | Pilot |
| Ages 16 and 17 | Before public launch, once the consent flow is built |
| Adults over 25 | Open from launch, not the marketing focus |
| Other STEM subjects for 16 to 25 | After the pilot proves the loop |
| Teens 13 to 15 | After the teen safety work is done |
| Children under 13, teachers and parents | After the child safety and consent work, with the school release |

## Three-person team split

| Member | Owns |
| --- | --- |
| **Front end** | Port the cover, login and app into Next.js without changing the design; components; accessibility and performance |
| **Back end** | Supabase schema and row-level security, auth, XP and streaks, the code runner, deployment |
| **AI and content** | Model layer, citation enforcement, Topic navigator, tutor, visual scene plans, topic maps and the reviewed question bank |

The detailed build order, acceptance checks and per-member tasks are in the [master build prompt](engineering/master-build-prompt.md).
