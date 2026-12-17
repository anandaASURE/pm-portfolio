export type CaseStudyCategory = 'product' | 'systems';

export const publicAsset = (relativePath: string): string => {
  const base = import.meta.env.BASE_URL || './';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  return `${cleanBase}${relativePath.replace(/^\/+/, '')}`;
};

export interface ArtifactSheet {
  id: string;
  label: string;
  subtitle: string;
  highlights: string[];
  metricLabel?: string;
  metricValue?: string;
}

export interface MajorSkill {
  id: string;
  label: string;
  tone: 'amber' | 'navy';
  categoryLabel: string;
  summary: string;
  skillsBreakdown?: string[];
  resumeBasis?: string;
}

export interface CaseStudyDetailedOverview {
  narrative: string[];
  artifacts: string[];
  coreSkillsDemonstrated: string[];
  keywordGroups: {
    label: string;
    keywords: string[];
  }[];
  conceptNote?: string;
}

export interface CaseStudy {
  id: string;
  index: string;
  category: CaseStudyCategory;
  categoryLabel: string;
  statusLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  accentTheme: 'yellow' | 'navy' | 'red' | 'ink';
  timeframe: string;
  role: string;
  outcomeLabel: string;
  outcomeStatement: string;
  workflowSteps: string[];
  deliverables: string[];
  techStack?: string[];
  resumeBullets?: string[];
  detailedOverview?: CaseStudyDetailedOverview;
  skillIds: string[];
  problemStatement: string;
  approachPoints: string[];
  tradeoffsAndDecisions: string[];
  successMetrics: {
    name: string;
    target: string;
    rationale: string;
  }[];
  sheets: ArtifactSheet[];
  githubUrl?: string;
  demoUrl?: string;
  caseStudyUrl?: string;
  prdUrl?: string;
  caseStudyNarrative?: {
    disclaimer: string;
    whyIPickedThis: string;
    howILearnedPoints: string[];
    howILearnedCaveat: string;
    unsurePoints: string[];
    nextSteps: string[];
    learnedSoFar: string;
    footerCredit: string;
  };
  prdSummary?: {
    docTitle: string;
    docMeta: string;
    overview: string;
    sections: {
      index: string;
      title: string;
      summary: string;
    }[];
  };
  screenWalkthrough?: {
    id: string;
    step: string;
    title: string;
    subtitle: string;
    imageUrl: string;
    imageAlt: string;
    whatHappens: string;
    prdConnection: string;
    jargonTag: string;
  }[];
}

export interface ExperienceItem {
  id: 'iit-dhanbad' | 'vgnet-iiser';
  role: string;
  organization: string;
  period: string;
  mentor: string;
  projectTitle: string;
  impactSummary: string;
  bullets: string[];
  outcomeTag: string;
  skillIds: string[];
}

export interface CapabilityGroup {
  id: string;
  index: string;
  title: string;
  description: string;
  items: string[];
}

export interface OutcomeHighlight {
  id: string;
  context: string;
  outcomeTitle: string;
  workflowSummary: string;
  accent: 'yellow' | 'navy' | 'red' | 'ink';
}

export const PROFILE = {
  name: 'Ananda Jana',
  shortName: 'Ananda Jana',
  headlineRole: 'Aspiring Product Manager',
  institution: 'IISER Thiruvananthapuram',
  degree: 'BS-MS Dual Degree in I2 Data Science (Year 3)',
  period: 'Aug 2024 – Present',
  cgpa: '9.81 / 10',
  cgpaContext: 'First 4 Semesters',
  email: 'ananda24@iisertvm.ac.in',
  linkedin: 'https://www.linkedin.com/in/ananda-jana-2a5a43356',
  linkedinDisplay: 'linkedin.com/in/ananda-jana-2a5a43356',
  github: 'https://github.com/anandaASURE',
  githubDisplay: 'github.com/anandaASURE',
  resumePdfUrl: publicAsset('assets/aistudio/TARGET_MAIN_PRODUCT_M_RESUME_c3862cfd.pdf'),
  technicalResumePdfUrl: publicAsset('assets/aistudio/RESUME_ANANDA_7e90befb.pdf'),
  portraitUrl: publicAsset('assets/aistudio/001___THUMBNAIL__DesignREELcoverDAY3_8f977efa.png'),
  summary:
    'BS-MS Data Science student at IISER Thiruvananthapuram (CGPA 9.81/10) with research experience translating an ISRO-funded imaging spec into a production pipeline and comparing 8 graph architectures at IIT (ISM) Dhanbad. Bringing quantitative rigor, clear PRDs, and engineering fluency into Product Management.',
  seekingLine:
    'Seeking a Product Management internship focused on data-driven decision-making, evaluation metrics, and cross-functional execution.',
};

