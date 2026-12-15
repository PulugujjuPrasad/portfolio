// Career entries feed both the journey and the work carousel.
const metric = (v, l) => ({ v, l });
const roles = [
  {
    id: "legal", name: "Morae", date: "August 2026 – October 2026",
    title: "Senior Associate – AI Product", focus: "AI for legal teams", tag: "LegalTech",
    intro: "I worked with legal experts, business teams and engineers to define how AI should analyse contracts and other enterprise documents.",
    steps: [
      ["Contract Intelligence", "I specified how AI should identify clauses and extract contract data so reviewers can trace each finding to its source.", "I turned legal requirements into product specifications and user stories, checked feasibility with engineers and built human review and auditability into the workflow."],
      ["Document AI Intelligence", "I defined classification and search requirements and checked whether answers were accurate and supported by the documents.", "I evaluated retrieval and LLM outputs for relevance and reliability, prioritised automation opportunities and coordinated testing before release."]
    ],
    chips: [metric("2", "AI product initiatives")],
    skills: ["Product discovery", "RAG", "LLM evaluation", "Human review"]
  },
  {
    id: "search", name: "IC Technologies", org: "IC Technologies · Stealth AI Startup",
    date: "16 December 2024 – 22 May 2026", title: "Associate Product Manager – AI / GenAI",
    focus: "Enterprise document AI", tag: "Enterprise SaaS",
    intro: "At a stealth AI startup, I helped build a GenAI document intelligence platform for pharma and industrial automation.",
    steps: [
      ["Product discovery", "I turned workflows for SOPs, batch records and Certificates of Analysis into product requirements and user stories.", "I gathered requirements from pharma and SME clients, wrote acceptance criteria and helped prioritise the roadmap and backlog."],
      ["Search and access", "I worked with engineers on conversational search, role-based access and audit trails across customer accounts.", "We connected document ingestion and processing with semantic search and RAG. I evaluated retrieval relevance, answer accuracy and response time."],
      ["Feature delivery", "I coordinated sprints, testing and releases, then reviewed user feedback to identify improvements."]
    ],
    chips: [metric("~40%", "better RAG retrieval accuracy"), metric("~30%", "faster feature development")],
    skills: ["Product strategy", "PRDs", "RAG", "Multi-tenant SaaS"]
  },
  {
    id: "research", name: "CHSS", org: "Center for Human Security Studies (CHSS)",
    date: "2023–2024", title: "Research & Data Analytics", focus: "AI and maritime security", tag: "Research",
    intro: "I analysed emerging technologies and synthesised research findings for reports on maritime and human security.",
    steps: [
      ["Seaport Security Management & Emerging Technologies", "I researched port infrastructure, operational challenges and the risks of adopting new technologies.", "My research covered maritime security, cyber threats and critical infrastructure protection, including studies of AI, machine learning, IoT, blockchain, big data and 5G."],
      ["AI for Human Security (AIHS)", "I examined how AI adoption and cybersecurity risks affect human and national security.", "I brought findings from multiple sources together in research documentation and analytical reports."]
    ],
    chips: [metric("2", "research projects")],
    skills: ["Maritime security", "AI research", "Data analysis"]
  },
  {
    id: "solar", name: "Mahindra Teqo", date: "2022–2023", title: "Technical Support Engineer",
    focus: "Solar plant monitoring", tag: "Renewable energy",
    intro: "I helped operations teams monitor solar plant performance and investigate issues in the data they relied on.",
    steps: [
      ["SolarPulse", "I validated plant performance data, investigated monitoring issues and supported operational reporting.", "I worked with solar asset monitoring information to help teams track plant performance and troubleshoot discrepancies."],
      ["Operational Analytics", "I checked remote monitoring data and coordinated issue investigations with technical teams.", "I also supported the monitoring reports used by technical operations teams to track solar assets remotely."]
    ],
    chips: [metric("2", "solar monitoring projects")],
    skills: ["Solar analytics", "Operational Analytics", "Data validation"]
  },
  {
    id: "hr", name: "ZeroCodeHR", date: "2022", title: "Technical Implementation Analyst",
    focus: "Enterprise HR software", tag: "HRTech",
    intro: "I helped clients configure and test low-code HR applications and supported an enterprise insurance engagement.",
    steps: [
      ["Implementation", "I translated client requirements into application settings, tested configurations and validated reporting data.", "I worked with implementation and customer-facing teams on quality assurance, reporting requirements and technical documentation."],
      ["Team collaboration", "Collaborated with implementation, engineering and customer-facing teams."]
    ],
    chips: [metric("SaaS", "implementation and support")],
    skills: ["Low-code tools", "QA", "Incident management"]
  },
  {
    id: "sales", name: "BYJU’S", org: "BYJU’S – Think & Learn", date: "November 2020 – September 2021",
    title: "Business Development Associate", focus: "Customer acquisition", tag: "EdTech",
    intro: "I helped prospective customers choose digital learning programmes that matched their needs.",
    steps: [
      ["Product demonstrations", "I qualified leads, asked about learning goals and demonstrated relevant product features.", "I shared customer feedback to help the team explain the product more clearly."],
      ["Sales pipeline", "I tracked follow-ups in the CRM and analysed how prospects moved through the sales process.", "I managed over 1,000 leads a month and improved reporting accuracy by approximately 35%."]
    ],
    chips: [metric("1,000+", "leads per month"), metric("~35%", "better reporting accuracy")],
    skills: ["Customer acquisition", "Product demos", "CRM"]
  }
];

