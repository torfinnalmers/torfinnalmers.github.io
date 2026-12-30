export const SITE = {
  name: 'Torfinn Almers',
  role: 'Principal Designer',
  location: 'Stockholm, Sweden',
  availability: 'Stockholm, Sweden (on-site, hybrid, or remote across the Nordics)',
  region: 'Stockholm, Nordics',
  languages: ['Swedish', 'Norwegian', 'Danish', 'English'],
  thesis:
    'I follow messy problems to their root causes—and build the working systems underneath.',
  heroLead:
    'Digital experience design, information architecture, and strategy in healthcare across Sweden, Norway, and Denmark. Since 2026, I also build working software myself by directing AI coding agents under explicit rules and automated checks.',
  metaDescription:
    'Principal Designer in Stockholm connecting business, technology, and human experience in healthcare and complex systems—and building guarded working software with AI coding agents.',
  links: {
    email: 'torfinn.almers@gmail.com',
    linkedin: 'https://www.linkedin.com/in/torfinn/',
    github: 'https://github.com/torfinnalmers',
    portfolioRepo: 'https://github.com/torfinnalmers/torfinnalmers.github.io',
  },
} as const;

export const ABOUT_INTRO = {
  heading: 'It helps to like a good mess.',
  lead: 'Working as a Principal Designer in healthcare, I find that simple questions usually connect to business rules, technology, content, or clinic habits. I follow those dependencies to the root cause and build working systems underneath.',
  paragraphs: [
    'I started at Aleris in 2021 as a consultant on the patient booking service. Following dependencies led from booking to the three-country website rebuild, to consolidating more than 1,000 local patient documents, to an AI-readable brand system, and to 50-minute team workshops inside clinics.',
    'Since early 2026, I also build working software myself by directing AI coding agents under written briefs and fail-first checks. Hosting, security, and clinical sign-off stay with named engineers and clinicians.',
  ],
} as const;

export const WORKING_PRINCIPLES = [
  {
    title: 'Follow the strings before drawing screens',
    detail:
      'Surface briefs usually point to deeper dependencies across business rules, technology, and team habits. I map those dependencies before locking in an interface.',
  },
  {
    title: 'Design systems that both people and models can use',
    detail:
      'Whether a guideline is read by a nurse or a language model, it needs one shared source of truth and clear boundaries without hidden contradictions.',
  },
  {
    title: 'Turn important rules into automated checks',
    detail:
      'Prose instructions drift over time. When a rule matters and a machine can check it, I put it in a schema or test and watch the check fail before trusting it.',
  },
  {
    title: 'Keep accountability where comprehension lives',
    detail:
      'I own visible behavior, content rules, and schemas. Hosting, personal data, security code, and clinical sign-off stay with named engineers and clinicians.',
  },
] as const;

export const BACKGROUND_TIMELINE = [
  {
    period: '2023–present',
    role: 'Principal Designer, Aleris',
    detail:
      'Digital experience design, patient information architecture, AI-readable brand system, and clinic service culture across Sweden, Norway, and Denmark.',
  },
  {
    period: '2021–2023',
    role: 'Design Consultant at Aleris (via Vinnovera)',
    detail:
      'Lead designer on the patient booking service, then led the three-country website strategy and information architecture rebuild.',
  },
  {
    period: '2020–2021',
    role: 'Service Designer, Valtech (Arbetsförmedlingen)',
    detail:
      'Worked across product teams and domain experts at the Swedish Public Employment Service on user research and regulatory-compliant digital services.',
  },
  {
    period: '2018–2019',
    role: 'Head of UX & Service Design, Vinnovera',
    detail:
      'Joined Vinnovera’s management team after co-designing a company-wide culture and leadership model; coached the design team alongside client work including Zenicor Medical Systems.',
  },
  {
    period: '2015–2018',
    role: 'Product Design Lead & Consultant (Whylab Sthlm / Vinnovera)',
    detail:
      'Led product discovery and UX for Doctrin Flow & Flow Admin, BookBeat (Kids prototype), and IST Labs. Designed and taught a three-month UX and collaboration course for front-end developer students at KYH.',
  },
  {
    period: 'Earlier',
    role: 'Web Design & Front-End Roots',
    detail:
      'Started hands-on in web design and front-end development before moving into interaction design and service strategy.',
  },
] as const;

export const HOW_I_BUILD = {
  title: 'How I Build Working Software With AI Coding Agents',
  lead: "I am a designer, I don't read code, and I treat the coding agent as my development team and engineering lead—held to explicit rules, schemas, and fail-first automated checks.",
  execSummary: {
    role: 'Principal Designer / Agent Harness Architect',
    scope: 'Aleris operational systems (Patient Information, Brand System) plus this public portfolio repository.',
    collaborators:
      'Platform engineer (hosting & release infrastructure), clinicians (medical sign-off), AI coding agents.',
    bottomLine:
      'Measured across 142 sessions: structured 4-line briefs over 800 characters cut turns from 17.6 to 11.7 and halved corrections. Every rule that matters and can be machine-checked becomes a test.',
  },
  operatingLoop: [
    {
      label: 'Think first, away from the code',
      detail:
        'Strategy and concept work live in a separate folder; what crosses into development is a written brief.',
    },
    {
      label: 'Open with four lines',
      detail:
        'Goal as an outcome, what is settled, what is mine to decide, and what done looks like. Across 142 sessions, openers under 80 characters averaged 17.6 turns; openers over 800 characters averaged 11.7 turns with half the corrections.',
    },
    {
      label: 'Question the plan',
      detail:
        'The agent lists the assumptions the plan rests on and checks the cheap ones before building.',
    },
    {
      label: 'Build in isolation',
      detail: 'One task, one session, one separate working copy, one pull request.',
    },
    {
      label: 'Judge the result, not the code',
      detail:
        'Evaluate finished pages and verification evidence—which checks ran, and whether each new check was seen failing first.',
    },
  ],
  checkMechanisms: [
    {
      label: 'Fail-first checks',
      detail: 'No check is trusted until seen failing on a real violation.',
    },
    {
      label: 'Per-suite ratcheting test counts',
      detail:
        'Each test suite is counted separately so one suite cannot silently disappear while others grow.',
    },
    {
      label: 'Word-budgeted instruction files',
      detail:
        'Shared session instructions stay short, with automated warnings when they grow past budget.',
    },
    {
      label: 'Schemas and closed vocabularies',
      detail:
        'Documents breaking schema or inventing unexamined status terms do not build.',
    },
    {
      label: 'Design rules as tests',
      detail:
        'UX and accessibility constraints live directly in automated tests (for example, no pre-selected form answers, minimum readable print and web sizes, WCAG 2.2 AA).',
    },
  ],
  visibilityTest: [
    'Could I see the mistake? If nobody human understands a system, nobody can carry accountability for it. I handle that by separating behavioral and domain comprehension (what I own through visible outputs, closed schemas, and fail-first checks) from foundation and code comprehension (owned by a named platform engineer).',
    'If a page, flow, or guide is wrong, I can catch it by looking. If an access-control rule is wrong, everything looks fine until it matters. Hosting, authentication, personal data, security code, and production release stay with software engineers and explicit human sign-off. The agent prepares changes and evidence, never deploys on its own word, and never modifies its own permissions.',
  ],
  harnessNote:
    'This portfolio itself uses a four-suite automated harness (Zod closed vocabularies & word budgets, WCAG token contrast & /llms.txt parity, Playwright + axe-core WCAG 2.2 AA audits, and interactive visual E2E checks) plus a per-suite ratcheting count guard.',
} as const;
