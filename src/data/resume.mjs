// One source for the resume: the web page (src/pages/resume.astro), the PDF and the Word file
// (scripts/resume-files.mjs) all read from here. Edit text here, then run `npm run resume:files`.
// Text follows Sidhant's Gen AI Engineer resume (Dec 2026).

export const tagline = 'Gen AI Engineer · LLMs, RAG and AI agents · AI guardrails · Data engineering on AWS';
// The headline: what I am, then what I build. The web pages show the last part one word at a time
// (components/RoleTitle.astro); the PDF and Word files print the whole sentence.
export const builds = { lead: 'who builds', words: ['RAG pipelines', 'AI agents', 'AI guardrails', 'data pipelines'] };
export const headline = ['Gen AI Engineer', `${builds.lead} ${builds.words.slice(0, -1).join(', ')} and ${builds.words.at(-1)}.`];
export const profile = 'Gen AI Engineer with 3.5+ years at Aligne AI building LLM, RAG, AI agent and guardrail systems for Altrum AI, an enterprise AI governance platform used by enterprises and Tier-1 banks, and 7 years in data and AI overall. I build RAG pipelines and MCP-based AI agents, ran a multi-provider AI Gateway (OpenAI, Anthropic, Gemini, AWS Bedrock, Azure OpenAI; ~600K requests), and deployed open models (Mistral, Llama, BERT, NER) for guardrails against PII leaks, prompt injection and harmful content. My foundation is data engineering (AWS Glue, Redshift, Athena, SQL), and I design the UX of the AI products I build. Available from 1 January 2027 for remote full-time and contract roles.';
export const education = { title: 'B.E. / B.Tech, Electrical Engineering', org: 'Nagpur University', year: '2011 – 2015' };

export const skills = [
  { k: 'Gen AI & LLMs', v: ['Retrieval-Augmented Generation (RAG)', 'AI agents', 'LangChain', 'Langflow', 'Model Context Protocol (MCP)', 'Prompt engineering', 'Synthetic data generation', 'LLM fine-tuning (POC)', 'On-device LLMs'] },
  { k: 'LLM providers', v: ['OpenAI', 'Anthropic', 'Google Gemini', 'AWS Bedrock', 'Azure OpenAI', 'Groq', 'Mistral', 'Llama (Baseten)'] },
  { k: 'NLP, ML & vector search', v: ['BERT', 'OpenAI embeddings', 'Named Entity Recognition (NER)', 'GLiNER', 'PII detection', 'Elasticsearch', 'Pinecone', 'Chroma'] },
  { k: 'AI governance & safety', v: ['AI Gateway', 'AI guardrails', 'AWS Bedrock Guardrails', 'AI risk management', 'GRC', 'IBM watsonx.governance', 'IBM watsonx Orchestrate'] },
  { k: 'Data engineering & cloud', v: ['AWS Glue (ETL)', 'Amazon Redshift', 'AWS DMS', 'Amazon Athena', 'Amazon S3 (Parquet)', 'Amazon RDS', 'MySQL', 'PostgreSQL', 'Oracle', 'Data modelling', 'Power BI', 'Baseten', 'Red Hat OpenShift (ROSA)', 'Docker'] },
  { k: 'Product & design', v: ['Figma', 'Figma Make', 'Claude Code', 'Design systems', 'UX for AI products', 'Dashboard design', 'Webflow', 'Astro', 'Google Analytics 4'] },
  { k: 'Languages & frameworks', v: ['Python', 'Go (Golang)', 'SQL', 'FastAPI', 'Starlette', 'Gin', 'Celery', 'REST APIs', 'pytest'] },
];