window.JOURNEY = roles.slice().reverse().map(r => ({
  ...r, date: [...new Set(r.date.match(/\d{4}|Present/g))].join(" – "),
  bullets: r.steps.slice(0, 2).map(([k, v]) => ({ k: k === "Team collaboration" ? "" : k + ".", v })),
  chips: ["sales", "search"].includes(r.id) ? r.chips : null,
  meta: r.date + " · " + (r.org || r.name), highlight: r.skills[0]
}));

window.PROJECTS = roles.map((r, i) => ({
  id: r.id, name: r.focus, dates: r.date, subtitle: r.org || r.name, tag: r.tag,
  inProgress: r.date.endsWith("Present"), tint: ["rose", "yellow", "mint"][i % 3], summary: r.intro, metrics: r.chips,
  story: {
    fullName: r.org || r.name, lead: r.intro, role: r.role || r.title,
    kpis: r.chips, topSkills: r.skills,
    timeline: r.steps.map(([title, summary, detail], j) => ({ title, text: [summary, detail].filter(Boolean).join(" "), kind: r.date.endsWith("Present") ? "now" : "done", label: "Step " + (j + 1) }))
  }
}));

window.RIGHT_NOW = {
  projectId: "legal", tag: "Morae", since: roles[0].date,
  titleHTML: "I helped legal teams extract contract data and search enterprise documents.",
  skills: roles[0].skills, highlight: "LLM evaluation", kpis: roles[0].chips
};

