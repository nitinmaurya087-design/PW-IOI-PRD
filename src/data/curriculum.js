// Strictly SOT (School of Technology) and SOM (School of Management) — NO School of Healthcare per PRD!
export const CURRICULUM = {
  SOT: {
    name: 'School of Technology',
    shortName: 'SOT',
    degree: '4-Year Integrated B.Tech in CS & AI',
    description:
      'Project-first engineering degree built with industry practitioners. From core CS fundamentals on Day 1 to shipping production AI systems and completing paid internships.',
    years: [
      {
        year: 1,
        title: 'Year 1 — Foundations & Shipping',
        focus: 'Programming fluency, web engineering, and mathematical intuition.',
        semesters: [
          {
            sem: 1,
            title: 'Semester 1: Computing & Web Foundations',
            status: 'live',
            modules: [
              {
                name: 'Programming Fundamentals (C++ / Python)',
                what: 'Variables, control flow, memory models, recursion, and problem-solving patterns.',
                why: 'Builds rock-solid engineering intuition required for every technical interview and system.',
                outcomes: '100+ algorithmic problems solved, CLI utility suite shipped on GitHub.',
              },
              {
                name: 'Modern Web Engineering (HTML, CSS, JS)',
                what: 'Semantic HTML5, responsive CSS Grid/Flexbox, DOM APIs, async JavaScript, Git.',
                why: 'Parents and recruiters see real, live products shipped right in Semester 1.',
                outcomes: '3 deployed responsive web apps with accessible UI and clean version control.',
              },
              {
                name: 'Applied Discrete Mathematics',
                what: 'Logic, set theory, combinatorics, graph basics, and proof techniques.',
                why: 'Directly underpins databases, cryptography, compilers, and AI algorithms.',
                outcomes: 'Ability to model real engineering constraints mathematically.',
              },
            ],
            mentors: [
              { name: 'Mohammad Fraz', cred: 'Head of Academics · Ex-Google', linkedin: 'https://linkedin.com' },
              { name: 'Priya Nair', cred: 'Senior Staff Eng · B.Tech IIT-R', linkedin: 'https://linkedin.com' },
            ],
          },
          {
            sem: 2,
            title: 'Semester 2: DSA & Frontend Craft',
            status: 'live',
            modules: [
              {
                name: 'Data Structures & Algorithms I',
                what: 'Arrays, linked lists, stacks, queues, trees, heaps, and complexity analysis.',
                why: 'Core hiring bar at top product companies and foundation for scalable code.',
                outcomes: 'Consistent O(n log n) problem solving and timed contest readiness.',
              },
              {
                name: 'React & Interactive Interfaces',
                what: 'Component architecture, state management, hooks, REST APIs, and UI performance.',
                why: 'Transforms students from static page builders into real product engineers.',
                outcomes: 'Production-grade SPA with routing, caching, and responsive mobile polish.',
              },
            ],
            mentors: [
              { name: 'Saurabh Bansal', cred: 'Principal Frontend · Ex-Swiggy', linkedin: 'https://linkedin.com' },
            ],
          },
        ],
      },
      {
        year: 2,
        title: 'Year 2 — Backend, Data & Systems',
        focus: 'Full-stack architecture, databases, OS internals, and cloud deployments.',
        semesters: [
          {
            sem: 3,
            title: 'Semester 3: Backend & Database Systems',
            status: 'live',
            modules: [
              {
                name: 'Node.js, API Design & PostgreSQL',
                what: 'REST/GraphQL APIs, SQL indexing, transactions, normalization, auth & RBAC.',
                why: 'Every production software business runs on reliable APIs and clean relational data.',
                outcomes: 'Multi-tenant SaaS backend deployed with automated integration tests.',
              },
              {
                name: 'Operating Systems & Computer Networks',
                what: 'Processes, threads, concurrency, memory paging, TCP/IP, HTTP/2, DNS.',
                why: 'Distinguishes true systems engineers from tutorial-level coders.',
                outcomes: 'Custom HTTP proxy & multithreaded task scheduler built in lab.',
              },
            ],
            mentors: [
              { name: 'Arjun Mehta', cred: 'Distributed Systems · Ex-Amazon', linkedin: 'https://linkedin.com' },
            ],
          },
          {
            sem: 4,
            title: 'Semester 4: Machine Learning Foundations',
            status: 'live',
            modules: [
              {
                name: 'Probability, Linear Algebra & ML',
                what: 'Matrix operations, regression, trees, clustering, evaluation metrics, PyTorch.',
                why: 'Moves students from using AI APIs to understanding how models actually generalize.',
                outcomes: 'End-to-end trained tabular & vision models with reproducible eval notebooks.',
              },
            ],
            mentors: [
              { name: 'Dr. Kavita Rao', cred: 'AI Research Lead · Ph.D. IISc', linkedin: 'https://linkedin.com' },
            ],
          },
        ],
      },
      {
        year: 3,
        title: 'Year 3 — Applied AI & Industry Immersion',
        focus: 'LLMs, distributed architecture, and paid industry internships.',
        semesters: [
          {
            sem: 5,
            title: 'Semester 5: Generative AI & System Design',
            status: 'live',
            modules: [
              {
                name: 'LLMs, RAG & Agentic Workflows',
                what: 'Vector stores, retrieval pipelines, prompt evaluation, tool calling, guardrails.',
                why: 'Direct alignment with the fastest-growing engineering roles globally.',
                outcomes: 'Production AI copilot shipped with latency telemetry and automated evals.',
              },
              {
                name: 'High-Level System Design & Cloud',
                what: 'Caching, queues, sharding, Docker, Kubernetes, CI/CD, observability.',
                why: 'Prepares students to own services serving millions of requests.',
                outcomes: 'Designed, containerized, and load-tested distributed capstone service.',
              },
            ],
            mentors: [
              { name: 'Ritesh Agarwal', cred: 'Cloud Architect · Ex-Microsoft', linkedin: 'https://linkedin.com' },
            ],
          },
          {
            sem: 6,
            title: 'Semester 6: Industry Internship Track',
            status: 'review',
            modules: [],
            mentors: [
              { name: 'Gopal Sharma', cred: 'COO & Mentor · IIT-BHU Gold Medalist', linkedin: 'https://linkedin.com' },
            ],
          },
        ],
      },
      {
        year: 4,
        title: 'Year 4 — Capstone & Pre-Placement Residency',
        focus: 'Full-time engineering residency, startup incubation, and thesis defense.',
        semesters: [
          { sem: 7, title: 'Semester 7: Residency & Open-Source Track', status: 'review', modules: [], mentors: [] },
          { sem: 8, title: 'Semester 8: Capstone Defense & Launch', status: 'review', modules: [], mentors: [] },
        ],
      },
    ],
  },
  SOM: {
    name: 'School of Management',
    shortName: 'SOM',
    degree: '4-Year Modern BBA in Entrepreneurship & Tech Management',
    description:
      'Hands-on business leadership combining financial literacy, product analytics, brand growth, and real venture building alongside engineering peers.',
    years: [
      {
        year: 1,
        title: 'Year 1 — Business Core & Market Intuition',
        focus: 'Economics, communication, spreadsheets, and customer discovery.',
        semesters: [
          {
            sem: 1,
            title: 'Semester 1: Markets & Storytelling',
            status: 'live',
            modules: [
              {
                name: 'Microeconomics & Business Models',
                what: 'Supply-demand dynamics, unit economics, SaaS/D2C revenue engines, pricing.',
                why: 'Equips future leaders to dissect any company’s P&L and moat with confidence.',
                outcomes: 'Published teardown of 3 high-growth Indian consumer/tech businesses.',
              },
              {
                name: 'Data Fluency with SQL & Excel',
                what: 'Pivot tables, financial modeling, cohort tables, foundational SQL querying.',
                why: 'Modern managers make decisions with live data, never guesswork.',
                outcomes: 'Interactive KPI dashboard built from raw retail transaction datasets.',
              },
            ],
            mentors: [
              { name: 'Nandini Sen', cred: 'Dean of Strategy · IIM-A Alumna', linkedin: 'https://linkedin.com' },
            ],
          },
          {
            sem: 2,
            title: 'Semester 2: Brand & Digital Growth',
            status: 'live',
            modules: [
              {
                name: 'Growth Marketing & Consumer Psychology',
                what: 'Positioning, organic loops, paid acquisition math, CAC/LTV, content engines.',
                why: 'Critical for launching startups and scaling consumer product lines.',
                outcomes: 'Live campus go-to-market campaign with verified conversion metrics.',
              },
            ],
            mentors: [
              { name: 'Varun Malhotra', cred: 'VP Growth · Ex-Razorpay', linkedin: 'https://linkedin.com' },
            ],
          },
        ],
      },
      {
        year: 2,
        title: 'Year 2 — Product, Finance & Operations',
        focus: 'Product management, corporate finance, and agile execution.',
        semesters: [
          {
            sem: 3,
            title: 'Semester 3: Product Management Essentials',
            status: 'live',
            modules: [
              {
                name: 'PRDs, Roadmaps & User Research',
                what: 'Problem framing, JTBD interviews, wireframing in Figma, prioritization frameworks.',
                why: 'Bridges business vision directly with SOT engineering teams.',
                outcomes: 'Complete shipped PRD and clickable prototype tested with 25 real users.',
              },
            ],
            mentors: [
              { name: 'Meghna Kapoor', cred: 'Director Product · Ex-Flipkart', linkedin: 'https://linkedin.com' },
            ],
          },
          {
            sem: 4,
            title: 'Semester 4: Corporate Finance & Valuation',
            status: 'live',
            modules: [
              {
                name: 'Financial Statements & Venture Math',
                what: 'Balance sheets, cash flows, DCF models, cap tables, fundraising rounds.',
                why: 'Essential for operators, analysts, and first-time founders raising capital.',
                outcomes: 'Investor-ready 3-year financial model and pitch deck defense.',
              },
            ],
            mentors: [
              { name: 'Siddhant Jain', cred: 'Principal · Venture Capital', linkedin: 'https://linkedin.com' },
            ],
          },
        ],
      },
      {
        year: 3,
        title: 'Year 3 — Scaling & Venture Studio',
        focus: 'Cross-functional leadership, B2B sales, and real startup launches.',
        semesters: [
          { sem: 5, title: 'Semester 5: GTM, Sales & Ops Analytics', status: 'review', modules: [], mentors: [] },
          { sem: 6, title: 'Semester 6: Corporate / Startup Internship', status: 'review', modules: [], mentors: [] },
        ],
      },
      {
        year: 4,
        title: 'Year 4 — Venture Residency & Strategy',
        focus: 'Running a real venture or executive residency track.',
        semesters: [
          { sem: 7, title: 'Semester 7: Venture Incubation Lab', status: 'review', modules: [], mentors: [] },
          { sem: 8, title: 'Semester 8: Executive Thesis & Showcase', status: 'review', modules: [], mentors: [] },
        ],
      },
    ],
  },
};
