// Every skill links to the page that proves it. No proof yet → status 'in-progress'
// (shown muted, no link). Change a skill to 'shown' only when its proof page is live.

export type SkillGroup = 'Gen AI' | 'Data' | 'Design';
export interface Skill {
  id: string;
  label: string;
  group: SkillGroup;
  proof: { title: string; href: string }[];
  status: 'shown' | 'in-progress';
}

export const GROUPS: SkillGroup[] = ['Gen AI', 'Data', 'Design'];

// Ids used by case studies (src/content): astro, git-cms, migration, webflow-build, webflow-cms. Keep them.
export const skills: Skill[] = [
  // Gen AI
  { id: 'rag', label: 'RAG pipelines', group: 'Gen AI', status: 'shown', proof: [{ title: 'Try the RAG assistant', href: '/#demos' }] },
  { id: 'agents', label: 'AI agents + MCP', group: 'Gen AI', status: 'shown', proof: [{ title: 'Lending and claims agents', href: '/work/#genai' }] },
  { id: 'gateway', label: 'AI Gateway', group: 'Gen AI', status: 'shown', proof: [{ title: 'Try the gateway', href: '/#demos' }] },
  { id: 'guardrails', label: 'Guardrails + red-teaming', group: 'Gen AI', status: 'shown', proof: [{ title: 'Governing AI report', href: '/#governance' }] },
  { id: 'governance', label: 'watsonx.governance', group: 'Gen AI', status: 'shown', proof: [{ title: 'OpenShift on AWS', href: '/work/#genai' }] },
  { id: 'on-device', label: 'On-device LLMs', group: 'Gen AI', status: 'shown', proof: [{ title: 'Sunny 1', href: '/lab/sunny-1/' }] },

  // Data
  { id: 'warehouse', label: 'AWS Glue + Redshift', group: 'Data', status: 'shown', proof: [{ title: 'Data warehouse', href: '/work/#genai' }] },
  { id: 'pipelines', label: 'Athena + DMS pipelines', group: 'Data', status: 'shown', proof: [{ title: '20–40% lower query cost', href: '/work/#genai' }] },
  { id: 'apis', label: 'Python, Go + FastAPI', group: 'Data', status: 'shown', proof: [{ title: 'APIs and batch jobs', href: '/work/#genai' }] },
  { id: 'sql', label: 'SQL', group: 'Data', status: 'shown', proof: [{ title: '7 years in data and AI', href: '/resume/' }] },
  { id: 'powerbi', label: 'Power BI', group: 'Data', status: 'shown', proof: [{ title: 'Data and BI, 2019–2023', href: '/resume/' }] },
  { id: 'ga4', label: 'GA4', group: 'Data', status: 'shown', proof: [{ title: 'prabuddhapathak.com', href: 'https://prabuddhapathak.com' }] },

  // Design
  { id: 'figma', label: 'Figma UI + UX', group: 'Design', status: 'shown', proof: [{ title: '6 UX case studies', href: '/portfolio/' }] },
  { id: 'prototyping', label: 'Prototyping', group: 'Design', status: 'shown', proof: [{ title: 'Chat assessment flow', href: '/portfolio/02-chat-assessment/' }] },
  { id: 'design-system', label: 'Design systems', group: 'Design', status: 'shown', proof: [{ title: 'Design system case study', href: '/portfolio/06-design-system/' }] },
  { id: 'webflow-build', label: 'Webflow builds', group: 'Design', status: 'shown', proof: [{ title: 'AltrumAI version 1', href: '/work/altrum-website/#version-1-webflow' }] },
  { id: 'webflow-cms', label: 'CMS architecture', group: 'Design', status: 'shown', proof: [{ title: 'World of Gears CMS', href: '/work/world-of-gears/#key-decisions' }] },
  { id: 'astro', label: 'Astro', group: 'Design', status: 'shown', proof: [{ title: 'Aligne AI rebuild', href: '/work/aligne-ai/#process' }] },
  { id: 'migration', label: 'Webflow → code migration', group: 'Design', status: 'shown', proof: [{ title: 'AltrumAI version 2', href: '/work/altrum-website/#version-2-code' }] },
  { id: 'git-cms', label: 'Git-based CMS', group: 'Design', status: 'shown', proof: [{ title: 'Aligne AI decisions', href: '/work/aligne-ai/#key-decisions' }] },
];