export const MAJOR_SKILLS: MajorSkill[] = [
  // 6 Major Product Management Skills
  {
    id: 'prd-scoping',
    label: 'PRD Writing & MVP Scoping',
    tone: 'amber',
    categoryLabel: 'Product Strategy & Framing',
    summary:
      'Framing ambiguous user & technical problems via Jobs-to-be-Done (JTBD), strict MVP scoping, explicit Non-Goals, P0–P2 requirements, and engineering-ready PRDs.',
    skillsBreakdown: [
      'Product Discovery & Problem Framing',
      'Jobs-to-be-Done (JTBD)',
      'MVP Scoping & Non-Goals',
      '6 User Stories & Acceptance Criteria',
      '13-Section PRD Authoring (.docx)',
    ],
  },
  {
    id: 'prioritization',
    label: 'Prioritization & Trade-Offs',
    tone: 'amber',
    categoryLabel: 'Product Decisions',
    summary:
      'Evaluating competing options against latency, safety, and scope constraints—from 30s/90s/5m grouping window tradeoffs to comparing 8 Hypergraph NN architectures.',
    skillsBreakdown: [
      'P0–P2 Requirements Prioritization',
      'Tradeoff Analysis (30s / 90s / 5m)',
      'Comparative Technical Evaluation',
      'Roadmap Direction Synthesis',
    ],
  },
  {
    id: 'trust-guardrails',
    label: 'AI Trust, Explainability & Guardrails',
    tone: 'amber',
    categoryLabel: 'Automation UX & Risk',
    summary:
      'Designing human-in-the-loop automation so engineers trust grouping instead of ignoring black boxes—combining calibrated confidence, evidence signals, and strict failure-mode guardrails.',
    skillsBreakdown: [
      'Explainability (3 Evidence Signals)',
      'Human-in-the-Loop & Confidence Calibration',
      '1-Tap Split Escape Hatch (INC-1043)',
      'alwaysPageNewService & neverGroupPayments',
      'False Positive vs. False Negative Risk',
    ],
  },
  {
    id: 'metrics-rollout',
    label: 'Metrics & Phased Rollout',
    tone: 'amber',
    categoryLabel: 'Experimentation & Measurement',
    summary:
      'Defining North Star formulas, safety guardrail metrics, signal-to-noise and alert collapse ratios, MTTA targets, and risk-gated rollouts (Shadow Mode → Opt-in Dogfood → GA).',
    skillsBreakdown: [
      'North Star & Guardrail Metrics',
      'Alert Collapse Ratio & Signal-to-Noise',
      'Mean Time to Acknowledge (MTTA)',
      'Shadow Mode → Opt-in Dogfood → GA',
      'Post-Resolution Feedback Loop (YES/PARTLY/NO)',
    ],
  },
  {
    id: 'rapid-prototyping',
    label: 'Rapid Prototyping & User Flows',
    tone: 'amber',
    categoryLabel: 'Interaction & UX Design',
    summary:
      'Shipping clickable, zero-dependency multi-screen mobile prototypes with Figma-style flow boards, live Play walkthroughs, shared incident states, and visual story framing.',
    skillsBreakdown: [
      '9-Screen Mobile Prototype (s01–s09)',
      'Figma-Style Draggable Board + Bezier Flows',
      'Interactive Play Mode & Live Timers',
      'Mobile Triage & Bottom-Sheet UX',
    ],
  },
  {
    id: 'spec-translation',
    label: 'Cross-Functional Spec Translation',
    tone: 'amber',
    categoryLabel: 'Technical-to-Product Bridge',
    summary:
      'Translating ambiguous ISRO remote-sensing requirements and B2B DevTools outage telemetry into concrete acceptance criteria, QA checkpoints, and stakeholder-aligned deliverables.',
    skillsBreakdown: [
      'On-Call Incident Response / DevTools',
      'Ambiguous Spec-to-Pipeline Translation',
      'Stakeholder Alignment & Briefs',
      'Technical Writing & Documentation',
    ],
  },

  // 6 Major Technical, ML, Data Science & DBMS Skills
  {
    id: 'programming-web',
    label: 'Python, C, C++, R & Web (HTML/CSS/JS)',
    tone: 'navy',
    categoryLabel: 'Programming & Prototyping Stack',
    summary:
      'Building scientific ML pipelines in Python, systems/statistical code in C/C++/R, and zero-dependency interactive web prototypes in HTML, CSS, and vanilla JavaScript.',
    skillsBreakdown: [
      'Python',
      'C / C++',
      'R',
      'HTML / CSS / Vanilla JS (file:// Ready)',
      'Git, Jupyter & VS Code',
    ],
    resumeBasis:
      'Core programming languages from technical resume combined with zero-dependency HTML/CSS/JS engineering for Quiet Pager’s 9-screen prototype.',
  },
  {
    id: 'ml-frameworks',
    label: 'PyTorch, TensorFlow & Scikit-learn',
    tone: 'navy',
    categoryLabel: 'ML & Deep Learning Frameworks',
    summary:
      'Implementing and benchmarking deep learning and classical machine learning models across PyTorch, TensorFlow/Keras, and Scikit-learn.',
    skillsBreakdown: [
      'PyTorch',
      'TensorFlow / Keras',
      'Scikit-learn',
      'Mixed-Precision (float16)',
      'EMA Weight Averaging',
    ],
    resumeBasis:
      'Applied PyTorch for hypergraph validation at IIT (ISM) Dhanbad and TensorFlow/Keras for spatiotemporal benchmarking on Traffic4Cast.',
  },
  {
    id: 'deep-learning-gen',
    label: 'Deep Learning & Generative AI (DDIM, U-Net)',
    tone: 'navy',
    categoryLabel: 'Neural Architectures & GenAI',
    summary:
      'Designing convolutional (U-Net), recurrent (ConvLSTM), and conditional residual diffusion models (DDIM, cosine noise schedule, v-prediction loss) for spatial uncertainty estimation.',
    skillsBreakdown: [
      'Deep Learning',
      'Generative Models (DDIM)',
      'U-Net & ConvLSTM',
      'Cosine Schedule & v-Prediction Loss',
      'Crash-Resumable Training Infra',
    ],
  },
  {
    id: 'cv-graphs-nlp',
    label: 'Computer Vision, HyperGNNs & NLP',
    tone: 'navy',
    categoryLabel: 'CV, Graph Learning & NLP',
    summary:
      'Automated lunar orbital image segmentation and object detection (OpenCV, GDAL, scikit-image, Otsu), Hypergraph Neural Networks (HGNN–HyperGT), and NLP representation learning.',
    skillsBreakdown: [
      'Image Segmentation & Object Detection',
      'OpenCV, GDAL & scikit-image',
      'Otsu Thresholding & Morphological Filtering',
      'Graph Learning (HGNN, HyperGCN, HyperGT)',
      'NLP',
    ],
  },
  {
    id: 'ds-math',
    label: 'Data Science, Feature Eng. & Math',
    tone: 'navy',
    categoryLabel: 'Data Computing & Quantitative Math',
    summary:
      'Processing high-dimensional datasets with NumPy, SciPy, Pandas, feature engineering, data visualization, and mathematical rigor (Probability, Graph Theory, Calculus, Fourier, Optimization).',
    skillsBreakdown: [
      'NumPy, SciPy & Pandas',
      'Feature Engineering & Data Visualization',
      'HDF5 Format Pipelines',
      'Probability & Statistics',
      'Graph Theory, Multivariable Calculus, Fourier & Optimization',
    ],
    resumeBasis:
      'Core quantitative curriculum from BS-MS Dual Degree in I2 Data Science (CGPA 9.81/10) at IISER Thiruvananthapuram.',
  },
  {
    id: 'dbms-sql',
    label: 'DBMS & SQL (MySQL)',
    tone: 'navy',
    categoryLabel: 'Databases & Structured Schemas',
    summary:
      'Relational schema modeling, SQL querying in MySQL, and structured dataset provenance across PDS3/PDS4 XML metadata and HDF5 indexed storage.',
    skillsBreakdown: [
      'MySQL',
      'SQL Querying',
      'Relational Schema Design',
      'PDS3/PDS4 XML Metadata Propagation',
      'HDF5 Indexed Dataset Storage',
    ],
    resumeBasis:
      'Listed under Tools & Technical Literacy (MySQL, SQL) alongside BS-MS I2 Data Science coursework and structured lunar/traffic data pipelines.',
  },
];

