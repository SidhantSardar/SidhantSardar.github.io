// Gen AI engineering work, shown first on the home page and on /work/.
// Every line comes from Sidhant's Gen AI Engineer resume (Dec 2026). Do not add numbers that are not there.

export type GenAIGroup = 'agents' | 'governance' | 'data' | 'personal';

export const genaiGroups: { id: GenAIGroup; label: string }[] = [
  { id: 'agents', label: 'Gen AI and agents' },
  { id: 'governance', label: 'AI governance' },
  { id: 'data', label: 'Data engineering' },
  { id: 'personal', label: 'Personal' },
];

export interface GenAIProject {
  title: string;
  where: string;
  group: GenAIGroup;
  icon: string;
  line: string;
  stat?: string;
  tags: string[];
  href?: string;
  featured?: boolean;
}

export const genai: GenAIProject[] = [
  { featured: true, title: 'AI Gateway', where: 'Altrum AI · Aligne AI', group: 'governance', icon: 'route', stat: '~600K requests',
    line: 'One point of control for enterprise LLM traffic across OpenAI, Anthropic, Google Gemini, AWS Bedrock and Azure OpenAI, with model routing, budgets, request logging and organisation-wide guardrails.',
    tags: ['OpenAI', 'Anthropic', 'Gemini', 'AWS Bedrock', 'Azure OpenAI'] },
  { featured: true, title: 'AI guardrail models', where: 'Altrum AI · Aligne AI', group: 'governance', icon: 'shield-check',
    line: 'Mistral, Llama, BERT and NER models deployed on Baseten to block, mask or log data leaks, prompt injection and harmful content.',
    tags: ['Baseten', 'Mistral', 'Llama', 'BERT', 'NER'] },
  { featured: true, title: 'Category Advisor: RAG for a global bank', where: 'Axion · global bank client', group: 'agents', icon: 'search-check',
    line: 'An end-to-end RAG pipeline with BERT and OpenAI embeddings and Elasticsearch as the vector database, recommending categories and finding similar and duplicate objects for a data quality platform.',
    tags: ['RAG', 'Elasticsearch', 'BERT', 'OpenAI embeddings'] },
  { title: 'Enterprise knowledge agent', where: 'Aligne AI', group: 'agents', icon: 'bot',
    line: 'An AI agent that answers questions across Jira, Confluence and SharePoint, using RAG with Langflow and the Pinecone vector database.',
    tags: ['Langflow', 'Pinecone', 'RAG'] },
  { title: 'ABC Bank Lending Agent', where: 'Built to test Altrum AI · banking', group: 'agents', icon: 'building-2', stat: '9 of 15 tools allowed',
    line: 'A lending agent (GPT-5.4 mini) with an MCP server of 15 tools to check credit, fraud and affordability for an underwriter. Altrum allowed 9 and blocked approvals and payouts.',
    tags: ['MCP', 'AI agents', 'GPT-5.4 mini'] },
  { title: 'ClaimsAssist AI', where: 'Built to test Altrum AI · insurance', group: 'agents', icon: 'file-check-2',
    line: 'A claims agent for human adjusters, a mock MCP server with 8 tools and 12 fake claims, and an adjuster console. Altrum blocked approve, reject and pay calls.',
    tags: ['MCP', 'AI agents', 'Python'] },
  { title: 'EduGuide AI', where: 'Built to test Altrum AI · education', group: 'agents', icon: 'graduation-cap',
    line: 'A student assistant over a policy library: 29 section chunks embedded locally (all-MiniLM-L6-v2) in Chroma, answered by Gemma 4 31B through Altrum with Gemini 3.5 Flash-Lite fallback, a self-harm safeguarding check, advisor hand-offs and a Starlette app that streams each step live.',
    tags: ['RAG', 'Chroma', 'Starlette'] },
  { title: 'Red-teaming and gateway QA', where: 'Altrum AI · Aligne AI', group: 'governance', icon: 'list-checks', stat: '8 guardrails red-teamed',
    line: 'Took the three test apps live as EU AI Act High-risk systems, red-teamed all 8 guardrails, built a pytest gateway test suite and mock banking and finance MCP servers, and reported 15+ product defects.',
    tags: ['EU AI Act', 'pytest', 'MCP'] },
  { title: 'IBM watsonx.governance on OpenShift', where: 'Aligne AI', group: 'governance', icon: 'server',
    line: 'Led the deployment of IBM watsonx.governance on Red Hat OpenShift on AWS (ROSA), and integrated watsonx Orchestrate and governance services for AI model assessments and evaluations.',
    tags: ['watsonx', 'ROSA', 'AWS'] },
  { title: 'Synthetic data service', where: 'Altrum AI · Aligne AI', group: 'agents', icon: 'sparkles',
    line: 'A daily service that calls dozens of LLMs across providers to generate synthetic traffic for the AI Gateway.',
    tags: ['Python', 'Multi-provider LLMs'] },
  { title: 'Sensitive data detection', where: 'Axion · global bank client', group: 'agents', icon: 'lock',
    line: 'Detects PII and confidential data with NER and GLiNER models.',
    tags: ['NER', 'GLiNER'] },
  { title: 'APIs and batch jobs', where: 'Axion · global bank client', group: 'data', icon: 'zap',
    line: 'Scalable Python microservices: REST APIs in FastAPI and asynchronous batch-processing pipelines with Celery.',
    tags: ['Python', 'FastAPI', 'Celery'] },
  { title: 'Analytics pipeline', where: 'Altrum AI · Aligne AI', group: 'data', icon: 'trending-up', stat: '20–40% lower query cost',
    line: 'AWS DMS from Amazon RDS to S3 Parquet, queried in Athena, with partitioning and nightly caching, plus a Python analytics microservice and APIs.',
    tags: ['AWS DMS', 'S3', 'Athena', 'Python'] },
  { title: 'Data warehouse', where: 'Aligne AI', group: 'data', icon: 'database',
    line: 'Pipelines from MySQL, PostgreSQL and Oracle, transformed with AWS Glue ETL and loaded into an Amazon Redshift data warehouse.',
    tags: ['AWS Glue', 'Redshift', 'SQL'] },
  { title: 'Sunny 1', where: 'Personal project · Oct 2026', group: 'personal', icon: 'smartphone', href: '/lab/sunny-1/',
    line: 'An offline edge AI robot assistant: Qwen 0.5B on an Android 14 phone with llama.cpp, a streaming chat app, two-way voice with a “Hey Sunny” wake word, and Groq online routing with offline fallback.',
    tags: ['llama.cpp', 'Qwen 0.5B', 'Python'] },
];