// Experience, newest first. **word** marks a skill: highlighted on the page and in the PDF, bold in Word.
export const jobs = [
  {
    role: 'Gen AI Engineer',
    org: 'Aligne AI (Aligne Consulting India Private Limited)',
    note: 'Responsible AI for 50+ enterprises, including HSBC, MUFG, Vodafone, BP, Moody’s and Infosys',
    start: '2023-05',
    end: '2026-12',
    where: 'Remote',
    tools: ['Python', 'Go', 'LangChain', 'Langflow', 'MCP', 'RAG', 'Pinecone', 'Elasticsearch', 'AWS Bedrock', 'Baseten', 'FastAPI', 'AWS Glue', 'Redshift', 'Figma'],
    groups: [
      { k: 'Gen AI · Altrum AI platform', points: [
        'Altrum AI (now AltrumX) is an **enterprise AI governance platform** with an AI gateway, guardrails, AI risk assessment and compliance reporting.',
        '**AI Gateway:** deployed and ran a single point of control for enterprise LLM traffic across **OpenAI**, **Anthropic**, **Google Gemini**, **AWS Bedrock** and **Azure OpenAI**, with model routing, budgets, request logging and organisation-wide guardrails, serving **~600K requests**.',
        '**AI guardrails:** deployed and maintained **Mistral**, **Llama**, **BERT** and **NER** models on **Baseten** to block, mask or log data leaks, **prompt injection** and harmful content.',
        '**Synthetic data:** built a daily service that calls dozens of LLMs across providers to generate synthetic traffic for the AI Gateway.',
        '**Enterprise AI agent:** built an agent that answers questions across Jira, Confluence and SharePoint, using a **RAG** architecture with **Langflow** and the **Pinecone** vector database.',
        '**IBM watsonx:** led the deployment of **IBM watsonx.governance** on **Red Hat OpenShift on AWS (ROSA)**, and integrated watsonx Orchestrate and governance services for AI model assessments and evaluations.',
        '**LLM engineering:** used **LangChain**, **MCP** and **prompt engineering**; ran an **LLM fine-tuning** POC.',
      ] },
      { k: 'Gen AI · global bank client (Axion)', points: [
        'Axion is an AI/ML-as-a-Service platform that automates data quality and risk checks across a global bank’s applications.',
        '**RAG:** architected an end-to-end RAG pipeline with **BERT** and **OpenAI embeddings** and **Elasticsearch** as the vector database.',
        '**Category Advisor and similar objects:** recommends categories and finds duplicates with **vector search**.',
        '**Sensitive data detection:** detects PII and confidential data with **NER** and **GLiNER** models.',
        '**APIs and jobs:** built high-performance REST APIs in **Go (Gin)** and **Python (FastAPI)**, and asynchronous batch jobs with **Celery**.',
      ] },
      { k: 'Data engineering and analytics', points: [
        '**Data warehouse:** started on data analysis and engineering: pipelines from MySQL, PostgreSQL and Oracle, transformed with **AWS Glue ETL** and loaded into an **Amazon Redshift** data warehouse.',
        '**Analytics pipeline:** built the Altrum AI analytics pipeline (**AWS DMS** from Amazon RDS to **S3 Parquet**, queried in **Athena**) and cut monthly query cost by **20–40%** with partitioning and nightly caching.',
        '**Analytics service:** built the **Python** analytics microservice and APIs for platform analytics and reporting.',
      ] },
      { k: 'Product design and UX for AI products', points: [
        '**Altrum AI web app:** designed the full product in **Figma**, from research and user flows to high-fidelity screens: guided onboarding, a conversation-style AI risk assessment, guardrail setup and dashboards.',
        '**Design system and prototypes:** built an **80+ component** Figma design system with variables and light and dark modes; built clickable prototypes in **Figma Make** and **Claude Code** and ran design QA through the build.',
        '**Websites:** designed and built the altrum.ai and aligne.ai websites in **Webflow**, then merged them into one **Astro** site built with Claude Code, with **Google Analytics 4** key events tracking enquiries.',
      ] },
    ],
  },
  {
    role: 'Power BI Developer (Data and BI)',
    org: 'Nimbja Security Solutions',
    note: 'Full-time',
    start: '2019-11',
    end: '2023-01',
    where: 'Pune',
    tools: ['Power BI', 'SQL', 'Data modelling'],
    groups: [
      { k: '', points: [
        'Designed and built **Power BI dashboards** for business stakeholders from multiple data sources.',
        '**Data modelling** and **SQL** (tabular models, relationships, query tuning), so numbers were correct and fast.',
      ] },
    ],
  },
];

/** "**word**" → [{ t: 'word', k: true }, …] so each output (web, PDF, Word) can style skills its own way. */
export const parts = (s) => s.split(/(\*\*[^*]+\*\*)/).filter(Boolean).map((x) => (x.startsWith('**') ? { t: x.slice(2, -2), k: true } : { t: x, k: false }));
const escHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** HTML with skills wrapped in <mark class="kw">. */
export const kwHtml = (s) => parts(s).map((p) => (p.k ? `<mark class="kw">${escHtml(p.t)}</mark>` : escHtml(p.t))).join('');

export const fmt = (ym) => new Date(`${ym}-01T00:00:00Z`).toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
export const span = (start, end) => {
  const [sy, sm] = start.split('-').map(Number);
  const e = end ? end.split('-').map(Number) : [new Date().getUTCFullYear(), new Date().getUTCMonth() + 1];
  const months = (e[0] - sy) * 12 + (e[1] - sm) + 1;
  const y = Math.floor(months / 12), m = months % 12;
  return [y && `${y} yr${y > 1 ? 's' : ''}`, m && `${m} mo${m > 1 ? 's' : ''}`].filter(Boolean).join(' ');
};

