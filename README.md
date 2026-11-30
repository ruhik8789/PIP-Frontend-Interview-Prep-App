# Pip

Pip is a visual interview studio for frontend developers with 0–5 years of experience. It is built for the hour after work: one idea, said out loud, rather than a pile of notes.

The name is the lantern bug in the corner. The job is to be interview-ready in 60 or 90 evenings without making the learning feel like a second shift you resent.

## Run it

```bash
npm start
```

Open `http://127.0.0.1:4200`. Progress, notes, bookmarks, and the plan stay in this browser (`localStorage` key `pip.progress.v1`). There is no account yet.

Stack: Angular 21, standalone components, signals, zoneless change detection, Tailwind CSS 4.

## What is in this build

Guided lessons, each in the full teaching shape: picture, definition, why, analogy, how, example, when and when not, a project story, the interviewer’s angle, follow-ups, mistakes, practices, production notes, senior notes, variations, and a check.

Modules: HTML, CSS, JavaScript, TypeScript, Angular 21, frontend system design, and coding rounds.

Also working: a 60/90-day plan, streaks and XP, badges, readiness, bookmarks, notes, daily challenge, spaced review, flashcards, cheat sheets, company and experience filters, quick revision, a timed mock, a JavaScript playground (worker + DOM frame), an Angular lab (signals, RxJS `switchMap`, DI scope, experimental signal forms), and Pip Coach.

The question bank is in the app: 100 HTML, 150 CSS, and 300 JavaScript questions, plus TypeScript, Angular 21, system design, and coding rounds. Guided lessons are the evening path. Bank cards use the same teaching shape in a shorter form. Pip Coach answers from this curriculum. It does not invent APIs.

## 1. Product vision

Working professionals do not fail interviews because they never saw a definition. They fail because they cannot draw the idea, say why it exists, and defend a tradeoff while tired.

Pip optimizes for that order:

1. Visual understanding
2. A plain explanation
3. A real project
4. How it is asked
5. Theory, last and short

The feeling to borrow is Duolingo’s “one more”, Linear’s calm, and a handbook’s honesty. Cute, not childish. The mascot is small. The lesson is the product.

## 2. Feature list

Shipped in this app: Today dashboard, learn modules, the question bank, lesson player, roadmap, interview filters, revision, mock, playground, Angular lab, flashcards, cheat sheets, plan, progress and badges, spaced review, coach, dark mode, local progress.

Designed for later: accounts, synced progress, a real model behind the coach (retrieval first), resume file upload, and a hosted Angular playground that compiles components.

## 3. Personas

**Asha, 1 year, support engineer moving into UI.** Studies 45 minutes after dinner. Needs analogies and a keyboard path, not a spec dump. Gets lost in `this` and flex overflow.

**Rohit, 3 years, Angular on a commerce team.** Can ship features. Freezes on change detection, DI scope, and “design the listing.” Wants senior phrasing and production scars, not another beginner course.

**Meera, 4 years, UI generalist.** Strong CSS, lighter on system design. Preparing for product companies. Needs to practice saying tradeoffs out loud, and to refuse micro-frontends when the pain is just folders.

## 4. User flow

1. Land on Today. Name, experience, focus, 60 or 90 days, minutes per night.
2. Tonight’s lesson opens on the picture first.
3. They try the quiz or the playground, bookmark what wobbled, and mark “I can explain this.”
4. A streak and a bit of XP land. Readiness moves only when coverage, recall, and a mock move.
5. Interview mode: filter by company and years, revise, or sit a five-question mock.
6. The plan page shows which week they are in. The coach points at that week or at a lesson it actually has.

## 5. System design

The browser is the app. Content is typed data compiled into the bundle. Progress is a single document in `localStorage`.

That is the right MVP: no auth wall between a tired person and a lesson. The seams for a server are already named in the stores: `ProgressStore` is the client, `Catalog` is the content API, `Coach` is retrieval.

```text
Browser
  Shell (router, theme, XP)
  Catalog  -> lessons, drills, presets, cheat sheets
  Progress -> local document
  Insights -> readiness from progress + catalog
  Coach    -> retrieve a lesson, or recommend the week
  Runner   -> worker for JS, sandboxed frame for DOM
```

