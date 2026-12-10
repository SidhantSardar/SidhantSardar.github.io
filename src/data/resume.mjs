// One source for the resume: the web page (src/pages/resume.astro), the PDF and the Word file
// (scripts/resume-files.mjs) all read from here. Edit text here, then run `npm run resume:files`.
// Text follows Sidhant's Generative AI Engineer resume v4 (Dec 2026). The PDF and Word downloads in
// public/ are his own v4 files; running `npm run resume:files` would replace them with generated ones.

export const tagline = 'Generative AI Engineer · LLMs, RAG, AI agents (MCP) and AI guardrails · Python, FastAPI and AWS';
// The headline: what I am, then what I build. The web pages show the last part one word at a time
// (components/RoleTitle.astro); the PDF and Word files print the whole sentence.
export const builds = { lead: 'who builds', words: ['RAG pipelines', 'AI agents', 'AI guardrails', 'data pipelines'] };
export const headline = ['Gen AI Engineer', `${builds.lead} ${builds.words.slice(0, -1).join(', ')} and ${builds.words.at(-1)}.`];
export const profile = 'Generative AI Engineer with ~7 years of experience in data and AI, including 3.5+ years architecting production LLM, RAG, AI agent (MCP) and AI guardrail systems for an enterprise AI governance platform serving 50+ global enterprises and Tier-1 banks. I operated a multi-provider AI Gateway (~600K requests) across OpenAI, Anthropic, Google Gemini, AWS Bedrock and Azure OpenAI, deployed self-hosted guardrail models (Mistral, Llama, BERT, GLiNER) on Baseten, and delivered end-to-end RAG and FastAPI microservices on AWS. Strong foundation in AWS data engineering (Glue, Redshift, Athena, S3, SQL) and full-stack AI prototyping. Available from 1 January 2027 (immediate joiner), open to full-time and contract roles, remote or hybrid.';
export const education = { title: 'B.E. / B.Tech, Electrical Engineering', org: 'Nagpur University', year: '2011 – 2015' };

export const skills = [
  { k: 'Generative AI & agents', v: ['Retrieval-Augmented Generation (RAG)', 'AI agents', 'Model Context Protocol (MCP)', 'LangChain', 'Langflow', 'Prompt engineering', 'Synthetic data generation', 'LLM fine-tuning (POC)', 'On-device LLMs (llama.cpp)'] },
  { k: 'LLMs, NLP & guardrails', v: ['OpenAI (GPT series)', 'Anthropic Claude', 'Google Gemini', 'Gemma', 'AWS Bedrock', 'Azure OpenAI', 'Groq', 'Mistral', 'Llama', 'BERT', 'OpenAI embeddings', 'Named Entity Recognition (NER)', 'GLiNER', 'PII and prompt injection guardrails'] },
  { k: 'AI governance & LLMOps', v: ['AI Gateway (routing, budgets, logging)', 'AWS Bedrock Guardrails', 'EU AI Act risk and compliance', 'GRC', 'IBM watsonx.governance', 'IBM watsonx Orchestrate', 'Red-teaming', 'pytest automated evals'] },
  { k: 'Backend & APIs', v: ['Python', 'SQL', 'FastAPI', 'Starlette (streaming)', 'Celery (async task queues)', 'REST APIs', 'Microservices', 'Docker', 'pytest'] },
  { k: 'Vector DBs & data engineering', v: ['Elasticsearch (vector search)', 'Pinecone', 'Chroma', 'AWS Glue (ETL)', 'Amazon Redshift', 'AWS DMS', 'Amazon Athena', 'Amazon S3 (Parquet)', 'Amazon RDS', 'MySQL', 'PostgreSQL', 'Oracle', 'Data modelling', 'Power BI'] },
  { k: 'Cloud, serving & product', v: ['AWS', 'Azure OpenAI', 'Baseten', 'Red Hat OpenShift on AWS (ROSA)', 'Figma', 'Figma Make', 'Claude Code', 'Design systems', 'Astro', 'Webflow', 'Google Analytics 4'] },
];