export const OUTCOME_HIGHLIGHTS: OutcomeHighlight[] = [
  {
    id: 'spec-to-pipeline',
    context: 'ISRO Lunar Imagery · VGNET Lab',
    outcomeTitle: 'ML-Ready Lunar Dataset & Provenance',
    workflowSummary:
      'Automated 256×256 overlapping tiling, Otsu shadow ground-truth masks, and PDS3/PDS4 XML metadata tracking into reproducible HDF5.',
    accent: 'yellow',
  },
  {
    id: 'fair-benchmarking',
    context: 'Traffic4Cast · Berlin → Istanbul',
    outcomeTitle: 'Verified Zero-Shot City Transfer',
    workflowSummary:
      'Unified road-masked MAE/RMSE/R² protocol isolating U-Net, ConvLSTM, and Diffusion gains without retraining.',
    accent: 'navy',
  },
  {
    id: 'uncertainty-refiner',
    context: 'Generative Forecasting · DDIM',
    outcomeTitle: 'Forecast Uncertainty Quantification',
    workflowSummary:
      'Frozen U-Net residual diffusion refiner (v-prediction, float16 EMA) generating multi-candidate spatial corrections.',
    accent: 'red',
  },
  {
    id: 'roadmap-synthesis',
    context: 'IIT (ISM) Dhanbad · CGPA 9.81/10',
    outcomeTitle: 'Decision-Ready Research Roadmaps',
    workflowSummary:
      'Evaluated 8 hypergraph models across complexity, scalability & attention trade-offs, delivering 3 HyperGT roadmap bets.',
    accent: 'ink',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'quiet-pager',
    index: '01',
    category: 'product',
    categoryLabel: 'Product Case Study · Concept PRD & Prototype',
    statusLabel: '6-Page PRD + 9-Screen Prototype',
    title: 'Quiet Pager — Cutting 2am On-Call Alert Fatigue with Explainable Alert Storm Collapse',
    subtitle:
      'Designing trustworthy mobile alert grouping, 1-tap Split overrides, and P1 safety guardrails for on-call engineers',
    summary:
      'Scoped a tightly focused MVP ("Alert Storm Collapse") that turns a 2:00 AM cascading outage storm (illustrative: 47 alerts across 5 services in 7 minutes) into one explainable incident card (INC-1042) with root-cause attribution, calibrated confidence, 3 evidence signals, a 1-tap Split escape hatch (INC-1043), and strict P1/new-service bypass guardrails—shipped as a 6-page PRD and zero-dependency 9-screen interactive prototype.',
    accentTheme: 'yellow',
    timeframe: 'Self-Directed Concept · 2026',
    role: 'Product Manager & Rapid Prototyper',
    outcomeLabel: 'Concept Design Value',
    outcomeStatement:
      'Turns a 47-alert cascading storm into 1 explainable incident card (INC-1042) while protecting P1 outages via strict bypass guardrails and a 1-tap Split override.',
    workflowSteps: [
      '47 Alerts · 5 Services',
      'Explainable INC-1042 Collapse',
      'Evidence & 1-Tap Split',
      'MTTA & Accuracy Loop',
    ],
    deliverables: [
      '6-Page PRD (.docx · 13 Sections)',
      '9-Screen Interactive Prototype (Board + Play)',
      '10 Captured PNG Screenshots',
    ],
    techStack: [
      'PRD Authoring (.docx)',
      'HTML / CSS / Vanilla JS',
      '9-Screen Mobile Prototype (s01–s09)',
      'Bezier Flow Board + Play Mode',
    ],
    detailedOverview: {
      narrative: [
        'Quiet Pager is a concept mobile product for on-call software engineers that tackles alert fatigue during production outages. In modern distributed systems, a single root failure—such as database connection saturation—causes downstream services to fail together, triggering dozens of alerts within minutes. An engineer woken up at 2:00 AM is hit by a wall of repeating notifications across multiple services, making it hard to tell whether there is one incident or five, and tempting teams to mute pages blindly.',
        'Instead of rebuilding a full incident-management suite, I scoped one high-impact feature: Alert Storm Collapse. Quiet Pager contrasts the raw 2:00 AM lock-screen storm (illustrative scenario: 47 alerts in 7 minutes across 5 services) with a calm mobile inbox that collapses related alerts into one incident card (INC-1042). To earn engineer trust—rather than hiding alerts in a black box—the app surfaces a likely root cause (postgres-primary connection saturation), a calibrated confidence label (Medium 68%, illustrative), and three inspectable evidence signals.',
        'From there, the engineer can acknowledge and mute repeats for 30 minutes in one tap while keeping a strict safety guardrail: unrelated alerts stay separate, and any newly failing service still pages immediately. If the grouping looks wrong, a 1-tap Split bottom sheet lets the engineer pull misgrouped alerts out into a separate incident (INC-1043), and a lightweight post-resolution prompt (YES / PARTLY / NO) feeds grouping-accuracy tracking. Settings expose grouping-window tradeoffs (30s / 90s / 5m) and P1 bypass rules transparently.',
        'I built this concept project as a 3rd-year student to show how I approach ambiguous B2B developer-tool problems end to end: scoping an MVP tightly (explicitly leaving runbooks and search history out of scope), designing around trust and failure-mode guardrails (wrong grouping hiding a real P1 outage), and shipping a clickable, zero-dependency interactive prototype alongside an engineering-ready PRD.',
      ],
      artifacts: [
        'Interactive Web Prototype (no server, double-click file:// ready): index.html, styles.css, app.js — 9 screens (s01–s09) with a Figma-style Board (draggable phones, adaptive curved Bezier flow arrows, mouse-wheel zoom, horizontal scroll HUD, collapsible PM Story brief) and a Play walkthrough mode (live timers, bottom sheets, split flow, settings toggles, and shared state across grouped, split, acked).',
        'Product Requirements Document (Quiet-Pager-PRD.docx): 6-page formatted PRD spanning 13 sections — Header, Summary, Problem, Goals/Non-Goals, Personas & JTBD, 6 User Stories with acceptance criteria, P0–P2 Requirements table, verified User Flow, Success Metrics, Risks & Tradeoffs, 3-Phase Rollout, Open Questions, and Appendix.',
        'Captured Screenshots (10 PNGs): board-view.png plus s01-lock-screen.png through s09-split.png documented in docs/screenshots.',
      ],
      coreSkillsDemonstrated: [
        'Problem framing & Jobs-to-be-Done (JTBD) for two personas: on-call IC Maya + engineering manager Dev',
        'Ruthless MVP scoping & non-goal definition (runbooks and search history explicitly deferred)',
        'Trust & explainability design for automated grouping (3 evidence signals + calibrated confidence + 1-tap Split override)',
        'Risk & guardrail engineering (alwaysPageNewService, neverGroupPayments)',
        'Metrics architecture (North Star formula, supporting metrics, safety guardrails, 3-phase rollout)',
        'Rapid prototyping (zero-dependency HTML/CSS/JS) & 13-section PRD authoring (.docx)',
      ],
      keywordGroups: [
        {
          label: 'Product Discovery & Strategy',
          keywords: [
            'Alert Fatigue',
            'Jobs-to-be-Done (JTBD)',
            'Problem Framing',
            'MVP Scoping',
            'Non-Goals',
            'Tradeoff Analysis',
            'Phased Rollout (Shadow Mode → Opt-in Dogfood → GA)',
          ],
        },
        {
          label: 'AI / Automation Trust & UX',
          keywords: [
            'Explainability',
            'Human-in-the-Loop',
            'Confidence Calibration',
            'Escape Hatch / Manual Override (Split Flow)',
            'False Positive vs. False Negative Risk',
          ],
        },
        {
          label: 'Metrics & Experimentation (Proposed)',
          keywords: [
            'North Star Metric',
            'Guardrail Metrics',
            'Signal-to-Noise Ratio',
            'Alert Collapse Ratio',
            'Mean Time to Acknowledge (MTTA)',
            'Feedback Loop (YES / PARTLY / NO)',
          ],
        },
        {
          label: 'Domain & B2B SaaS',
          keywords: [
            'On-Call Incident Response',
            'Alert Storm / Cascading Failure',
            'Root Cause Attribution',
            'P1 / Severity Routing',
            'Developer Tools (DevTools)',
            'Mobile Triage',
          ],
        },
      ],
      conceptNote:
        'Concept Design Note: Scenarios (47 alerts in 7 min, Medium 68% confidence) and metrics (North Star, MTTA, Alert Collapse Ratio) represent illustrative concept design and proposed evaluation targets—not shipped production telemetry.',
    },
    skillIds: [
      'prd-scoping',
      'prioritization',
      'trust-guardrails',
      'metrics-rollout',
      'rapid-prototyping',
      'spec-translation',
      'programming-web',
    ],
    problemStatement:
      'Software systems depend on each other. When one part fails, the parts that rely on it often fail too, and each can send its own alert—turning one real problem into dozens of notifications. My hypothesis is that this wears people down: being woken up again and again for the same issue makes it tempting to mute or ignore alerts, which is dangerous when a different, real problem arrives. (I want to confirm this with people who have been on-call before calling it a fact.)',
    approachPoints: [
      'Quiet Pager is a mobile concept app with one feature: Alert Storm Collapse. Related alerts are grouped into a single incident (INC-1042) while unrelated alerts stay separate.',
      'Shows its best guess at the cause, a confidence level, and three pieces of evidence so the engineer can judge whether to trust it.',
      'One tap acknowledges the incident and mutes repeats for 30 minutes, while any new service still pages you. If the grouping looks wrong, a Split option pulls alerts out, followed by a quick post-incident rating.',
      'Walks through the full story across nine screens—from a loud lock screen with dozens of alerts to a calm inbox with one incident.',
    ],
    tradeoffsAndDecisions: [
      'Show the reasoning, not just the answer: An app that silences alerts for you is asking for trust. My guess is people trust what they can inspect, so the app shows cause, confidence, and evidence—though I have not tested this yet.',
      'New services still page you: Muting too aggressively could hide a second, unrelated outage. The cost is an occasional extra page. I chose safety over quiet, though I do not know yet where real engineers draw that line.',
      'Keep the scope small: History and runbooks are left out on purpose so the prototype tests one loop only—collapse the alerts, then act once.',
    ],
    successMetrics: [
      {
        name: 'Main Metric (Hypothesis)',
        target: 'Pages waking someone / outage',
        rationale:
          'Pages that wake someone up per real outage—lower is better, up to a point.',
      },
      {
        name: 'Safety Checks (Guardrails)',
        target: 'Zero rise in missed P1s + Split rate',
        rationale:
          'Missed or delayed high-priority alerts must not go up, and the rate of Split taps shows how often grouping is wrong.',
      },
      {
        name: 'Experiment Idea',
        target: 'Team-randomized comparison',
        rationale:
          'Compare teams on normal paging against teams using grouping—randomized by team rather than person because on-call duty rotates between people.',
      },
    ],
    caseStudyNarrative: {
      disclaimer:
        'A concept project. Not shipped, no real users. The numbers inside the prototype are made-up sample data.',
      whyIPickedThis:
        "I'm a third-year student. I've built apps, but I've never run one in production or carried a pager. I picked this problem on purpose, to see whether I could work on something outside my own experience. The honest way to do that was to read first, design second, and treat my conclusions as guesses until I could test them.",
      howILearnedPoints: [
        "Google's free SRE book, mainly the chapters on being on-call and on monitoring.",
        'Public outage postmortems from companies that publish them.',
        'Conference talks and engineering write-ups about on-call and alert fatigue.',
        'Forum threads from engineers describing their own on-call weeks (treated as stories, not proof).',
      ],
      howILearnedCaveat:
        "What I haven't done: been paged at 3am, or seen a real on-call setup from the inside. Everything below is a hypothesis.",
      unsurePoints: [
        'Whether three evidence rows are enough for someone to trust the grouping half-asleep.',
        "Whether a 90-second grouping window is a sensible default. Right now it's a guess.",
        'Whether engineers would actually rate the grouping after an incident, or skip it.',
      ],
      nextSteps: [
        'Talk to people who have been on-call, using the research plan.',
        'Show them the Why grouped and Split screens and watch where they hesitate.',
        'Revise the defaults based on what I hear.',
      ],
      learnedSoFar:
        'A tool that acts on someone’s behalf has to show its reasoning and make mistakes easy to undo. The part I trust least is my own assumptions about on-call life, which is why the next step is talking to people who live it.',
      footerCredit: 'Concept project for learning. Visual style inspired by modern mobile UI trends.',
    },
    prdSummary: {
      docTitle: 'Quiet-Pager-PRD.docx — Alert Storm Collapse Specification',
      docMeta: '6 Pages · 13 Sections · Concept MVP PRD',
      overview:
        'A concise summary of the 13-section product requirements specification defining Alert Storm Collapse for on-call mobile triage—scoping strictly to collapse-then-act while keeping history and runbooks out of scope.',
      sections: [
        {
          index: '01–02',
          title: 'Header, Summary & Problem',
          summary:
            'Frames cascading distributed-system outages where one root failure triggers dozens of repeating notifications, creating alert fatigue and unsafe blind muting.',
        },
        {
          index: '03',
          title: 'Goals & Explicit Non-Goals',
          summary:
            'Goal: collapse related storm alerts into one calm incident and test one core loop. Non-Goals: full runbooks, historical log search, and incident timelines stay out of MVP.',
        },
        {
          index: '04–05',
          title: 'Personas (JTBD) & 6 User Stories',
          summary:
            'Defines on-call IC Maya (calm 2am triage without missing a second failure) and Engineering Manager Dev (noise reduction safely), with 6 acceptance-criteria user stories.',
        },
        {
          index: '06–07',
          title: 'P0–P2 Requirements & Verified 9-Screen Flow',
          summary:
            'Prioritizes grouping (INC-1042), 3 evidence signals, Ack + 30m mute, 1-tap Split (INC-1043), and P1/new-service safety toggles across screens s01–s09.',
        },
        {
          index: '08–09',
          title: 'Success Metrics, Guardrails & Tradeoffs',
          summary:
            'Tracks pages waking someone per outage, zero increase in missed P1 alerts, Split tap rate, and 30s/90s/5m window tradeoffs.',
        },
        {
          index: '10–13',
          title: '3-Phase Rollout, Open Questions & Appendix',
          summary:
            'Outlines Shadow Mode → Opt-in Dogfood → GA alongside team-randomized testing, interview questions to validate with real on-call engineers, and prototype references.',
        },
      ],
    },
    screenWalkthrough: [
      {
        id: 's01',
        step: 'Screen 01 · Lock Screen',
        title: 'The 2:14 AM Notification Storm',
        subtitle: 'Without Quiet Pager: 47 unread alerts in 7 minutes',
        imageUrl: publicAsset('assets/aistudio/s01-lock-screen_68e4e99f.png'),
        imageAlt: 'Screen 01 Quiet Pager lock screen showing 47 unread alerts across 5 services at 02:14',
        whatHappens:
          'At 2:14 AM, a single database slowdown sets off a chain reaction across five connected services. The engineer wakes up to 47 buzzing alerts stacked on their lock screen, making it impossible to tell if there is one real problem or five.',
        prdConnection:
          'PRD Problem Framing: Shows why alert fatigue happens and why tapping "Open Quiet Pager" immediately shifts the engineer from panic into a single calm flow.',
        jargonTag: 'Alert Fatigue · Problem Discovery',
      },
      {
        id: 's02',
        step: 'Screen 02 · Inbox',
        title: 'One Calm Incident Card Instead of 47 Pages',
        subtitle: '47 alerts → 1 incident (INC-1042), while unrelated alerts stay separate',
        imageUrl: publicAsset('assets/aistudio/s02-inbox_bda1376c.png'),
        imageAlt: 'Screen 02 Quiet Pager inbox showing INC-1042 Checkout failing card and separate batch-03 disk card',
        whatHappens:
          'Inside the app, all 47 checkout alerts are bundled into one clear card (INC-1042: Checkout failing) highlighting the five affected services and likely root cause (postgres-primary). Meanwhile, an unrelated disk warning (batch-03) stays in its own card so nothing important gets hidden.',
        prdConnection:
          'PRD MVP Feature (Alert Storm Collapse): Directly tests the main promise—group what belongs together, never swallow unrelated warnings.',
        jargonTag: 'Alert Storm Collapse · MVP Scope',
      },
      {
        id: 's03',
        step: 'Screen 03 · Incident Detail',
        title: 'Quick Blast-Radius & Timeline View',
        subtitle: 'See which errors fired most and when the spike started',
        imageUrl: publicAsset('assets/aistudio/s03-incident-detail_9927ec4c.png'),
        imageAlt: 'Screen 03 Incident detail showing 47 alerts donut ring, top error counts, and per-minute spike chart',
        whatHappens:
          'Tapping Inspect opens INC-1042. In seconds, the engineer sees 47 alerts grouped across 5 services, which specific errors dominate (19 pool exhausted, 16 HTTP 503s, 7 Redis timeouts), and a minute-by-minute bar chart showing the storm peaking around 02:08.',
        prdConnection:
          'PRD Signal-to-Noise Goal: Gives a half-asleep engineer fast clarity without digging through raw logs, leading cleanly to "Why grouped?" or "Act".',
        jargonTag: 'Signal-to-Noise · Mobile Triage',
      },
      {
        id: 's04',
        step: 'Screen 04 · Why Grouped',
        title: 'Showing the Reasoning, Not a Black Box',
        subtitle: 'Likely root cause, Medium 68% confidence & 3 simple clues',
        imageUrl: publicAsset('assets/aistudio/s04-why-grouped_cd25b773.png'),
        imageAlt: 'Screen 04 Why grouped screen showing postgres-primary root cause, 68 percent confidence, and 3 evidence signals',
        whatHappens:
          'An app asking to silence alerts has to earn trust. This screen explains why those alerts were grouped: postgres-primary fired first at 02:07:03, 41 of 47 alerts arrived within 90 seconds, and the pattern resembles past incident INC-0987.',
        prdConnection:
          'PRD Explainability Decision: Engineers can immediately confirm ("This looks right") or override ("Not right, split it") instead of trusting blind automation.',
        jargonTag: 'Explainability · Confidence Calibration',
      },
      {
        id: 's05',
        step: 'Screen 05 · Actions',
        title: 'Acknowledge & Silence Repeats in One Tap',
        subtitle: 'Focused triage sheet with a built-in safety promise',
        imageUrl: publicAsset('assets/aistudio/s05-actions_864877dc.png'),
        imageAlt: 'Screen 05 Actions bottom sheet with Ack only, Escalate, Open runbook, and Ack plus mute repeats 30 min',
        whatHappens:
          'Tapping Act slides up a clean menu: Ack only, Escalate to backup, Open runbook, or the main action—"Ack + mute repeats 30 min." Notice how the count reflects 41 alerts from 4 services after splitting payments out, and clearly states: "New services will still page you."',
        prdConnection:
          'PRD One-Loop Scope & Guardrail: Completes the core "collapse then act once" loop while guaranteeing muted incidents never block a fresh outage.',
        jargonTag: 'Core Loop · Safety Guardrail',
      },
      {
        id: 's06',
        step: 'Screen 06 · Acknowledged',
        title: 'Quiet Recovery Window With Live Guardrails',
        subtitle: '41 alerts silenced for 30:00 while watching separate services',
        imageUrl: publicAsset('assets/aistudio/s06-acknowledged_18bceaa5.png'),
        imageAlt: 'Screen 06 Acknowledged screen showing 41 alerts silenced, 30 minute mute countdown, and active guardrail notice',
        whatHappens:
          'Once muted, the engineer sees confirmation that 41 repeat alerts are held for 30 minutes with a live countdown timer. Just as important, the card lists services still being watched (payments-worker, batch-03) and reminds them any new service breaks right through.',
        prdConnection:
          'PRD Risk Mitigation: Reduces anxiety during the mute period by making the active safety boundary completely visible.',
        jargonTag: 'Human-in-the-Loop · Risk Control',
      },
      {
        id: 's07',
        step: 'Screen 07 · Resolve & Feedback',
        title: 'Measuring Noise Saved & Grouping Accuracy',
        subtitle: '47 pages avoided → 1 page received + quick YES / PARTLY / NO check',
        imageUrl: publicAsset('assets/aistudio/s07-resolve-feedback_80eb4405.png'),
        imageAlt: 'Screen 07 Resolve screen showing 47 pages vs 1 page comparison and Was the grouping right YES PARTLY NO prompt',
        whatHappens:
          'When the outage ends, resolving INC-1042 shows the real impact—47 alerts collapsed down to 1 wake-up page—and asks one lightweight question: "Was the grouping right?" (YES, PARTLY, or NO) with an optional note.',
        prdConnection:
          'PRD Success Metrics & Feedback Loop: Captures grouping quality right after resolution to validate whether engineers trust and agree with the grouping.',
        jargonTag: 'Metrics · Feedback Loop',
      },
      {
        id: 's08',
        step: 'Screen 08 · Settings',
        title: 'Transparent Tradeoffs & P1 Safety Switches',
        subtitle: 'Adjust the 30s / 90s / 5m window and protect critical services',
        imageUrl: publicAsset('assets/aistudio/s08-settings_942d6fc8.png'),
        imageAlt: 'Screen 08 Settings screen showing 30s 90s 5m grouping window selector and P1/new service guardrail toggles',
        whatHappens:
          'Teams can tune how aggressively alerts group (30s, 90s default, or 5m) with plain-language guidance explaining the tradeoff: longer windows reduce more noise, but risk merging two separate outages. Safety switches let teams never group P1 payment alerts and always page for new services.',
        prdConnection:
          'PRD Tradeoff Analysis: Exposes false-positive vs. false-negative controls directly so engineering managers can set safe defaults.',
        jargonTag: 'Tradeoff Analysis · P1 Routing',
      },
      {
        id: 's09',
        step: 'Screen 09 · Split Flow',
        title: 'Easy Undo: Pull Misgrouped Alerts Back Out',
        subtitle: 'One-tap escape hatch creates a separate incident cleanly',
        imageUrl: publicAsset('assets/aistudio/s09-split_72912fd3.png'),
        imageAlt: 'Screen 09 Split alerts out bottom sheet showing 6 checked payments-worker alerts and Split 6 out button',
        whatHappens:
          'If grouping ever looks wrong—for example, payments-worker alerts actually came from an unrelated issue—tapping "Not right, split it" opens a checklist pre-selecting those 6 alerts. One tap on "Split 6 out" separates them into their own incident card.',
        prdConnection:
          'PRD Escape Hatch & Safety Metric: Mistakes are effortless to undo, and the rate of Split taps acts as a key guardrail metric showing how often grouping misses.',
        jargonTag: 'Escape Hatch · Guardrail Metric',
      },
    ],
    sheets: [
      {
        id: 'prd',
        label: '01 · 13-Section PRD',
        subtitle: 'Quiet-Pager-PRD.docx (6 Pages)',
        highlights: [
          'Personas & JTBD: On-Call IC Maya (2am calm triage) & Engineering Manager Dev (safe noise reduction)',
          '6 User Stories with Acceptance Criteria + P0–P2 prioritized requirements table',
          'Explicit Non-Goals: Deferred runbooks & log/incident search history out of MVP scope',
        ],
        metricLabel: 'PRD Depth',
        metricValue: '13 Sections · P0–P2',
      },
      {
        id: 'prototype',
        label: '02 · 9-Screen Prototype',
        subtitle: 'index.html · styles.css · app.js (file://)',
        highlights: [
          'Figma-Style Board: Draggable phones (s01–s09), Bezier flow arrows, wheel zoom & PM Brief HUD',
          'Play Walkthrough Mode: Live timers, lock-screen storm (47 alerts), bottom sheets & settings',
          'Shared interactive state across grouped, split (INC-1043), and 30-min acknowledged incidents',
        ],
        metricLabel: 'Artifact Count',
        metricValue: '9 Screens + 10 PNGs',
      },
      {
        id: 'trust',
        label: '03 · Explainability & Guardrails',
        subtitle: 'Human-in-the-Loop & Split Override',
        highlights: [
          'INC-1042 Card: Root cause (postgres-primary saturation), Medium 68% confidence & 3 evidence signals',
          '1-Tap Split Bottom Sheet: Pulls misgrouped alerts out into INC-1043 with zero friction',
          'Hard Guardrails: alwaysPageNewService, neverGroupPayments & 30s/90s/5m window settings',
        ],
        metricLabel: 'Risk Control',
        metricValue: 'P1 Bypass + Split',
      },
      {
        id: 'rollout',
        label: '04 · Metrics & Rollout',
        subtitle: 'North Star, MTTA & 3-Phase Launch',
        highlights: [
          'Concept Metrics: North Star formula, Signal-to-Noise Ratio, Alert Collapse Ratio & MTTA',
          'Post-Resolution Loop: Lightweight YES / PARTLY / NO accuracy prompt feeding evaluation',
          '3-Phase Rollout: Shadow Mode (silent logging) → Opt-in Dogfood → Controlled GA',
        ],
        metricLabel: 'Launch Strategy',
        metricValue: 'Shadow → Dogfood → GA',
      },
    ],
    githubUrl: 'https://github.com/anandaASURE/quiet-pager-alert-fatigue-demo',
    demoUrl: 'https://anandaasure.github.io/quiet-pager-alert-fatigue-demo',
    caseStudyUrl:
      'https://github.com/anandaASURE/quiet-pager-alert-fatigue-demo/blob/main/docs/case-study.md',
    prdUrl:
      'https://docs.google.com/document/d/1Fqw87UrIQoWN0m53TLzmAoHo9HWp2_rD/edit?usp=sharing&ouid=104225362650029615459&rtpof=true&sd=true',
  },
  {
    id: 'moonknight-cv',
    index: '02',
    category: 'systems',
    categoryLabel: 'Technical Project · CV Pipeline',
    statusLabel: 'GitHub · VGNET Lab',
    title: 'MoonKnightCV: Lunar PDS Image Preprocessing Pipeline',
    subtitle: 'Python, OpenCV, scikit-image, GDAL',
    summary:
      'Built an automated computer vision pipeline to tile NASA lunar orbital imagery (256×256, 50% overlap), generate shadow ground-truth masks via Otsu thresholding and morphological filtering, and propagate PDS3/PDS4 XML metadata.',
    accentTheme: 'red',
    timeframe: 'Dec 2025 – Mar 2026',
    role: 'Developer · VGNET Lab, IISER TVM',
    outcomeLabel: 'Provided Outcome',
    outcomeStatement:
      'Turns ambiguous ISRO lunar imaging requirements into normalized, shadow-masked, XML-provenance-tracked tile datasets ready for deep learning.',
    workflowSteps: [
      'NASA PDS3/PDS4 Input',
      '256×256 Overlapping Tiles',
      'Otsu Shadow Masking',
      'XML Metadata Propagation',
    ],
    deliverables: ['Automated CV Pipeline', 'Shadow Ground-Truth Masks', 'PDS3/PDS4 XML Tracking'],
    techStack: ['Python', 'OpenCV', 'scikit-image', 'GDAL', 'PDS3/PDS4 XML'],
    resumeBullets: [
      'Built an automated CV pipeline to tile NASA lunar orbital imagery (256×256, 50% overlap) and generate shadow ground-truth masks via Otsu thresholding and morphological filtering.',
      'Engineered PDS3/PDS4 XML metadata parsing and propagation, tracking spatial offsets and shadow statistics across 1000s of generated tiles.',
      'Key Engineering Trade-Off: Chose 50% tile overlap (accepting 4× tile count) so crater rims and shadow boundaries along patch edges remain intact for downstream segmentation models.',
    ],
    skillIds: ['cv-graphs-nlp', 'ds-math', 'programming-web', 'dbms-sql', 'prd-scoping', 'spec-translation'],
    problemStatement:
      'Raw NASA/ISRO lunar Planetary Data System (PDS3/PDS4) orbital strips are massive, high-dimensional, and noisy—making direct deep learning training unreliable without consistent tiling, shadow ground-truth labels, and spatial offset provenance.',
    approachPoints: [
      'Built an automated CV pipeline to tile NASA lunar orbital imagery into 256×256 patches with 50% overlap.',
      'Generated shadow ground-truth masks via Otsu thresholding and morphological filtering.',
      'Engineered PDS3/PDS4 XML metadata parsing and propagation across thousands of generated tiles.',
    ],
    tradeoffsAndDecisions: [
      'Used 50% overlapping 256×256 tiles so craters and shadow edges along tile borders remain intact.',
      'Combined Otsu thresholding with morphological filtering to remove sensor speckle noise without manual mask labeling.',
    ],
    successMetrics: [
      {
        name: 'Spatial Provenance',
        target: 'Full PDS3/PDS4 XML tracking',
        rationale: 'Retains orbital coordinates, spatial offsets, and shadow-coverage statistics per tile.',
      },
      {
        name: 'Masking & Noise Quality',
        target: 'Otsu + morphological masks',
        rationale: 'Produces reproducible shadow ground-truth masks for downstream deep learning.',
      },
    ],
    sheets: [
      {
        id: 'tiling',
        label: '01 · Tiling & Masks',
        subtitle: '256×256 Overlap & Otsu Ground Truth',
        highlights: [
          'Tiles NASA lunar orbital imagery (256×256, 50% overlap)',
          'Generates shadow ground-truth masks via Otsu thresholding',
          'Applies morphological filtering for clean shadow boundaries',
        ],
        metricLabel: 'CV Stack',
        metricValue: 'OpenCV · scikit-image · GDAL',
      },
    ],
    githubUrl: 'https://github.com/anandaASURE/MoonKnightCV',
  },
  {
    id: 'traffic-forecasting',
    index: '03',
    category: 'systems',
    categoryLabel: 'Technical Project · Deep Learning',
    statusLabel: 'GitHub · Traffic4Cast',
    title: 'Spatio-Temporal Traffic Forecasting: U-Net, ConvLSTM & Conditional Residual Diffusion',
    subtitle: 'Python, TensorFlow/Keras, NumPy, HDF5',
    summary:
      'Designed and benchmarked U-Net, ConvLSTM, and conditional residual diffusion (DDIM, cosine noise schedule, v-prediction loss) on Traffic4Cast 2021 Berlin (495×436 grid, 5-min resolution), with resumable Colab training and zero-shot Istanbul validation.',
    accentTheme: 'ink',
    timeframe: '2026',
    role: 'ML Engineer & Researcher',
    outcomeLabel: 'Provided Outcome',
    outcomeStatement:
      'Isolates architectural gains fairly, produces multi-candidate forecast uncertainty estimates, and quantifies zero-shot cross-city transfer.',
    workflowSteps: [
      'Road-Masked Benchmark',
      'Frozen U-Net + DDIM Refiner',
      'Float16 Crash-Resumable Infra',
      'Zero-Shot Istanbul Eval',
    ],
    deliverables: ['Unified Benchmark', 'DDIM Residual Refiner', 'Resumable Float16 Infra'],
    techStack: ['Python', 'TensorFlow/Keras', 'NumPy', 'HDF5', 'DDIM Diffusion'],
    resumeBullets: [
      'Designed and benchmarked three deep learning architectures — convolutional (U-Net), recurrent (ConvLSTM), and conditional generative (diffusion) — on Traffic4Cast 2021 Berlin (495×436 grid, 5-min resolution) under a unified road-masked MAE/RMSE/R² protocol, isolating architectural differences from setup variation.',
      'Engineered a conditional residual diffusion model (DDIM, cosine noise schedule, v-prediction loss) as a frozen U-Net refiner: the denoiser learns the distribution of the baseline’s spatial residual errors conditioned on recent traffic frames, producing multiple candidate corrections as forecast uncertainty estimates.',
      'Built resumable Colab training infrastructure: mixed-precision (float16), EMA weight averaging, atomic dual-Drive checkpointing with crash recovery, and road-biased crop sampling — sustaining stable 14-epoch runs within a 4.5-hour session budget.',
      'Evaluated zero-shot cross-city transfer on Istanbul validation data, quantifying geographic generalisation without retraining.',
    ],
    skillIds: [
      'deep-learning-gen',
      'ml-frameworks',
      'ds-math',
      'programming-web',
      'metrics-rollout',
      'prioritization',
    ],
    problemStatement:
      'Evaluating convolutional, recurrent, and generative traffic models fairly is difficult when training setups vary—while single-point baselines provide no uncertainty estimates.',
    approachPoints: [
      'Benchmarked U-Net, ConvLSTM, and diffusion under a unified road-masked MAE/RMSE/R² protocol.',
      'Built a DDIM conditional residual refiner over a frozen U-Net for multi-candidate uncertainty.',
      'Engineered mixed-precision float16, EMA, and atomic dual-Drive crash recovery.',
    ],
    tradeoffsAndDecisions: [
      'Evaluated strictly on road-masked grid cells so empty off-road pixels never skew metrics.',
      'Added atomic dual-Drive checkpointing to sustain 14-epoch runs within 4.5-hour Colab budgets.',
    ],
    successMetrics: [
      {
        name: 'Fair Architecture Isolation',
        target: 'Road-masked MAE/RMSE/R²',
        rationale: 'Separates architectural differences from training setup variation.',
      },
      {
        name: 'Forecast Uncertainty',
        target: 'Multi-sample DDIM corrections',
        rationale: 'Produces candidate spatial residual corrections as uncertainty estimates.',
      },
      {
        name: 'Geographic Generalization',
        target: 'Zero-shot Istanbul validation',
        rationale: 'Quantifies cross-city generalization without retraining.',
      },
    ],
    sheets: [
      {
        id: 'diffusion',
        label: '01 · DDIM Refiner',
        subtitle: 'Frozen U-Net Residual Uncertainty',
        highlights: [
          'DDIM sampler with cosine noise schedule & v-prediction loss',
          'Learns baseline spatial residual error distribution',
          'Emits multiple candidate corrections as uncertainty estimates',
        ],
        metricLabel: 'Grid Resolution',
        metricValue: '495×436 · 5-min Steps',
      },
    ],
    githubUrl: 'https://github.com/anandaASURE/Spatio-Temporal-Traffic-Forecasting',
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'iit-dhanbad',
    role: 'Research Intern',
    organization: 'IIT (ISM) Dhanbad',
    period: 'May – Aug 2026',
    mentor: 'Prof. Anjan Chowdhury',
    projectTitle: 'A Survey of Hypergraph Neural Networks',
    impactSummary:
      'Outcome: Synthesized trade-offs across 8 hypergraph architectures (expressiveness, runtime complexity, global attention) into 3 prioritized HyperGT research directions.',
    bullets: [
      'Evaluated 8 hypergraph neural network models (HGNN, HyperGCN, HCHA, HyperSAGE, HNHN, UniGNN, AllSet, and HyperGT) across architectural expressiveness, scalability, and convolution-to-attention trade-offs.',
      'Recommended 3 prioritized future directions to extend the Hypergraph Transformer (HyperGT) model and validated key hypergraph algorithms in PyTorch, earning an outstanding overall performance evaluation.',
    ],
    outcomeTag: '8-Model Trade-Off Eval · 3 HyperGT Directions',
    skillIds: ['cv-graphs-nlp', 'ml-frameworks', 'programming-web', 'ds-math', 'prioritization', 'metrics-rollout', 'spec-translation'],
  },
  {
    id: 'vgnet-iiser',
    role: 'Student Research Intern',
    organization: 'VGNET Lab, IISER Thiruvananthapuram',
    period: 'Dec 2025 – Mar 2026',
    mentor: 'Dr. Mainak Adhikari',
    projectTitle: 'Moon Data Preprocessing (ISRO-Funded)',
    impactSummary:
      'Outcome: Translated an ambiguous ISRO specification into reproducible, noise-reduced HDF5 lunar datasets with automated shadow masking and XML provenance.',
    bullets: [
      'Developed an automated preprocessing pipeline for large-scale lunar PDS imagery under an ISRO-funded project — tiling, shadow mask generation, and metadata propagation across thousands of tiles (see MoonKnightCV).',
      'Processed and structured high-dimensional remote sensing datasets for downstream deep learning, including normalization, noise reduction, and reproducible HDF5-format pipeline design.',
    ],
    outcomeTag: 'ISRO Spec Translated · Reproducible HDF5 Design',
    skillIds: ['cv-graphs-nlp', 'ds-math', 'programming-web', 'prd-scoping', 'spec-translation'],
  },
];

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    id: 'product',
    index: '01',
    title: 'Product Execution & UX',
    description: 'Turning ambiguous user & technical problems into clear specs and prototypes.',
    items: [
      'Problem Framing & Jobs-to-be-Done (JTBD)',
      '13-Section PRD & Non-Goals Scoping',
      'AI Trust, Explainability & Escape Hatches',
      'P0–P2 Prioritization & Tradeoff Analysis',
      'Rapid Prototyping (9-Screen Flows & Stories)',
    ],
  },
  {
    id: 'analysis',
    index: '02',
    title: 'Metrics & Risk Guardrails',
    description: 'Defining North Star formulas, safety guardrails, and staged launch gates.',
    items: [
      'North Star & Safety Guardrail Metrics',
      'Signal-to-Noise, Collapse Ratio & MTTA',
      'Shadow Mode → Opt-in Dogfood → GA',
      'False Positive vs. False Negative Guardrails',
      'Comparative Benchmarking & QA Checkpoints',
    ],
  },
  {
    id: 'tools',
    index: '03',
    title: 'Product, DBMS & Dev Tooling',
    description: 'Daily stack for PRDs, web prototypes, SQL databases, and reproducible workflows.',
    items: [
      'Figma, Word (.docx PRDs), Notion & Excel',
      'HTML / CSS / Vanilla JS (Zero-Server Demos)',
      'SQL & MySQL (DBMS)',
      'Git, Jupyter & VS Code',
      'HDF5, PDS3/PDS4 XML & Mixed-Precision Infra',
    ],
  },
  {
    id: 'technical',
    index: '04',
    title: 'ML, DL, Data Science & Math',
    description: 'End-to-end modeling, feature engineering, CV, NLP, and quantitative rigor.',
    items: [
      'Python, C, C++, R',
      'PyTorch, TensorFlow, Scikit-learn',
      'Deep Learning, DDIM Diffusion, U-Net, ConvLSTM',
      'Image Segmentation, Object Detection, OpenCV, GDAL',
      'Graph Learning (HyperGNNs, HyperGT) & NLP',
      'NumPy, SciPy, Pandas, Feature Engineering & Viz',
      'Probability & Stats, Graph Theory, Calculus, Fourier, Opt.',
    ],
  },
];