Later, the same three reads become HTTP: `GET /v1/lessons`, `GET/PUT /v1/me/progress`, `POST /v1/coach` with the retrieved lesson as context so the model cannot freewheel.

## 6. Low-level architecture

- **Zoneless Angular 21.** Views update because a signal changed or a template event ran. The lessons teach this, and the app lives it.
- **Signals for state.** `ProgressStore.state` is one signal. Pages derive with `computed`.
- **Lazy routes.** Each page is a `loadComponent`. The catalog is shared by the pages that need it.
- **Content is code.** A lesson that does not typecheck does not ship. That is stricter than a CMS and right for a curriculum.
- **One celebration path.** `Celebrate.fromGain` so XP and badges feel the same everywhere.

## 7. Database design

MVP: one JSON document.

```text
Progress
  xp, streak, lastActiveDate
  completedLessonIds[]
  bookmarkedIds[]
  notes { lessonId: text }
  quizAwarded[], quizWrong[], quizStreak
  ratings { lessonId: know | fuzzy | blank }
  reviews { lessonId: due date }
  knownCardIds[]
  mockCount, lastMockScore
  dailyDoneOn
  profile { name, yoe, days, focus, minutes, startDate }
  theme, badges[]
```

Server later, if this becomes a product:

- `users`
- `progress` (one row per user, jsonb, versioned)
- `lesson_events` (append-only: completed, quiz, mock) so readiness can be recomputed
- `notes`
- Content stays in the repo until editors who are not engineers need a CMS

Do not start with fifteen tables. The document is the product object.

## 8. API design

