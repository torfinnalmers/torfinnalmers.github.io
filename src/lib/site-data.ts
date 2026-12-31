export const SITE = {
  name: 'Torfinn Almers',
  role: 'Principal Designer',
  location: 'Stockholm, Sweden',
  availability: 'Stockholm, Sweden',
  region: 'Stockholm, Nordics',
  languages: ['Swedish', 'Norwegian', 'Danish', 'English'],
  thesis: 'It helps to like a good mess.',
  heroLead:
    "I'm a designer at Aleris, a healthcare company in Sweden, Norway, and Denmark. Small questions there usually have strings attached to business, tech, or ways of working. I follow the strings and design ways to deal with what I find.",
  heroInvite:
    "If you're untangling something similar, email me and we'll have a fika.",
  metaDescription:
    'Principal Designer in Stockholm working on services, information architecture, and design systems in healthcare across Sweden, Norway, and Denmark.',
  links: {
    email: 'torfinn.almers@gmail.com',
    linkedin: 'https://www.linkedin.com/in/torfinn/',
    github: 'https://github.com/torfinnalmers',
    portfolioRepo: 'https://github.com/torfinnalmers/torfinnalmers.github.io',
  },
} as const;

export const HOME_AI_BAND = {
  title: 'How I build with AI',
  lead: 'Since early 2026 I also build working software myself by directing AI coding agents under written rules and automated checks—including this site.',
  ctaLabel: 'How I build with AI →',
} as const;

export const ABOUT_INTRO = {
  heading: 'About me',
  lead: "Working as a designer in healthcare, I find that it helps to like a good mess. Seemingly innocuous questions usually have strings attached to business, tech, experience, or ways of working. I'm good at following those strings and designing ways to deal with the root causes.",
  paragraphs: [
    'I started at Aleris in 2021 as a consultant on the patient booking service. From there, the work expanded into the three-country website rebuild, consolidating over 1,000 local patient documents, an AI-readable brand system, and 50-minute clinic workshops.',
  ],
} as const;

export const WORKING_PRINCIPLES = [
  {
    title: 'Trace dependencies before drawing screens',
    detail:
      'Surface briefs usually point to deeper dependencies across business rules, technology, and team habits. I map those dependencies before locking in an interface.',
  },
  {
    title: 'Design systems that both people and models can use',
    detail:
      'Whether a guideline is read by a nurse or a language model, it needs clear rules and boundaries without hidden contradictions.',
  },
  {
    title: 'Turn important rules into automated checks',
    detail:
      'Written guidelines drift over time. When a rule matters and a computer can check it, I turn it into an automated check—and prove it catches a real mistake before trusting it.',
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
  title: 'How I build software with AI coding agents',
  lead: 'I work as a designer directing AI coding agents with written briefs, strict content rules, and automated checks. Hosting, security, and production release stay with named engineers.',
  execSummary: {
    role: 'Principal Designer',
    scope: 'Aleris operational tools (patient guides and the brand system) plus this public portfolio site.',
    collaborators:
      'Platform engineer (hosting & release infrastructure), clinicians (medical sign-off), AI coding agents.',
    bottomLine:
      'I write a clear brief before starting a coding session, turn rules a computer can check into automated tests, and review the live pages before handing off to engineering.',
  },
  operatingLoop: [
    {
      label: 'Think first, away from the code',
      detail:
        'Strategy and concept work live in a separate workspace. Only a clear written brief crosses into building.',
    },
    {
      label: 'Start with a written brief',
      detail:
        "For anything substantial, I start with four parts: the goal, what is already decided, what is still open, and what done looks like. I looked back at 142 sessions. The ones I opened with a long message took about a third fewer rounds than the ones I opened with a single line, and needed about half as many corrections. That doesn't prove the brief made the difference, but I write one now.",
    },
    {
      label: 'Question the plan',
      detail:
        'Before writing code, the agent lists the assumptions its plan relies on and checks the easy ones first.',
    },
    {
      label: 'Build in isolation',
      detail:
        'Larger changes are built in a separate copy of the project so unfinished work stays off the live site until reviewed.',
    },
    {
      label: 'Check the live work and the evidence',
      detail:
        'I test how the pages behave, push back on bloat or weak technical choices, and verify which checks actually ran before handing anything over for engineering review.',
    },
  ],
  checkMechanisms: [
    {
      label: 'Checks proven to catch real mistakes',
      detail:
        'Before trusting a new check, I plant a deliberate mistake and watch it fail. That weeds out checks that pass without testing anything.',
    },
    {
      label: 'Guard against missing checks',
      detail:
        'Coding agents can sometimes pass a check by quietly deleting tests. Counting each group of checks separately blocks any update if a group shrinks.',
    },
    {
      label: 'Short, capped rule files',
      detail:
        'When instruction files grow too long, AI agents start ignoring parts of them. An automated word limit keeps shared rules short enough to be followed.',
    },
    {
      label: 'Strict status and content rules',
      detail:
        'Every document must fill in required fields and use one of three agreed stages (draft, review, or published). Incomplete or mislabelled files cannot publish.',
    },
    {
      label: 'Design and accessibility rules as checks',
      detail:
        'UX and accessibility standards run automatically on every build—for example, no pre-selected form answers, readable text sizes, and WCAG 2.2 AA contrast.',
    },
  ],
  visibilityTest: [
    'Could I see the mistake? If no person understands a system, nobody can take responsibility for it. I try to keep the boundary clear: I own visible behavior, content rules, and automated checks, while a named platform engineer owns the code foundation and infrastructure.',
    'If a page, flow, or guide is wrong, I can catch it by looking. If an access-control rule is wrong, everything looks fine until it matters. Hosting, authentication, personal data, security code, and production release stay with software engineers and explicit human sign-off. The agent prepares changes and evidence, never deploys on its own word, and never modifies its own permissions.',
  ],
  harnessNote:
    'I designed the layout, edited the copy, and set the rules; coding agents wrote the code. Every change runs through automated checks for missing content, accessibility (contrast, keyboard navigation, screen-reader structure), interactive behavior, and keeping the plain-text AI summary in sync with the live pages. A count guard also blocks any update if a group of checks shrinks.',
} as const;

export const CONTACT_INVITE = {
  heading: 'Say hello or grab a fika',
  lead: 'Curious about a case, or want to compare notes on building with AI? Send an email—I am glad to meet for a fika in Stockholm or a short video call.',
  emailSubject: 'Fika or quick chat via torfinn.work',
  ctaLabel: 'Email me →',
  askMeHeading: 'Ask me about',
  askMeTopics: [
    'Designing services and content systems in regulated healthcare',
    'Directing AI coding agents as a designer with written rules and automated checks',
    'Coordinating design, web strategy, and teams across Sweden, Norway, and Denmark',
  ],
  casePrompt: 'Questions about how this worked, or what did not?',
  caseLinkLabel: 'Send me an email',
  aiPrompt: 'Curious how this works in practice, or want to compare notes?',
  aiEmailSubject: 'Comparing notes on building with AI (torfinn.work)',
} as const;
