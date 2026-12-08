import type { ProjectSlug, ProjectText } from '@/types/project'

/**
 * Versão em inglês dos textos de cada projeto. `Record<ProjectSlug, ...>` faz
 * o TypeScript recusar o build se um slug ficar sem tradução.
 */
export const projectsEn: Record<ProjectSlug, ProjectText> = {
  debrief: {
    title: 'Debrief',
    kindLabel: 'Personal project',
    tagline:
      'Trading journal SaaS: quick trade logging, performance metrics calculated on the spot and AI feedback on your history.',
    brief: {
      problem: 'Traders track their trades in manual spreadsheets, with no real-time view of performance.',
      contribution:
        'End to end: Postgres modeling with RLS from the schema up, auth, real-time quotes (BRL/USD/EUR), dashboards and PDF export.',
      result: 'Live and under active development, my biggest personal project so far.',
    },
    highlight: {
      label: 'flow',
      lines: ['log the trade → metrics instantly', 'BRL · USD · EUR in real time', 'report → PDF'],
    },
    caseStudy: {
      overview:
        'Debrief (formerly Liquid Journal) is a financial journal for traders: logging each trade takes seconds, with the calculator closing the result, and performance metrics come out instantly, replacing the manual spreadsheets most traders still use to track results.',
      problem:
        'Traders usually track their trades in manual spreadsheets, which are error-prone and give no real-time view of performance or consistency. The goal was to take the manual work out of that tracking, from the database modeling to the last screen of the product.',
      process:
        'Development started with the relational database model in Supabase/PostgreSQL, designed to handle a high volume of trades with Row Level Security from the foundation. From there came authentication, real-time quote APIs for multi-currency support (BRL/USD/EUR) and the metrics visualization layers.',
      solution:
        'The application, built with Next.js and TypeScript, covers trade logging with a calculator and exchange rates, performance dashboards with ECharts and a P&L calendar, AI feedback on the history through the Claude API, monitoring of open trades with push alerts, PDF and CSV export, components built with Radix UI and shadcn, a 3D scene with React Three Fiber and GSAP on the home page, and support for Portuguese and English.',
      technologies: [
        'Next.js',
        'TypeScript',
        'Supabase (Auth + PostgreSQL)',
        'Row Level Security',
        'Tailwind CSS',
        'Radix UI',
        'Framer Motion',
        'React Three Fiber',
        'GSAP',
        'ECharts',
        'Claude API',
        'Web Push',
        'jsPDF',
        'Vitest',
      ],
      challenges:
        'Modeling a relational database that could handle a high volume of trades with row-level security (RLS) from the schema up, and syncing exchange rates in real time for multi-currency support without hurting interface performance.',
      result:
        'It is already live and is my biggest personal project so far: authentication, solid data modeling and an interface designed from the database to the final screen, with development still active.',
      gallerySteps: ['Trade logging', 'Performance dashboard', 'Real-time multi-currency support', 'PDF report export'],
    },
  },
  'constela-orion': {
    title: 'Constela & Órion',
    kindLabel: 'Personal project',
    tagline: 'Gamified pixel-art study platform with two swappable universes, working fully offline.',
    brief: {
      problem:
        'Studying for civil-service exams is spread across spreadsheets, exam-notice PDFs and loose flashcard apps, with no reason to come back the next day.',
      contribution:
        'End to end: product, pixel art, a Canvas particle engine, flashcards with FSRS and local-first sync with Supabase.',
      result: 'Under development, with 293 automated tests and a custom domain coming soon.',
    },
    highlight: {
      label: 'local-first',
      lines: ['study offline → saved on the device', 'sign in → syncs in the background', 'FSRS-6 schedules the next review'],
    },
    caseStudy: {
      overview:
        'Constela & Órion is a gamified pixel-art study platform for public-service exams: weekly schedule, exam syllabus with progress on each topic, quizzes with explanations, timed mock exams and flashcards with spaced repetition. It has two swappable universes, Constela (pink, with the little bee) and Órion (dark, with the axolotl Ori), each with its own mascot, palette and animated sky.',
      problem:
        'People studying for public-service exams usually split their plan across spreadsheets, exam-notice PDFs and loose flashcard apps, with no view of what has already been covered and no reason to come back the next day. The goal was to bring everything into one place and turn consistency into a game, without punishing a missed day.',
      process:
        'I started with the local data model: every screen reads and writes on the device, with Zustand and IndexedDB, so the app works offline from the first visit. On top of that came a custom sync engine with Supabase (Postgres with RLS), which runs in the background when there is an account and never mixes data from different accounts. The visual identity grew alongside: pixel-art sprites defined in code, themes switched with CSS and a Canvas 2D particle engine for the sky of each universe.',
      solution:
        'The app covers a drag-and-drop schedule, a syllabus with progress per topic, a question bank with quizzes and timed mock exams, flashcards scheduled by FSRS-6, XP, achievements and performance feedback generated by Gemini. The opening is a game intro with sound effects synthesized in Web Audio, and royalty-free chiptune tracks loop in the background, with an option to turn them off in settings.',
      technologies: [
        'Next.js 16 (App Router, Cache Components)',
        'React 19',
        'TypeScript',
        'Tailwind CSS 4',
        'Zustand + IndexedDB',
        'Supabase (Auth + PostgreSQL, RLS)',
        'FSRS-6',
        'Canvas 2D',
        'Web Audio API',
        'Gemini',
        'Vitest',
      ],
      challenges:
        'Syncing data that is born offline without losing anything or mixing accounts, and keeping the app light despite the animations: I replaced the animation and chart libraries with custom CSS and SVG and started loading Supabase, forms and secondary screens on demand, which cut 35% to 61% of the JavaScript on each screen.',
      result:
        'Both universes are complete, with 293 automated tests and initial JavaScript between 210 and 275 KB per screen. The next steps are the custom domain and, after that, bringing the app to ENEM as well.',
      gallerySteps: [
        'Game intro and universe selection',
        'Schedule and syllabus with progress on each topic',
        'Quizzes, mock exams and flashcards with FSRS',
        'Local-first sync with the account',
      ],
    },
  },
  'connect-valley': {
    title: 'Connect Valley 2026',
    kindLabel: 'RF Group',
    tagline:
      'Complete platform for the Connect Valley 2026 event: public site, attendee app, sponsor portal and operations dashboard.',
    role: 'Software Development Intern at RF Group',
    brief: {
      problem:
        'Site, check-in, sponsorship, networking and internal operations on a single platform, with the same login serving four audiences.',
      contribution:
        'Full-Stack on the team: App Router + Supabase (multi-schema Postgres, Auth and RLS deciding in the database), iOS/Android apps via Capacitor, PWA and sync crons.',
      result: 'Covers the event end to end, with hundreds of automated tests; still under active development.',
    },
    highlight: {
      label: 'one login, four audiences',
      lines: ['attendee · sponsor · operations · site', 'RLS decides, in the database, what each one sees'],
    },
    caseStudy: {
      overview:
        'Connect Valley 2026 is an event platform with four products in the same codebase: public site, attendee app, sponsor portal and an internal operations dashboard, with native iOS/Android apps, an installable PWA and the same login identity for every audience.',
      problem:
        'The event needed to unify the public site, check-in, sponsor management, networking and internal operations on a single platform, with the same login serving completely different audiences and automatic sync with the external ticketing and operations tools.',
      process:
        'I work as a Full-Stack developer on the team, in the Next.js App Router integrated with Supabase: Postgres with multiple schemas, Auth and RLS deciding, in the database itself, what each audience sees. The codebase is packaged as a native iOS/Android app via Capacitor and also as an installable PWA, with cron jobs syncing tickets from Doity and operations via Notion.',
      solution:
        'The platform covers a public site with self-service sponsorship sales, a complete attendee app (schedule, networking, ranking with gamification, digital QR ticket, session check-in), a sponsor portal (booth management, QR scanning for leads, talent pool) and an operations dashboard with dozens of modules, from check-in to the sales pipeline in kanban.',
      technologies: [
        'Next.js 14 (App Router)',
        'React 18',
        'TypeScript',
        'Tailwind CSS',
        'Framer Motion',
        'Supabase (multi-schema Postgres, Auth, RLS)',
        'Capacitor (iOS/Android)',
        'PWA',
        'Vitest + Testing Library',
        'Doity and Notion integrations',
      ],
      challenges:
        'Keeping a single identity in which the same login serves four different audiences, with authorization decided by RLS in the database instead of screen logic, and syncing tickets and operations automatically without manual intervention.',
      result:
        'Hundreds of automated tests, native apps via Capacitor, an installable PWA and automatic ticket and operations integrations: the platform already covers Connect Valley 2026 from start to finish and is still under active development.',
      gallerySteps: [
        'Public site and self-service sponsorship',
        'Attendee app (schedule, networking, QR ticket)',
        'Sponsor portal',
        'Operations dashboard',
      ],
    },
  },
  'mapa-disc': {
    title: 'Mapa DISC',
    kindLabel: 'RF Group',
    tagline:
      "The group's central behavioral-assessment service: it administers the test, calculates the profile and delivers the result to several consumer systems via API and signed webhook.",
    role: 'Software Development Intern at RF Group',
    brief: {
      problem:
        'Three systems in the group needed the same behavioral assessment without tripling the questionnaire and the calculation.',
      contribution:
        'I designed the service as a bounded context: isolated schema, access only through RPC, API keys, a signed (HMAC) webhook with replay protection. Decision recorded in an ADR.',
      result: 'In production with two consumers (Atlas RH and Connect Valley), proven end to end.',
    },
    highlight: {
      label: 'contract',
      lines: ['emit → /teste/<token>', 'webhook · HMAC-SHA256 · ±300s · dedupe', '200 response · result available'],
    },
    caseStudy: {
      overview:
        'Mapa DISC administers behavioral assessments (DISC, Spranger motivators and strengths), calculates each person\'s profile and returns the result both to the respondent and to the system that requested the assessment. It is not a module of a single app: it is a capability shared by the group, currently serving Atlas RH and Connect Valley.',
      problem:
        'Every system in the group needed a behavioral assessment, and replicating the questionnaire and the calculation in each one would lead to three diverging versions of the same rule. The challenge was to expose it as a single service, without DISC having to know the vocabulary of any consumer or being rewritten for every new system plugged in.',
      process:
        'I designed DISC as a closed bounded context: all the data and the calculation live in a dedicated Postgres schema, with no table GRANT to the outside, so direct access returns 42501, by design. Consumers talk only through RPCs, and the external identity travels opaque (a reference such as pessoa:<uuid>), so the service never comes to know the domain of whoever calls it. The architecture decision (hub-and-spoke, with DISC as the provider) is recorded in an ADR in the repository.',
      solution:
        'Each assessment starts from a server-to-server issue call authenticated by an API key and generates a unique link (/teste/<token>) valid for 1 to 90 days. The person answers without logging in: the token is the only credential and the database stores only the hash. On completion, the server computes the scores on a 0 to 100 scale per dimension, returns the reading of their own style to the respondent and the map with job fit to the operator, and fires a signed webhook so the originating system can pull the result.',
      technologies: [
        'Next.js',
        'TypeScript',
        'Supabase (Postgres + Vault)',
        'Isolated schema with RPC-only access',
        'API keys with SHA-256 digest',
        'Signed webhook (HMAC-SHA256)',
        'Per-event dedupe, backoff and dead-letter',
        'Vercel',
      ],
      challenges:
        "Closing the context boundary without blocking the integration: no consumer reads a DISC table, so the whole contract (issue, read, completion) had to fit in versioned RPCs and a replay-proof webhook: an HMAC signature over timestamp and body, a ±300s window, per-event dedupe and retries with backoff and dead-letter. And keeping the respondent's page open without login, with the token as the only credential, storing only the hash.",
      result:
        'In production and operational, with two integrated consumers: Atlas RH and Connect Valley, the latter proven end to end (issue → response → webhook 200 → read). The bridge is thin and standardized enough to plug in the CRM and future consumers without a rewrite.',
      gallerySteps: [
        'Invitation issued with link and token',
        'Test answered without login',
        'Profile calculation and job fit',
        'Signed webhook to the originating system',
      ],
    },
  },
  'central-chamados': {
    title: 'RFG Help Desk',
    kindLabel: 'RF Group',
    tagline:
      "Internal ticketing system for R. Feitosa Group: tickets open without login, deadlines by urgency, a team dashboard and KPIs, triggered from inside any system in the group.",
    role: 'Software Development Intern at RF Group',
    brief: {
      problem: 'Opening a ticket had to take under a minute, with no login, and still produce deadlines, tracking and KPIs.',
      contribution:
        'React + Vite with no UI framework; business rules in pure functions with 47 tests; the entire public surface in security definer functions, so anon reads no table at all.',
      result: 'In production in the group, integrated with Atlas Hub, with the team queue in real time.',
    },
    highlight: {
      label: 'ticket',
      lines: ['protocol · high urgency', 'two deadlines frozen at opening', 'anon → 0 readable tables'],
    },
    caseStudy: {
      overview:
        'The Help Desk is the internal support channel of R. Feitosa Group: any employee opens a ticket when a system or piece of equipment has a problem, and the development and support team takes it and resolves it with agreed deadlines and service KPIs.',
      problem:
        'Opening a ticket had to be immediate, with no login and no sign-up, in under a minute, while still producing a traceable record, an agreed deadline and KPIs for the team. On top of that, a ticket had to be able to start from inside any system in the group, already knowing who the person is and where they came from.',
      process:
        'I built it in React 18 with Vite and TypeScript, with no UI framework: custom CSS with a light/dark theme. All the business rules live in pure functions covered by tests (deadlines, queue ordering, KPIs, attachment validation, reading the invite token), and the database permissions are tested on a disposable Postgres before anything ships. In Supabase, no table is readable by someone who is not logged in: the entire public surface is security definer functions.',
      solution:
        'Without logging in, the employee picks a department and name, points to where the problem is, describes it, attaches up to three screenshots and sets the urgency, and gets a protocol number with both deadlines already frozen. The Track tab looks up a protocol and returns status, owner and deadlines, never the description. The team has a dashboard with a queue ordered by the running deadline, actions to take, resolve and reopen, flagging of overdue tickets and an on-time percentage, plus a KPI screen by technician, system and department. An "Open ticket" button installed in Atlas Hub issues a token that brings name, department and originating system already filled in.',
      technologies: [
        'React 18',
        'TypeScript',
        'Vite',
        'Supabase (Postgres, Auth, Storage, Realtime)',
        'security definer RPCs + RLS',
        'Private storage with signed links',
        'Vitest (47 tests)',
        'Permission tests on a local Postgres',
        'Vercel',
      ],
      challenges:
        'Leaving the door open without leaving the database exposed: since anyone opens a ticket without authenticating, anon reads no table at all. Everything goes through functions with limits on openings per person and in total, screenshots go to a private bucket and the protocol lookup never returns the description. The deadlines, computed by a trigger from the urgency and the responsible group, are frozen at opening so the KPI can be audited later.',
      result:
        'In production serving the group, with the open button already integrated into Atlas Hub and the team queue running on real-time updates. The critical rules (deadlines, queue ordering and KPIs) are covered by 47 automated tests, and the database permissions have their own suite.',
      gallerySteps: [
        'Opening in under a minute, no login',
        'Protocol and deadlines by urgency',
        'Team dashboard with queue and SLA',
        'KPIs by technician, system and department',
      ],
    },
  },
  'site-loading': {
    title: 'Loading Jr Website',
    kindLabel: 'Redesign · Loading Jr',
    tagline:
      "Full redesign of the website of UFC Sobral's software junior enterprise: new identity, animated intro and code-generated 3D scenes.",
    role: 'Redesign developer at Loading Jr',
    brief: {
      problem:
        "The junior enterprise's site looked like a template: generic illustrations, lots of empty space and no page for the projects the team delivers.",
      contribution:
        'Redesign and development of the whole site: new identity from the brand Figma, a GSAP intro, code-generated 3D scenes, a portfolio with one page per project, team page, 404 and a custom cursor.',
      result: 'Ready and live as a preview, awaiting final approval to move to the official domain.',
    },
    highlight: {
      label: '3D with a plan B',
      lines: ['hardware WebGL2 → 3D scene', 'no GPU → CSS drawing', 'reduced motion → intro skipped'],
    },
    caseStudy: {
      overview:
        'Loading Desenvolvimento Jr. is the software junior enterprise of UFC in Sobral, which builds websites, systems and apps for micro and small businesses. The redesign rebuilt the site from end to end: a home page with an animated intro and 3D scenes, a portfolio with a page for each project, a team page, About, Links and a custom 404.',
      problem:
        'The old site had large white areas with no purpose, template illustrations, titles with no personality and services presented in blocks of text. The brand purple appeared without a system behind it, and the projects delivered by the team had nowhere to be shown.',
      process:
        'I started with the direction: the color tokens and typography from the rebranding file in Figma, a diagnosis of the old site and rules that could not be broken, such as not inventing clients, numbers or cases. Development was done with an AI agent (Claude Code) executing that brief, with each step verified by build, end-to-end tests and screenshots at several widths. The portfolio data came from the real repositories of the clients.',
      solution:
        'The site has a GSAP intro in which the loading bar turns into the logo, 3D scenes in Three.js and React Three Fiber made entirely in code (symbols in 3D text and the logo ring extruded from the brand vector), page transitions with the View Transitions API, a custom neon cursor and a 404 where the loading stalls at 40.4%. Devices without a GPU get a CSS drawing in place of the 3D.',
      technologies: [
        'Next.js 16 (App Router)',
        'React 19',
        'TypeScript',
        'Tailwind CSS 4',
        'Three.js + React Three Fiber',
        'GSAP',
        'View Transitions API',
        'Playwright (E2E)',
        'Claude Code',
      ],
      challenges:
        'Keeping the 3D and the animations from weighing down phones. The scenes mount one at a time, only near the screen, and release WebGL when they are far away; with that, main-thread blocking on the home page load dropped from ~650 to ~340 ms on a simulated Pixel 7, without changing the look. Later, an audit from 300 to 2560 px left every page free of horizontal overflow, including on a phone in landscape.',
      result:
        'The site is ready, with 41 end-to-end tests on desktop and mobile, and live as a preview while it awaits final approval to replace the current version on the official domain.',
      gallerySteps: [
        'Animated intro and banner with 3D',
        'Services, process and differentiators',
        'Portfolio with one page per project',
        'Team, About, Links and 404',
      ],
    },
  },
  'goup-training': {
    title: 'GoUp Training',
    kindLabel: 'Team front-end · Loading Jr',
    tagline: 'Multi-vertical ecosystem for continuing education, mentoring and clinic management in dentistry.',
    collaboration: 'I contributed only to the front-end, as part of the Loading Jr team.',
    brief: {
      problem:
        'Bringing very different fronts onto a single platform (courses and postgraduate programs, dentist area, admin dashboard, planning and rental) without losing visual and navigation consistency.',
      contribution:
        'Team front-end with the Loading Jr team: dentist area (authentication, patients, orders), admin dashboard and institutional pages, in the Next.js App Router, integrating with the API built by another part of the team.',
      result:
        'In production: site, dentist area and admin dashboard live for the first postgraduate program in Dentistry in Sobral and the region.',
    },
    highlight: {
      label: 'fronts',
      lines: ['site · dentist area · admin dashboard', 'E2E: disposable Postgres → migrations → login and CRUDs'],
    },
    caseStudy: {
      overview:
        'GoUp Training is the first postgraduate institution in Dentistry in Sobral and the region, with an ecosystem that goes beyond courses: 1:1 mentoring, clinical care, guided surgical planning, equipment rental and a network of partners.',
      problem:
        'The challenge was to bring very different fronts onto a single platform: courses and postgraduate programs, the dentist area (login, patients, orders), a complete admin dashboard and planning and rental modules, keeping visual and navigation consistency across all of them.',
      process:
        'I worked only on the front-end, as part of the Loading Jr team, building the dentist area (authentication, patient registration, order management), the admin dashboard and pages of the institutional site, in Next.js with the App Router.',
      solution:
        'The platform covers the multi-vertical institutional site, authentication and a dentist area with patient and order management, an admin dashboard, and planning modules and an equipment rental catalog. All of it is covered by an end-to-end test suite that spins up a disposable Postgres, applies migrations and tests login and CRUDs through the browser.',
      technologies: ['Next.js (App Router)', 'TypeScript', 'Tailwind CSS', 'Lucide Icons', 'Playwright (E2E)'],
      challenges:
        'Keeping UI and navigation consistent across fronts this different (institutional site, dentist area, admin dashboard), working as a team and integrating with an API developed by another part of the team.',
      result:
        'GoUp Training, the first postgraduate program in Dentistry in Sobral and the region, is already in production, with the public site, dentist area and admin dashboard live.',
      gallerySteps: [
        'Multi-vertical institutional site',
        'Dentist area (login and patients)',
        'Admin dashboard',
        'Planning and equipment rental',
      ],
    },
  },
  'ana-bijus': {
    title: 'Ana Bijus',
    kindLabel: 'Technical assessment',
    tagline: 'Jewelry and costume jewelry e-commerce with authentication, cart and order history.',
    caseStudy: {
      overview:
        'AnaBijus is a jewelry and costume jewelry e-commerce built in React, simulating a complete shopping journey (from catalog to checkout) with authentication, a persistent cart and order history.',
      problem:
        'The challenge, set as a technical assessment, was to build a complete e-commerce application without a real back end: user authentication, protected routes, a persistent cart and a coherent purchase flow, keeping the code ready to evolve into a real API.',
      process:
        'The catalog starts from a data mock (Products.json) consumed in an abstract way, so a real API can replace it without rewriting the consuming logic. From there, development moved through authentication with conditional redirects, a sidebar cart and a profile page with order history.',
      solution:
        'The result is a React SPA with React Router, protected routes that redirect logged-out users to login and send them back to the page they wanted after authenticating, global product search, a cart persisted in LocalStorage with real-time total calculation, and a profile panel with the history of completed orders.',
      technologies: ['React', 'Vite', 'React Router DOM', 'LocalStorage API', 'Font Awesome', 'CSS3 (Flexbox/Grid)', 'Vercel'],
      challenges:
        'Persisting session, cart and order history only in the browser, without a back end, required designing a coherent data layer in LocalStorage and synchronizing protected-route redirects without breaking the user experience.',
      result:
        'Published on Vercel, with a complete purchase flow (catalog, cart, checkout and order history) and an architecture ready to receive a real API without rework.',
      gallerySteps: [
        'Login with smart redirect',
        'Catalog with global search',
        'Persistent cart',
        'Checkout',
        'Order history in the profile',
      ],
    },
  },
  'cinesol-cinema': {
    title: 'CineSol Cinema',
    kindLabel: 'Pair project · Loading Jr',
    tagline: 'Digital box office system with seat selection, combos and checkout with multiple payment methods.',
    collaboration:
      "Developed in a pair with Antonio Breno Oliveira Magalhães, as part of Loading Jr's trainee selection process.",
    caseStudy: {
      overview:
        "CineSol Cinema is a digital box office application built during Loading Jr's trainee selection process, simulating a real flow for buying tickets and snack-bar items.",
      problem:
        'The challenge was to deliver, in a pair and from a design defined in Figma, a complete and polished Next.js application: from the movie showcase to purchase confirmation, going through authentication, seat selection and payment.',
      process:
        'The work was split by pages and flows within the Next.js App Router: movie catalog, details, seat selection with modals, combo selection, checkout with card or Pix and confirmation with a receipt by download or email, with forms validated through React Hook Form and Zod.',
      solution:
        'The result is a Next.js application with TypeScript covering the complete box office flow: login/sign-up, seat selection, combos, multiple payment methods, purchase confirmation and receipt, plus rewards and support pages.',
      technologies: ['Next.js (App Router)', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'React Hook Form', 'Zod', 'Lucide React'],
      challenges:
        'Coordinating a multi-step purchase flow (seats, combos, payment, confirmation) between two developers, keeping visual and state consistency across all the pages.',
      result:
        "An application published on Vercel that reflects a real cinema purchase flow, delivered as part of Loading Jr's trainee selection process.",
      gallerySteps: ['Movie showcase', 'Seat selection', 'Snack-bar combos', 'Payment (card or Pix)', 'Confirmation and receipt'],
    },
  },
  'jogo-da-velha': {
    title: 'Tic-Tac-Toe',
    kindLabel: 'Vanilla JavaScript',
    tagline: 'Single-page tic-tac-toe with win logic, move history and a scoreboard that persists during the session.',
    caseStudy: {
      overview:
        'Tic-tac-toe built to practice programming logic and DOM manipulation with plain JavaScript, with no frameworks.',
      problem:
        'The goal was to practice fundamentals (win checking on a matrix, game state control and DOM updates) without depending on libraries.',
      process:
        'The board was modeled as a matrix in JavaScript, with a check function walking rows, columns and diagonals after every move to detect a win or a draw.',
      solution:
        'The result is an ES6+ JavaScript SPA with HTML5 and CSS3 (Flexbox/Grid), including a visual move history and a scoreboard that persists during the session.',
      technologies: ['JavaScript (ES6+)', 'HTML5', 'CSS3 (Flexbox/Grid)', 'GitHub Pages'],
      challenges:
        'Implementing the win-checking algorithm (rows, columns and diagonals) in a clean, reusable way, without duplicating logic for every possible combination.',
      result:
        'A small but complete project, published on GitHub Pages, that reinforced the fundamentals of programming logic and DOM manipulation without frameworks.',
      gallerySteps: ['Interactive board', 'Win/draw detection', 'Move history', 'Session scoreboard'],
    },
  },
  'bot-previdenciario': {
    title: 'Social Security Bot',
    kindLabel: 'WhatsApp bot · RF Group',
    tagline:
      "Automated WhatsApp support for the clients of the social-security department. It answers frequent questions with texts approved by the department and hands anything about the person's own case to the team. No answer is generated by AI.",
    role: 'Software Development Intern at RF Group',
    collaboration:
      'Audio transcription and the learning mode were built by Antonio Breno Oliveira Magalhães, a teammate.',
    frameLabel: 'WhatsApp · fictional client',
    statusLabel: { label: 'In testing with the department', live: false },
    brief: {
      problem:
        'The social-security department answered the same questions on WhatsApp by hand, one by one (documents, medical exams, deadlines, RPV, scams), and that took time away from what only the team can do.',
      contribution:
        'The business rules came before the code. I built the menu and keyword engine, the QR-code connection, the panel where the department approves each text, the usage report and the encrypted conversation archive.',
      result:
        'In testing with the department: it has already answered in a real conversation and awaits final approval of the texts to serve clients. It also answers in audio, with a natural voice. There are 630 automated tests.',
    },
    highlight: {
      label: 'no AI in the answer',
      lines: ['numbered menu + keywords', 'only department-approved text goes live', 'personal case → team, bot goes silent for 12 h'],
    },
    caseStudy: {
      overview:
        "WhatsApp assistant for the social-security department of a law firm. It answers general questions about INSS and benefits and hands to the team, with a notice, everything that depends on the person's case.",
      problem:
        'The questions repeat all day: what to bring to the medical exam, how long it takes, when the RPV is paid, whether a message is a scam. On a sensitive topic, the bot cannot get it wrong or make things up. That is why the firm asked for a bot without AI, with texts reviewed by the department itself.',
      process:
        'I started by writing the business rules, numbered, and only then moved to code. Understanding uses a numbered menu and keywords with examples and counterexamples per topic, tested against a corpus of questions. The WhatsApp layer is separate from the engine, and a terminal simulator replays the whole conversation without any phone.',
      solution:
        "The client receives a welcome, a privacy notice and the menu. The answer to a common question is the text approved by the department. When the conversation is about their own case (progress, a document sent, bad news), the bot hands over to the team, says so if it is outside business hours and stays silent in that conversation for up to 12 hours. If someone from the team replies through the app, the bot goes quiet too. The department uses a panel to approve or request changes to each text and to see the usage report. The most common answers also come out as audio, recorded with a natural voice from the approved text, for people who prefer to listen.",
      technologies: [
        'Node.js 24',
        'TypeScript',
        'Fastify',
        'WhatsApp via QR code (Baileys)',
        'SQLite (node:sqlite)',
        'Zod',
        'YAML for the content',
        'RSA encryption on the conversation archive',
        'Audio replies with synthetic voice (ElevenLabs)',
        'Vitest (630 tests)',
      ],
      challenges:
        'Knowing when not to answer. A single word is not enough: "medical exam" in a general question is one thing, but "my medical exam was denied" is a personal case. Each topic got examples and counterexamples, and the whole corpus runs in the tests. The other challenge was privacy: stored conversations are encrypted with a public key, the private key never goes to the server, and the team\'s numbers are left out of every analysis.',
      result:
        'The bot answered in a real conversation and is in testing with the department, awaiting final approval of the texts to serve clients. The 630 automated tests cover the engine, the channel, persistence, the content and the audio.',
      gallerySteps: [
        'Welcome, privacy notice and menu',
        'Common question with approved text',
        'Personal case goes to the team',
        'Text approval panel',
      ],
    },
  },
  'bot-relatorio': {
    title: 'Daily Report Bot',
    kindLabel: 'Reading robot · RF Group',
    tagline:
      "Assistant for the legal team. It logs into the firm's case-management system, only reads, and delivers the daily report: schedule, overdue deadlines, forgotten court notices, stalled cases and the spreadsheet cross-check.",
    role: 'Software Development Intern at RF Group',
    frameLabel: 'daily report · fictional data',
    statusLabel: { label: 'Internal use', live: true },
    brief: {
      problem:
        "To know what was due and what had been left behind, someone on the legal team had to open the case-management system screen by screen: schedule, overdue tasks, court notices with no task.",
      contribution:
        'I built from scratch the robot that navigates the system read-only, the daily report functions in HTML and PDF, the weekly dashboard for management and the spreadsheet exports.',
      result:
        "Runs on the firm's real data: the five report functions together take about 3 minutes. There are 288 automated tests.",
    },
    highlight: {
      label: 'read-only',
      lines: ['send-blocking guard on before login', 'no active guard → no function runs', 'the bots dashboard receives counts only'],
    },
    caseStudy: {
      overview:
        "It is one of the bots in the firm's automation. It logs into VIOS, the case-management system, and reads schedule, tasks, court notices and cases. It changes nothing and turns what it read into a daily report with the urgent items first.",
      problem:
        'An overdue deadline and a court notice with no task only show up for whoever looks, screen by screen. The robot had to see all of that with zero risk of clicking "Save", "Complete" or "Delete" in a legal system in production.',
      process:
        'I mapped the system screens live, read-only, and found that almost all searches open through GET with the filters in the URL. Reading became URL-based and windowed, because the system refuses more than 1,000 rows. When a window comes back full, it is split in half. Each function has fictional fixtures and a demo mode that runs without a password and without the system.',
      solution:
        "There are five functions in a single report: today's and tomorrow's schedule, the scoreboard of overdue tasks by owner and by age, court notices with no task, stalled cases and the cross-check of another bot's spreadsheets, which says what is already registered and what is new. Once a week a PDF dashboard also goes out for management, with the resolution rate and each lawyer's workload. On demand, it exports to a spreadsheet (CSV and JSON) the entire portfolio of an area, flagging active cases with no open task, and merges the comments of the last 90 days for a list of cases.",
      technologies: [
        'Python 3.12',
        'Selenium',
        'Headless Chrome',
        'GET-based reading with windows',
        'HTML and PDF report',
        'unittest (288 tests)',
        'launchd / cron',
      ],
      challenges:
        'Guaranteeing the robot writes nothing. A send-blocking guard is switched on in the browser before login: forms, POST and sendBeacon are blocked, except the searches the bot itself marks and verifies. If the guard is not active, no function runs, and if it drops midway, the run stops. The dashboard that tracks the bots receives counts only: names, case numbers and links are stripped before any event leaves.',
      result:
        "Runs on the firm's real data, with the five report functions in about 3 minutes, and the output matches the system's own dashboards. The image is from the demo mode, with fictional data.",
      gallerySteps: [
        "Today's and tomorrow's schedule",
        'Overdue deadline scoreboard',
        'Court notices with no task',
        'Weekly PDF dashboard',
      ],
    },
  },
  'bot-connect-valley': {
    title: 'Connect Valley Bot',
    kindLabel: 'WhatsApp bot',
    tagline:
      "WhatsApp bot for the Connect Valley 2026 organizing group. It sent the countdown to the event every day at 5 a.m. and answered status commands.",
    frameLabel: 'WhatsApp · team group',
    brief: {
      problem:
        'The team organizing Connect Valley 2026 wanted a daily reminder in the group until the day of the event, with nobody having to send it by hand.',
      contribution:
        'I built the whole bot in Node: QR-code connection displayed on a web page, a message scheduled for 5 a.m., status commands, send retries and reconnection without duplicating schedules.',
      result: 'Deployed on Render. The QR connection built here became the base of the Social Security Bot.',
    },
    highlight: {
      label: 'reconnection',
      lines: ['QR on the page → device connected', 'cron at 05:00 (America/Fortaleza)', 'reconnected? the schedule does not duplicate'],
    },
    caseStudy: {
      overview:
        'A small, complete bot made for the WhatsApp group of the Connect Valley 2026 organizing team. Every morning it reminded everyone how many days were left until the event.',
      problem:
        'The daily reminder depended on someone remembering to send it. The bot also had to stay up on a free server, which sleeps and restarts, without losing the connection or sending the message twice.',
      process:
        "I started with the connection: the QR code appears on the bot's own web page, and the session is saved to disk to survive restarts. Then came the schedule in the Fortaleza time zone, the commands and the handling of WhatsApp's new identifiers.",
      solution:
        'At 5 a.m. the bot posts in the group how many days are left, calling out a different team member each day. The commands !status, !ping and !teste tell you whether it is connected. Sending has retries, the schedule is created only once even after reconnecting, and an auto-ping every 10 minutes keeps the server from sleeping.',
      technologies: ['Node.js', 'Baileys (WhatsApp Web)', 'node-cron', 'Express', 'Render'],
      challenges:
        'Keeping the connection stable on a free server: deleting the session only on a real logout, not creating repeated schedules on every reconnect, and dealing with WhatsApp sometimes sending a LID identifier in place of the number.',
      result:
        'It was deployed on Render with the automatic countdown. This is where I learned the QR connection and how to keep a WhatsApp bot running, which served as the base for the Social Security Bot.',
      gallerySteps: ['Page with the QR code', '5 a.m. countdown in the group', 'Status commands', 'Reconnection without duplicates'],
    },
  },
}