Not implemented. The shape, when a sync server exists:

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/v1/me` | Profile, progress summary |
| PUT | `/v1/me/progress` | Replace the progress document if `version` matches |
| GET | `/v1/lessons` | Catalog, cacheable |
| GET | `/v1/lessons/:id` | One lesson |
| POST | `/v1/coach` | `{ question, lessonIds[] }` in, grounded answer out |
| POST | `/v1/mocks` | Store a debrief |

Conflict rule: last-write-wins is wrong for notes. Send a version. If it mismatches, the client refetches and merges notes by lesson id.

## 9. Angular folder structure

```text
src/app/core        models, progress, catalog, plan, insights, coach, runner
src/app/pages       one standalone component per route
src/app/shared      mascot, visuals, profile form
src/content         guided lessons, question bank, presets, cheat sheets
```

Routes live in `app.routes.ts`. Add a lesson by adding an object to the module’s content file. The duplicate-id check in `Catalog` fails the boot if two lessons share an id.

## 10. Component breakdown

- **Shell** — navigation, streak, theme, celebration.
- **Today** — greeting, readiness, tonight’s lesson, daily challenge, this week.
- **Learn / Module** — search, guided path, question bank with topic filters.
- **Lesson** — the teaching page, in the order above. Quiz, notes, bookmark, complete.
- **Roadmap** — suggested order, nothing locked.
- **Interview / Revision / Mock** — filters, reveal-after-you-try, timed debrief.
- **Playground** — presets, worker console, DOM frame, line-by-line reading.
- **Lab** — signals and `effect`, `switchMap`, two injectors, signal forms.
- **Progress** — score, per-module status, badges.
- **Coach** — retrieval, plus a resume keyword map.

`VisualStage` is the picture. Flex, grid, specificity, the event loop, closures, and a signal total are interactive. Other lessons use a step list or a comparison.

## 11. Gamification

XP: 25 for a first completion, 15 for a first correct quiz, 30 for the daily lesson, 40 for finishing a mock. Repeating a completion does not farm XP.

Levels: Spark, Ember, Lantern, Beacon, Guide, Architect.

Streaks count local days. Miss a day and the next session starts at 1. The display drops to 0 if you are already past yesterday, so a number does not lie.

Badges mark behaviors worth keeping: first lesson, seven evenings, five bookmarks, three quizzes in a row, a mock, the event loop, signals, closures, studying after 8pm, readiness 70.

Readiness is not XP. It mixes coverage, quiz accuracy, breadth across modules, streak, and the last mock. A high score means you can defend tradeoffs. It does not mean you are done.

## 12. Interview content structure

Every guided lesson answers: what, why, analogy, how, example, when, when not, a real project, how an interviewer uses it, follow-ups, mistakes, practices, production, senior judgment, variations.

Company tags are “this shows up in that kind of loop,” not a claim of a leaked question bank. Experience tags are 0–1, 1–3, and 3–5.

HTML, CSS, and JavaScript meet the syllabus counts (100, 150, and 300). TypeScript, Angular, system design, and coding rounds include a guided path plus a bank that covers the named topics. Adding a lesson is a content change, not an architecture change. The 60/90-day plan uses the guided path so a week stays human-sized.

## 13. Playground architecture

Console code runs in a Web Worker. The worker replaces `console`, waits briefly so a short timer can fire, and is terminated after 1.6 seconds so a tight loop does not own the page.

DOM mode posts the source into a sandboxed iframe (`allow-scripts`, no same-origin). The frame is the preview. A tight loop there can still freeze the tab, because it shares the page thread. The UI says so. Presets carry a hand-written walkthrough. Other code gets a first-pass reading that names calls, timers, and promises without pretending to be a debugger.

The Angular lab does not compile arbitrary components in the browser. It is the real framework: signals, an effect, RxJS cancellation, injector scope, and experimental signal forms. A true in-browser Angular compiler is a later, heavier service.

## 14. AI assistant architecture

`Coach.ask` tokenizes the question, scores lessons, and answers with that lesson’s analogy, definition, why, and interviewer note. “What should I study tonight?” uses the plan and the weakest module.

The resume box maps a few keywords to lessons. It is not an assessment of a person.

To put a model behind it later:

1. Retrieve the top lessons, unchanged.
2. Send only those passages plus the question.
3. Refuse if retrieval scores nothing.
4. Keep the lesson link under the answer.

The trust rule stays: if it is not in the curriculum, say so.

## 15. MVP

This repository is the study app. A person can set a plan, study a lesson visually, work the question bank, run the event loop, sit a mock, and see a readiness number that moves for a reason.

It is not yet: multi-device sync, a hosted compiler, or a model behind the coach.

## 16. Phase-wise roadmap

**Now.** Use the guided set for 60 evenings. Add lessons in `src/content` whenever a question keeps showing up.

**Next.** More coding presets. A print-clean cheat sheet pass with people who just interviewed. Spaced review is already in the app: fuzzy and blank cards come back on Today.

**Then.** Accounts and the progress API. Coach retrieval with a model behind it. Company packs reviewed by people who have done those loops, still without pretending to own leaked questions.

**Later.** A component playground that compiles a single Angular file on a server, and a content workflow for the long question bank.

## 17. Scalable SaaS shape

One content release, many users. Lessons are immutable and cached. Progress is per user and small. Coach calls are the expensive part, so they stay behind retrieval and a rate limit.

Tenants are unnecessary until a company wants a private pack. Then a `org_id` on progress and an extra content overlay is enough. Do not fork the app per customer.

The client stays zoneless and static. The server is a sync API and, later, a coach. Search can be the same token overlap until the bank is large enough to need something more serious.

## 18. Implementation plan

1. Scaffold Angular 21, zoneless, Tailwind. Done.
2. Lock the lesson type so every topic has the same teaching shape. Done.
3. Ship flagship lessons and the question bank. Done.
4. Build Today, the lesson page, and the visuals that are the point. Done.
5. Add plan, progress, interview modes, playground, lab, coach. Done.
6. Verify the flows in a browser. Do this whenever the UI changes.
7. Grow the bank by adding lessons, not by adding platforms.
8. Add sync only when two devices are a real problem.

## Honesty

Signal forms in the lab are the experimental Angular 21 API. The curriculum says so. Reactive forms remain the stable answer in an interview.

Company lists are study groupings. They are not internal question dumps.

Pip will not claim you are ready because you clicked through. Readiness moves when you finish lessons, answer checks, and sit a mock.