// Featured projects, in this order.
export const projects = [
  { featured: 'Featured · Product design', caseStudy: '/work/altrum-product-design/', name: 'Altrum AI web app', type: 'Enterprise AI governance platform', role: 'Designer · Figma', body: 'Designed the full product in Figma, from research and user flows to high-fidelity screens: guided onboarding, a conversation-style AI risk assessment, guardrail setup and dashboards, on an 80+ component design system.' },
  { name: 'Sunny 1', type: 'Offline AI robot assistant on an Android phone', role: 'Personal project · Oct 2026', body: 'Turned a budget Android phone into the brain of a home robot. Runs LLMs fully offline with llama.cpp (Qwen 0.5B chosen for speed after testing Llama 3.2 1B and Qwen 1.5B), with a streaming chat app, on-device memory, a “Hey Sunny” wake word and a Groq online mode with on-device fallback.' },
  { name: 'EduGuide AI', type: 'Education RAG assistant, built to test Altrum AI', role: 'Aligne AI · Oct–Nov 2026', body: 'Student assistant over a policy library: section chunks embedded locally in Chroma, answered through Altrum with a fallback model, a self-harm safeguarding check, advisor hand-offs and a Starlette chat app that streams each step live.' },
  { name: 'ClaimsAssist AI', type: 'Insurance claims agent, built to test Altrum AI', role: 'Aligne AI · Oct–Nov 2026', body: 'A claims agent for human adjusters with a mock MCP server (8 tools, 12 fake claims) and an adjuster console; Altrum blocked approve, reject and pay calls.' },
  { name: 'ABC Bank Lending Agent', type: 'Banking agent, built to test Altrum AI', role: 'Aligne AI · Oct–Nov 2026', body: 'A lending agent with an MCP server of 15 tools to check credit, fraud and affordability for an underwriter; Altrum allowed 9 and blocked approvals and payouts. All three apps went live as EU AI Act High-risk systems, with all 8 guardrails red-teamed.' },
  { name: 'Prabuddha Pathak', type: 'Digital archive of Dr. B. R. Ambedkar’s works', role: 'Designer & developer · custom code', body: 'A searchable archive of Dr. B. R. Ambedkar’s works: 17 volumes and 141 profiles, with 65% of GA4 visits coming from ChatGPT.', url: 'https://prabuddhapathak.com' },
  { name: 'World of Gears', type: 'Webflow CMS site for a consultancy in 17 countries', role: 'Designer · Webflow developer', body: 'A clean, editorial Webflow CMS website for a supply-chain consultancy working in 17 countries.' },
];

export const brings = [
  'Production Gen AI: LLM systems that carry real enterprise traffic, such as an AI Gateway that served ~600K requests.',
  'Safety by default: guardrails against PII leaks, prompt injection and harmful content, red-teamed before release.',
  'A data engineering foundation: pipelines on AWS (Glue, Redshift, Athena) and SQL, so the data behind the AI is right.',
  'A designer’s eye: I design the UX of the AI products I build, in Figma and in code.',
  'Reliable remote partner: 3.5+ years fully remote, with clear written communication.',
];

// Contact icons (24×24, stroke = currentColor), shared by the web page and the PDF.
export const icons = {
  email: '<rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3 7 9 6 9-6"/>',
  phone: '<path d="M5.5 3.5h3.2l1.8 4.4-2.3 1.4a11 11 0 0 0 6.5 6.5l1.4-2.3 4.4 1.8v3.2a2 2 0 0 1-2.2 2A17 17 0 0 1 3.5 5.7a2 2 0 0 1 2-2.2z"/>',
  site: '<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5a14 14 0 0 1 0 19M12 2.5a14 14 0 0 0 0 19"/>',
  linkedin: '<rect x="2.5" y="2.5" width="19" height="19" rx="4"/><path d="M7.5 10.5v6M7.5 7.3v.2M11.5 16.5v-6M11.5 13a2.5 2.5 0 0 1 5 0v3.5"/>',
  youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9.2 4.8 2.8-4.8 2.8z" fill="currentColor"/>',
};