// Experience, newest first. **word** marks a skill: highlighted on the page and in the PDF, bold in Word.
export const jobs = [
  {
    role: 'Generative AI Engineer',
    org: 'Aligne AI (Aligne Consulting India Private Limited)',
    note: 'Responsible AI for 50+ enterprises, including HSBC, MUFG, Vodafone, BP, Moody’s and Infosys',
    start: '2023-05',
    end: '2026-12',
    where: 'Remote',
    tools: ['Python', 'FastAPI', 'LangChain', 'Langflow', 'MCP', 'RAG', 'Pinecone', 'Elasticsearch', 'AWS Bedrock', 'Baseten', 'Celery', 'AWS Glue', 'Redshift', 'Figma'],
    groups: [
      { k: 'Altrum AI enterprise governance platform (LLMs, AI Gateway, guardrails and agents)', points: [
        'Altrum AI (now AltrumX) is an **enterprise AI governance platform** with an AI gateway, guardrails, AI risk assessment and compliance reporting.',
        '**Multi-provider AI Gateway (~600K requests):** deployed and operated the enterprise AI Gateway unifying LLM traffic across **OpenAI**, **Anthropic**, **Google Gemini**, **AWS Bedrock** and **Azure OpenAI**, with dynamic model routing, token budgets, request logging and org-wide guardrails.',
        '**Real-time AI guardrails (Baseten):** deployed and maintained self-hosted **Mistral**, **Llama**, **BERT** and **NER** models on **Baseten** to detect, block, mask and log PII and data leaks, **prompt injection** attempts and harmful outputs in real time.',
        '**Enterprise RAG agent:** engineered an enterprise Q&A AI agent indexing Jira, Confluence and SharePoint knowledge bases, using a **RAG** pipeline built with **Langflow** and the **Pinecone** vector database.',
        '**IBM watsonx governance integration:** led the deployment of **IBM watsonx.governance** on **Red Hat OpenShift on AWS (ROSA)**, and integrated IBM watsonx Orchestrate and governance services for automated AI model assessments and evaluations.',
        '**Synthetic traffic and LLM engineering:** built a daily multi-LLM synthetic traffic service polling dozens of models across providers for AI Gateway testing; used **LangChain**, **Model Context Protocol (MCP)** and **prompt engineering**, and ran an **LLM fine-tuning** POC.',
      ] },
      { k: 'Global bank client engagement: Axion (AI/ML-as-a-Service data quality platform)', points: [
        '**Production RAG pipeline:** architected an end-to-end RAG system using **BERT** and **OpenAI embeddings** with **Elasticsearch** (vector database) to automate enterprise data quality and risk checks across banking applications.',
        '**Vector search and sensitive data detection:** built Category Advisor and duplicate-detection modules with **vector similarity search**, alongside PII and confidential data detection pipelines powered by **NER** and **GLiNER** models.',
        '**Python microservices and async processing:** developed scalable REST APIs in **FastAPI** and asynchronous batch-processing pipelines using **Celery**.',
      ] },
      { k: 'AWS data engineering, analytics and product prototyping (Altrum AI platform)', points: [
        '**Cloud data warehouse and cost optimisation (20–40% savings):** built ETL pipelines from MySQL, PostgreSQL and Oracle into **Amazon Redshift** via **AWS Glue**; architected the Altrum analytics pipeline (**AWS DMS** from RDS to **S3 Parquet**, queried via **Athena**), reducing monthly query costs by **20–40%** through partitioning and nightly caching.',
        '**Analytics microservice and AI product UX:** built **Python** analytics APIs for compliance reporting; led product UX and prototyping for the Altrum AI web app (**80+ component** **Figma** design system, light and dark themes, conversational risk assessment flows) and consolidated the corporate sites into **Astro** with **Claude Code** and **GA4** event tracking.',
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
        '**Enterprise BI and multi-source dashboards:** designed and built **Power BI** dashboards consolidating metrics from multiple data sources for business stakeholders.',
        '**Data modelling and SQL optimisation:** engineered tabular data models and table relationships, and tuned **SQL** queries for reporting accuracy and fast dashboard performance.',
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
  { featured: 'Featured · Product design', caseStudy: '/work/altrum-product-design/', name: 'Altrum AI web app', type: 'Enterprise AI governance platform', role: 'Product UX and prototyping · Aligne AI', body: 'Led product UX and prototyping for the Altrum AI web app: an 80+ component Figma design system, light and dark themes, and conversational risk assessment flows.' },
  { name: 'EduGuide AI', type: 'Education RAG and streaming UX, built to test Altrum AI', role: 'Aligne AI · Oct–Nov 2026', body: 'A student policy assistant indexing 29 chunks locally (all-MiniLM-L6-v2) in Chroma, served through Altrum using Gemma 4 31B with Gemini 3.5 Flash-Lite fallback, with self-harm safeguarding, advisor hand-offs, memory and a Starlette app streaming retrieval, guardrail and fallback steps live.' },
  { name: 'ClaimsAssist AI', type: 'Insurance MCP agent, built to test Altrum AI', role: 'Aligne AI · Oct–Nov 2026', body: 'An adjuster claims agent backed by a custom 8-tool MCP server and an adjuster console, with Altrum policy guardrails blocking unauthorised approve, reject and payout tool calls.' },
  { name: 'ABC Bank Lending Agent', type: 'Banking MCP agent, built to test Altrum AI', role: 'Aligne AI · Oct–Nov 2026', body: 'An underwriting agent (GPT-5.4 mini) on a 15-tool MCP server (credit, fraud and affordability checks), with Altrum guardrails allowing 9 read and check tools while blocking approvals and payouts.' },
  { name: 'EU AI Act red-teaming suite', type: 'Compliance and automated QA for the three apps', role: 'Aligne AI · Oct–Nov 2026', body: 'Deployed all 3 apps as EU AI Act High-risk systems, red-teamed all 8 guardrails, built a pytest gateway test suite with mock finance MCP servers, and found 15+ platform product defects.' },
  { name: 'Sunny 1', type: 'Offline edge AI robot assistant on Android', role: 'Personal project · Oct 2026', body: 'Turned a factory-reset Android 14 phone (Unisoc T612) into a robot brain running Python, camera capture and TTS. Benchmarked Llama 3.2 1B, Qwen 1.5B and Qwen 0.5B offline with llama.cpp and served Qwen 0.5B as a zero-cost local API. A streaming chat app adds on-device memory, two-way voice with a “Hey Sunny” wake word, web search, and Groq (Llama 3.3 70B) online routing with automatic offline fallback.' },
  { name: 'Prabuddha Pathak', type: 'Searchable digital archive of Dr. B. R. Ambedkar’s works', role: 'Web and search engineering', body: 'A searchable archive of Dr. B. R. Ambedkar’s works: 17 volumes and 141 profiles, with 65% of GA4 traffic coming from ChatGPT.', url: 'https://prabuddhapathak.com' },
  { name: 'World of Gears', type: 'Webflow CMS platform for a consultancy in 17 countries', role: 'Web engineering · Webflow', body: 'A Webflow CMS platform for a supply-chain consultancy operating across 17 countries.' },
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
export const lead = 'Generative AI Engineer with ~7 years in data and AI, including 3.5+ years building production LLM, RAG, AI agent (MCP) and guardrail systems for an enterprise AI governance platform serving 50+ enterprises and Tier-1 banks.';

/** Tools and the icon each one gets: an official logo from data/icons.ts where there is one, else a plain icon. */
export const toolset = {
  python: { name: 'Python', icon: 'terminal', note: 'FastAPI · Celery' },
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
export const toolkit = ['python', 'fastapi', 'sql', 'langchain', 'langflow', 'mcp', 'pinecone', 'elastic', 'chroma', 'aws', 'baseten', 'docker', 'figma', 'claude'];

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
        ['shield-check', 'Real-time guardrails on Mistral, Llama, BERT and NER'],
        ['sparkles', 'Daily synthetic traffic from dozens of LLMs'],
        ['bot', 'RAG agent over Jira, Confluence and SharePoint'],
        ['server', 'IBM watsonx.governance on OpenShift (ROSA)'],
        ['flask-conical', 'LangChain, MCP and a fine-tuning POC'],
      ] },
      { icon: 'building-2', sub: 'AI/ML data quality platform for a global bank', tools: ['elastic', 'fastapi', 'celery'], items: [
        ['search-check', 'End-to-end RAG with Elasticsearch vectors'],
        ['layers', 'Category advice and duplicate finding'],
        ['lock', 'PII detection with NER and GLiNER'],
        ['zap', 'Python microservices in FastAPI'],
        ['repeat-2', 'Async batch pipelines with Celery'],
      ] },
      { icon: 'database', sub: 'From May 2023', tools: ['aws', 'redshift', 'sql'], items: [
        ['database', 'MySQL, PostgreSQL and Oracle into Redshift via Glue'],
        ['trending-up', 'Analytics pipeline: 20–40% lower query cost'],
        ['code-xml', 'Python analytics service and APIs'],
      ] },
      { icon: 'pen-tool', sub: 'In parallel', tools: ['figma', 'make', 'claude', 'webflow'], items: [
        ['app-window', 'Product UX and prototypes for the Altrum AI web app'],
        ['component', '80+ component design system'],
        ['mouse-pointer-click', 'Prototypes in Figma Make and Claude Code'],
        ['globe', 'Corporate sites consolidated into one Astro site'],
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
  'EU AI Act red-teaming suite': { icon: 'list-checks', tools: ['python', 'mcp'] },
  'EduGuide AI': { icon: 'graduation-cap', tools: ['chroma', 'python'] },
  'ClaimsAssist AI': { icon: 'file-check-2', tools: ['mcp', 'python'] },
  'ABC Bank Lending Agent': { icon: 'building-2', tools: ['mcp', 'openai'] },
  'Prabuddha Pathak': { icon: 'library', tools: ['code', 'ga4'] },
  'World of Gears': { icon: 'cog', tools: ['webflow'], page: '/work/world-of-gears/' },
};

/** Icon for each group of core skills, by name. */
export const skillIcons = { 'Generative AI & agents': 'bot', 'LLMs, NLP & guardrails': 'sparkles', 'AI governance & LLMOps': 'shield-check', 'Backend & APIs': 'terminal', 'Vector DBs & data engineering': 'database', 'Cloud, serving & product': 'cloud' };

/** "What I bring", short: same five points as `brings`, in the same order. */
export const bringsShort = [
  { icon: 'server', k: 'Production Gen AI', line: 'Real enterprise traffic: ~600K requests.' },
  { icon: 'shield-check', k: 'Safety by default', line: 'Guardrails, red-teamed before release.' },
  { icon: 'database', k: 'Data foundation', line: 'Pipelines on AWS and SQL.' },
  { icon: 'pen-tool', k: 'Designer’s eye', line: 'I design the UX of what I build.' },
  { icon: 'message-square-text', k: 'Reliable remote partner', line: '3.5+ years of clear written communication.' },
];