const stage = (short, name, text, status = "done") => ({ short, name, text, status });
window.BUILDS = {
  learning: {
    name: "Beyond the roadmap", tint: "yellow", tag: "Life outside work", dates: "Bangalore", inProgress: true,
    cardLine: "I’m pursuing an MBA, exploring AI through product case studies and making time for sport.",
    lead: "A good tech podcast or conference talk often leaves me with a question. Who would use this idea, and what would make it worth building?",
    skills: ["AI research", "Business cases", "Event organising"],
    cardNumbers: [metric("2025", "MBA started"), metric("3", "certifications")],
    stages: [
      stage("Engineering", "Engineering", "I studied Electronics and Instrumentation Engineering at Velagapudi Ramakrishna Siddhartha Engineering College (JNTUK)."),
      stage("Training", "Certifications", "I completed PMI’s Integrating Generative AI into Business Strategy and NASSCOM’s Full Stack Data Science & AI Program. I’m also an ArangoDB Certified Professional."),
      stage("MBA", "MBA & interests", "I’m studying Logistics and Supply Chain Management at KL University (KLEF) Online. I attend tech conferences, organise events and activities, and work through product and business case studies. Away from the screen, I love playing cricket, badminton and golf.", "now")
    ]
  },
  voice: {
    name: "Sales Intelligent Agent", tint: "yellow", tag: "Voice AI", dates: "S.I.A.",
    cardLine: "An AI voice agent that qualifies merchants and schedules appointments.",
    lead: "I led the product strategy and MVP for S.I.A., connecting the first sales call to the next action in the CRM.",
    url: "https://github-public-hosting.netlify.app/",
    skills: ["Product strategy", "Conversation design", "CRM", "Voice AI"],
    cardNumbers: [metric("0 → 1", "MVP delivery"), metric("Live", "project portfolio")],
    stages: [
      stage("Scope", "Scope", "I wrote the product requirements and mapped the merchant’s journey from the first outbound call to an appointment."),
      stage("Calls", "Conversation", "I designed conversation flows for qualification and objections, connecting speech processing and language models with the CRM and scheduler."),
      stage("Review", "Call analytics", "I designed dashboards for reviewing call activity, conversion, common objections and the agent’s confidence.")
    ]
  },
  rag: {
    name: "Document Intelligence", tint: "mint", tag: "Enterprise RAG", dates: "IC Technologies",
    cardLine: "Search a collection by meaning and ask questions across multiple documents.",
    lead: "I defined the user experience and architecture for a platform that retrieves relevant passages before generating an answer.",
    skills: ["LangChain", "Hugging Face", "OpenAI APIs", "AWS Fargate"],
    cardNumbers: roles[1].chips,
    stages: [
      stage("Index", "Indexing", "I used LangChain to split documents into passages and Hugging Face embeddings to represent their meaning in a vector database."),
      stage("Search", "Retrieval", "Semantic search selects relevant passages across the collection. The language model uses those passages to answer the user’s question."),
      stage("Evaluate", "Evaluation", "I tracked retrieval precision, answer relevance, latency and adoption. Retrieval accuracy improved by about 40%."),
      stage("Deploy", "Delivery", "I deployed the service on AWS Fargate with Docker and automated delivery. I also led sprint planning and backlog reviews.")
    ]
  }
};

function study(id, letter, tint, tag, name, summary, steps, metrics) {
  const build = window.BUILDS[id];
  return {
    id, letter, tint, tag, name, summary,
    page: {
      meta: build.name, lead: summary, stageLine: "How I’d evaluate it",
      stages: steps.map(s => s[0]),
      steps: steps.map(([label, title, text]) => ({ label, title, text })),
      role: build.lead, skills: build.skills, metrics
    }
  };
}

window.CASE_STUDIES = [
  study("voice", "S", "yellow", "Voice AI", "What makes a sales call successful?",
    "A merchant books a meeting but never shows up. Should the voice agent count that as a win?",
    [
      ["Goal", "Follow the appointment", "I’d connect call outcomes to the sales calendar and check how often qualified merchants attend. A booking alone tells us little about whether the call was useful."],
      ["Review", "Listen to the uncertain calls", "I’d sample calls where the agent was confident but the merchant declined or missed the meeting. Did the agent confuse polite interest with permission to book?"],
      ["Decision", "Test a clearer confirmation", "I’d compare the current flow with one that repeats the time and asks for explicit agreement. I’d keep it if attendance improved without increasing unwanted follow-ups."]
    ],
    [metric("Attendance", "Qualified meetings attended per connected call"), metric("Consent", "Bookings without a clear confirmation in a reviewed sample")]),
  study("rag", "Q", "mint", "Enterprise search", "Why did the answer go wrong?",
    "Imagine an employee asks about a policy and gets a fluent answer based on last year’s document. Where should the team intervene?",
    [
      ["Evidence", "Inspect the retrieved passages", "I’d check whether the current policy was indexed, then look at the passages returned for the question. A missing document and a poor ranking need different fixes."],
      ["Answer", "Separate ranking from reasoning", "If both versions were retrieved, I’d check which passage supported the answer. I’d test a date filter for current-policy questions and preserve access to older versions for historical queries."],
      ["Release", "Retest both kinds of question", "I’d compare results on current and historical questions, including examples where the date is unclear. In those cases, asking the user for a date may be the most useful response."]
    ],
    [metric("Retrieval", "Share of top results relevant to the requested date"), metric("Quality", "Answers supported by the correct policy version"), metric("Latency", "Time to answer at the 95th percentile")])
];