/** Contact links in display order. Labels are shown as-is; `key` picks the icon. */
export function contactList({ EMAIL, PHONE, LINKEDIN, YOUTUBE }) {
  const clean = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  return [
    { key: 'email', label: EMAIL, href: `mailto:${EMAIL}` },
    PHONE && { key: 'phone', label: PHONE, href: `tel:${PHONE.replace(/[^+\d]/g, '')}` },
    { key: 'site', label: 'sidhantsardar.com', href: 'https://www.sidhantsardar.com' },
    LINKEDIN && { key: 'linkedin', label: `LinkedIn · ${clean(LINKEDIN).split('/').pop()}`, href: LINKEDIN },
    YOUTUBE && { key: 'youtube', label: clean(YOUTUBE).replace(/^youtube\.com\//, 'YouTube · '), href: YOUTUBE },
  ].filter(Boolean);
}

// ---------- The web page only (src/pages/resume.astro) ----------
// On screen the resume is shown as pictures: short lines, icons and tool logos. Every short line below
// is taken from the full text above, and the page still shows that full text under "Details".
// The PDF and Word files do not read anything below this line.

/** One sentence under the page title (from the profile above). */
export const lead = 'Gen AI Engineer with 7 years in data and AI: Power BI and SQL from 2019, then data engineering and Gen AI at Aligne AI from 2023, building LLM, RAG, agent and guardrail systems for enterprises and Tier-1 banks.';

/** Tools and the icon each one gets: an official logo from data/icons.ts where there is one, else a plain icon. */
export const toolset = {
  python: { name: 'Python', icon: 'terminal', note: 'FastAPI · Celery' },
  go: { name: 'Go', icon: 'terminal', note: 'Gin' },
  fastapi: { name: 'FastAPI', icon: 'zap' },
  celery: { name: 'Celery', icon: 'repeat-2' },
  sql: { name: 'SQL', icon: 'database' },
  langchain: { name: 'LangChain', icon: 'link' },
  langflow: { name: 'Langflow', icon: 'workflow' },
  mcp: { name: 'MCP', icon: 'blocks', note: 'Model Context Protocol' },
  pinecone: { name: 'Pinecone', icon: 'database' },
  elastic: { name: 'Elasticsearch', icon: 'search-check', note: 'Vector search' },
  chroma: { name: 'Chroma', icon: 'database' },
  openai: { name: 'OpenAI', icon: 'sparkles' },
  anthropic: { name: 'Anthropic', icon: 'sparkles' },
  bedrock: { name: 'AWS Bedrock', icon: 'cloud' },
  baseten: { name: 'Baseten', icon: 'server' },
  aws: { name: 'AWS', icon: 'cloud', note: 'Glue · Redshift · Athena' },
  redshift: { name: 'Redshift', icon: 'database' },
  docker: { name: 'Docker', icon: 'box' },
  llamacpp: { name: 'llama.cpp', icon: 'cpu' },
  figma: { name: 'Figma', icon: 'figma' },
  make: { name: 'Figma Make', icon: 'make' },
  claude: { name: 'Claude Code', icon: 'claude' },
  webflow: { name: 'Webflow', icon: 'webflow' },
  astro: { name: 'Astro', icon: 'astro' },
  ga4: { name: 'Google Analytics 4', short: 'GA4', icon: 'ga4' },
  powerbi: { name: 'Power BI', icon: 'powerbi' },
  code: { name: 'Custom code', icon: 'code-xml' },
};
/** The "Toolkit" grid, in this order. */
export const toolkit = ['python', 'go', 'sql', 'langchain', 'langflow', 'mcp', 'pinecone', 'elastic', 'chroma', 'aws', 'baseten', 'docker', 'figma', 'claude'];

/** "How I work": data, then build, then guard, and the tools for each. */
export const loop = [
  { k: 'Data', icon: 'database', line: 'Pipelines on AWS: Glue, Redshift, Athena and SQL', tools: ['aws', 'sql'] },
  { k: 'Build', icon: 'bot', line: 'RAG pipelines, AI agents and APIs', tools: ['python', 'langchain', 'mcp', 'pinecone'] },
  { k: 'Guard', icon: 'shield-check', line: 'AI Gateway, guardrails and red-teaming', tools: ['openai', 'anthropic', 'bedrock'] },
];
export const loopBack = 'I design the UX of what I build, then improve the next release';

/** Four numbers, each one stated in the text above. */
export const glance = [
  { n: '7', unit: 'yrs', label: 'In data and AI', icon: 'calendar-days' },
  { n: '~600K', label: 'Requests through the AI Gateway', icon: 'route' },
  { n: '50+', label: 'Enterprises served by Aligne AI', icon: 'building-2' },
  { n: '8', label: 'Guardrails red-teamed before release', icon: 'shield-check' },
];

/** The picture version of each job, in the same order as `jobs`, with one area per group of that job. */
export const jobCards = [
  {
    icon: 'bot',
    areas: [
      { icon: 'route', sub: 'Enterprise AI governance platform', tools: ['openai', 'anthropic', 'bedrock', 'baseten'], items: [
        ['route', 'AI Gateway across 5 LLM providers, ~600K requests'],
        ['shield-check', 'Guardrails on Mistral, Llama, BERT and NER'],
        ['sparkles', 'Daily synthetic traffic from dozens of LLMs'],
        ['bot', 'RAG agent over Jira, Confluence and SharePoint'],
        ['server', 'IBM watsonx.governance on OpenShift (ROSA)'],
        ['flask-conical', 'LangChain, MCP and a fine-tuning POC'],
      ] },
      { icon: 'building-2', sub: 'AI/ML data quality platform for a global bank', tools: ['elastic', 'go', 'fastapi', 'celery'], items: [
        ['search-check', 'End-to-end RAG with Elasticsearch vectors'],
        ['layers', 'Category advice and duplicate finding'],
        ['lock', 'PII detection with NER and GLiNER'],
        ['zap', 'REST APIs in Go (Gin) and FastAPI'],
        ['repeat-2', 'Async batch jobs with Celery'],
      ] },
      { icon: 'database', sub: 'From May 2023', tools: ['aws', 'redshift', 'sql'], items: [
        ['database', 'MySQL, PostgreSQL and Oracle into Redshift via Glue'],
        ['trending-up', 'Analytics pipeline: 20–40% lower query cost'],
        ['code-xml', 'Python analytics service and APIs'],
      ] },
      { icon: 'pen-tool', sub: 'In parallel', tools: ['figma', 'make', 'claude', 'webflow'], items: [
        ['app-window', 'Altrum AI web app, designed end to end'],
        ['component', '80+ component design system'],
        ['mouse-pointer-click', 'Prototypes in Figma Make and Claude Code'],
        ['globe', 'altrum.ai and aligne.ai, then one Astro site'],
        ['ga4', 'GA4 key events tracking enquiries'],
      ] },
    ],
  },
  {
    icon: 'chart-column',
    areas: [
      { icon: 'chart-column', title: 'Dashboards and data', tools: ['powerbi', 'sql'], items: [
        ['powerbi', 'Power BI dashboards for business stakeholders'],
        ['database', 'Data modelling and SQL, correct and fast'],
      ] },
    ],
  },
];

/** Icon and tools for each featured project, by name. `chips` replace the long sentence on the page;
    `page` is the project's own page on this site. */
export const projectArt = {
  'Altrum AI web app': { icon: 'app-window', tools: ['figma', 'make'], chips: ['Guided onboarding', 'AI risk assessment', 'Guardrail setup', 'Dashboards', 'Design system'] },
  'Sunny 1': { icon: 'smartphone', tools: ['llamacpp', 'python'] },
  'EduGuide AI': { icon: 'graduation-cap', tools: ['chroma', 'python'] },
  'ClaimsAssist AI': { icon: 'file-check-2', tools: ['mcp', 'python'] },
  'ABC Bank Lending Agent': { icon: 'building-2', tools: ['mcp', 'openai'] },
  'Prabuddha Pathak': { icon: 'library', tools: ['code', 'ga4'] },
  'World of Gears': { icon: 'cog', tools: ['webflow'], page: '/work/world-of-gears/' },
};

/** Icon for each group of core skills, by name. "Languages & frameworks" is shown as the Toolkit instead. */
export const skillIcons = { 'Gen AI & LLMs': 'bot', 'LLM providers': 'sparkles', 'NLP, ML & vector search': 'search-check', 'AI governance & safety': 'shield-check', 'Data engineering & cloud': 'database', 'Product & design': 'pen-tool', 'Languages & frameworks': 'terminal' };

/** "What I bring", short: same five points as `brings`, in the same order. */
export const bringsShort = [
  { icon: 'server', k: 'Production Gen AI', line: 'Real enterprise traffic: ~600K requests.' },
  { icon: 'shield-check', k: 'Safety by default', line: 'Guardrails, red-teamed before release.' },
  { icon: 'database', k: 'Data foundation', line: 'Pipelines on AWS and SQL.' },
  { icon: 'pen-tool', k: 'Designer’s eye', line: 'I design the UX of what I build.' },
  { icon: 'message-square-text', k: 'Reliable remote partner', line: '3.5+ years of clear written communication.' },
];
