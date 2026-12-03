// The sample case study "Product and Website" (pages/work/product-and-website.astro).
// A made-up AI B2B SaaS web application and the website that sells it. Nothing here describes a real
// company's product: the steps, decisions and numbers are written to show a way of working.
//
// The story runs in order:
//   research  →  decisions before the build (1 to 10)  →  launch
//   →  product analytics  →  decisions 11 to 15  →  website analytics  →  decision 16  →  back into the product
// Every step carries the business words it moves (`stages`), so the words appear in the order a product meets them.
// Every number is a sample, shown with a "Sample" tag. The only real numbers are this site's own
// Google Analytics figures, shown with a "Real" tag.
// To swap a drawing for a real screen later: give the option an `image` (a path in /public) and it is shown instead.

export type Lane = 'product' | 'website';
export type When = 'before' | 'after';
export type WordId = 'cac' | 'conversion' | 'ttv' | 'activation' | 'mrr' | 'retention' | 'churn' | 'ltv' | 'expansion' | 'nrr' | 'serve';
export type StageId = 'research' | 'signup' | 'task' | 'use' | 'grow' | 'system' | 'website' | 'test' | 'pa' | 'wa';

export interface Option {
  name: string;
  /** Why it was chosen, or why not. One line. */
  why: string;
  chosen?: boolean;
  /** SVG shapes for a 200 x 124 drawing (see the helpers below). */
  wire: string;
  /** A real screen or sketch to show instead of the drawing. */
  image?: string;
}

export interface Decision {
  n: number;
  lane: Lane;
  when: When;
  /** The step of the story this decision belongs to. */
  stage: StageId;
  title: string;
  /** Short name on the map (keep it under 20 letters). */
  short: string;
  data: string;
  design: string;
  /** The number to watch. */
  metric: string;
  /** A sample movement of that number, e.g. "40% → 65%". */
  sample: string;
  /** Real numbers, where they exist. Shown with a "Real" tag, above the sample. */
  real?: { value: string; source: string };
  /** Evidence looked at before the design: a published benchmark, drawn as bars, with its source.
      `v` sets the length of the bar, `label` is the number shown. Only figures checked against the source. */
  evidence?: { title: string; bars: { k: string; v: number; label: string }[]; note: string; source: string; url: string };
  /** The business words this decision moves. The first one is the main one. */
  words: WordId[];
  money: string;
  /** The human-computer interaction side of the decision:
      the principle behind the chosen option, the principle in plain words, and how the options were checked. */
  principle: string;
  principlePlain: string;
  check: string;
  skills: string[];
  people: string[];
  options: Option[];
}

export interface Stage {
  id: StageId;
  n: number;
  when: When;
  name: string;
  /** The business words this step moves. The first one is shown on the step rail. */
  words: WordId[];
  /** How the step and its words are connected. */
  why: string;
  /** One real, published case where a design decision at this step moved the business number. */
  example: {
    /** The headline number, and what it counts. Shown large, before the story. */
    stat: string; statLabel: string;
    who: string; text: string;
    /** What the case shows about this step, in one line. */
    lesson: string;
    /** Which animated drawing illustrates it (components/ExampleArt.astro). */
    art: 'photos' | 'delay' | 'button' | 'messages' | 'share' | 'race' | 'field' | 'five' | 'streak' | 'abtest';
    /** The company's mark (a name in data/icons.ts `brands`), or a plain icon where there is no company to show. */
    logo?: string; icon?: string;
    source: string; url: string;
  };
  /** Said in place of a list of decisions, for a step that has none of its own. */
  feeds?: string;
  /** Four steps have a brief of their own: research, the usability test, and the two kinds of analytics. */
  brief?: {
    title: string;
    lead: string;
    rows?: { icon: string; k: string; line: string }[];
    funnel?: { tag: 'Sample' | 'Real'; source?: string; steps: { k: string; v: number }[] };
    out: string;
  };
}

/* ---------- drawing helpers: every option is a small wireframe, 200 x 124 ---------- */
const n = (v: number) => Math.round(v * 10) / 10;
const R = (x: number, y: number, w: number, h: number, c = 'o', rx = 3) =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${rx}" class="${c}"/>`;
/** a line of text */
const T = (x: number, y: number, w: number, c = 't') => R(x, y, w, 3, c, 1.5);
/** a heading */
const H = (x: number, y: number, w: number) => R(x, y, w, 5, 'h', 2);
const C = (cx: number, cy: number, r: number, c = 'o') => `<circle cx="${n(cx)}" cy="${n(cy)}" r="${r}" class="${c}"/>`;
const P = (d: string, c = 'ln') => `<path d="${d}" class="${c}"/>`;
const seq = (k: number) => Array.from({ length: k }, (_, i) => i);

const frame = (inner: string) => R(0.75, 0.75, 198.5, 122.5, 'fr', 8) + inner;
/** a product screen: a side menu on the left, content from x = 44 (144 wide) */
const app = (inner: string) =>
  frame(R(7, 7, 28, 110, 's', 5) + C(21, 19, 4, 'd') + [34, 44, 54, 64].map((y) => T(13, y, 16)).join('') + inner);
/** a web page: a menu bar on top, content from y = 32 */
const site = (inner: string) =>
  frame(R(12, 11, 14, 5, 'h', 2) + [118, 136, 154].map((x) => T(x, 12, 12)).join('') + R(172, 9, 18, 9, 'o', 3) + P('M8,24 H192', 'hl') + inner);

const fields = (x: number, y: number, w: number, k: number, gap = 17) =>
  seq(k).map((i) => T(x, y + i * gap, w * 0.35) + R(x, y + i * gap + 5, w, 8, 'o', 2)).join('');
const btn = (x: number, y: number, w = 40, c = 'a') => R(x, y, w, 11, c, 3.5);
const steps = (x: number, y: number, w: number, k: number, on: number) =>
  P(`M${x + 5},${y} H${x + w - 5}`, 'ln') + seq(k).map((i) => C(x + 5 + (i * (w - 10)) / (k - 1), y, 5, i === on ? 'a' : 'ob')).join('');
const bubL = (x: number, y: number, w: number) => R(x, y, w, 12, 's', 5);
const bubR = (xr: number, y: number, w: number) => R(xr - w, y, w, 12, 'a', 5);
const chips = (x: number, y: number, k: number, on: number, w = 28) =>
  seq(k).map((i) => R(x + i * (w + 5), y, w, 10, i === on ? 'a' : 'o', 5)).join('');
const tiles = (x: number, y: number, w: number, k: number, on = -1, h = 24) => {
  const g = 6, tw = (w - g * (k - 1)) / k;
  return seq(k).map((i) => {
    const tx = x + i * (tw + g);
    return R(tx, y, tw, h, i === on ? 'as' : 'o', 4) + R(tx + 5, y + 6, tw * 0.4, 5, i === on ? 'a' : 'h', 2) + T(tx + 5, y + 15, tw * 0.6);
  }).join('');
};
const rows = (x: number, y: number, w: number, k: number, gap = 12, chip = true) =>
  seq(k).map((i) => T(x, y + i * gap, w * (0.5 - (i % 3) * 0.08)) + (chip ? R(x + w - 18, y + i * gap - 2.5, 18, 8, 'o', 4) : '') + P(`M${x},${y + i * gap + 7.5} H${x + w}`, 'hl')).join('');
const bars = (x: number, y: number, w: number, h: number, vals: number[], on = -1) => {
  const g = 4, bw = (w - g * (vals.length - 1)) / vals.length;
  return vals.map((v, i) => R(x + i * (bw + g), y + h - h * v, bw, h * v, i === on ? 'a' : 's', 1.5)).join('');
};
const toggles = (x: number, y: number, w: number, mask: number[], gap = 14) =>
  mask.map((m, i) => T(x, y + i * gap + 2.5, w * 0.5) + R(x + w - 16, y + i * gap, 16, 8, m ? 'a' : 'o', 4) + C(x + w - (m ? 4 : 12), y + i * gap + 4, 2.4, m ? 'kn' : 'd')).join('');
const para = (x: number, y: number, w: number, k: number, gap = 8) =>
  seq(k).map((i) => T(x, y + i * gap, w * [1, 0.92, 0.97, 0.6][i % 4])).join('');
const img = (x: number, y: number, w: number, h: number) =>
  R(x, y, w, h, 's', 4) + P(`M${x + 4},${y + 4} L${x + w - 4},${y + h - 4} M${x + w - 4},${y + 4} L${x + 4},${y + h - 4}`, 'ln');
const banner = (x: number, y: number, w: number, c = 's') => R(x, y, w, 12, c, 3) + T(x + 6, y + 4.5, w * 0.42, c === 'a' ? 'ta' : 't');
const scrollbar = () => R(190, 30, 3, 34, 'd', 1.5);
const arrow = (x: number, y: number, w: number, c = 'ln') => P(`M${x},${y} H${x + w} M${x + w - 4},${y - 3} L${x + w},${y} L${x + w - 4},${y + 3}`, c);
const envelope = () => R(60, 32, 80, 56, 'o', 4) + P('M60,34 L100,64 L140,34', 'ln');

/* ---------- the steps of the story, in order, with the business words each one moves ---------- */
export const stages: Stage[] = [
  {
    id: 'research', n: 1, when: 'before', name: 'Research', words: ['mrr'],
    feeds: 'Research feeds every decision before the build.',
    example: { stat: '2×', statLabel: 'weekly revenue, within a week', lesson: 'No dashboard showed the problem. Looking at what customers saw did.', art: 'photos', logo: 'airbnb', who: 'Airbnb, 2009', text: 'Revenue was stuck at $200 a week. The founders went to New York, met the hosts and saw that poor listing photos were the problem. They replaced the photos, and weekly revenue doubled within a week.', source: 'First Round Review', url: 'https://review.firstround.com/how-design-thinking-transformed-airbnb-from-failing-startup-to-billion-dollar-business/' },
    why: 'Before any screen, research finds where the product loses customers or money. Every step after it adds to recurring revenue, or protects it.',
    brief: {
      title: 'Research, before any screen',
      lead: 'Before I design, I collect evidence from three places. Together they show where the product loses customers or money, and give every later decision a number to move.',
      rows: [
        { icon: 'chart-column', k: 'Published benchmarks', line: 'Numbers other teams measured across many products: activation, trial conversion, page conversion. They give a baseline and a fair target.' },
        { icon: 'search-check', k: 'A teardown of other products', line: 'Go through the same step in five to ten comparable products: sign-up, the first task, the price page. Count the steps, the fields and the minutes, and chart them.' },
        { icon: 'list-checks', k: 'A review against usability principles', line: 'Walk through the current product with the ten usability heuristics, and note every place it breaks one.' },
        { icon: 'users-round', k: 'Users and your own numbers', line: 'Interviews, sales notes and support tickets say why. The funnel you already have says where people stop, and how many.' },
      ],
      out: 'A short list of problems, each with a number on it. The ten decisions before the build start from that list.',
    },
  },
  {
    id: 'signup', n: 2, when: 'before', name: 'Sign-up and setup', words: ['activation', 'ttv'],
    example: { stat: '+20%', statLabel: 'daily active users', lesson: 'Let people reach the first useful moment before you ask them for anything.', art: 'delay', logo: 'duolingo', who: 'Duolingo', text: 'People could try a lesson before being asked to sign up. Moving the sign-up screen back a few steps raised daily active users by about 20%.', source: 'First Round Review', url: 'https://review.firstround.com/the-tenets-of-a-b-testing-from-duolingos-master-growth-hacker' },
    why: 'Sign-up is where a new customer reaches the first useful moment, or leaves. Reaching it is activation. The days it takes are time to value.',
  },
  {
    id: 'task', n: 3, when: 'before', name: 'The first real task', words: ['conversion', 'mrr'],
    example: { stat: '+45%', statLabel: 'purchases, about $300 million in a year', lesson: 'A step that stands between a customer and the task costs sales.', art: 'button', icon: 'box', who: 'A large online shop', text: 'New customers had to register before they could pay. Replacing the Register button with Continue, with no account needed, raised purchases by 45%: about $300 million in the first year.', source: 'Jared Spool, The $300 Million Button', url: 'https://articles.centercentre.com/three_hund_million_button/' },
    why: 'The first real task decides whether a trial becomes a paying customer. That share is the conversion rate, and each conversion is new recurring revenue.',
  },
  {
    id: 'use', n: 4, when: 'before', name: 'Results and daily use', words: ['retention', 'ltv'],
    example: { stat: '93%', statLabel: 'of teams past 2,000 messages stayed', lesson: 'The number that predicts a renewal is use, so design for use.', art: 'messages', logo: 'slack', who: 'Slack', text: 'Slack found that a team which had exchanged 2,000 messages had really tried the product, and 93% of those teams were still customers. Daily use, not sign-up, was the number to design for.', source: 'First Round Review', url: 'https://review.firstround.com/from-0-to-1b-slacks-founder-shares-their-epic-launch-strategy' },
    why: 'A customer who comes back every week renews. The share who stay is retention. The longer they stay, the higher the lifetime value.',
  },
  {
    id: 'grow', n: 5, when: 'before', name: 'Going further', words: ['expansion', 'nrr'],
    example: { stat: '132%', statLabel: 'net dollar retention, early 2025', lesson: 'When more people in a company can use the product, the account grows.', art: 'share', logo: 'figma', who: 'Figma', text: 'Every file is a link that anyone can open in a browser, so work spreads beyond the design team. About two-thirds of its users are not designers, and its net dollar retention was 132% in early 2025.', source: 'Figma S-1 filing, 2025', url: 'https://www.sec.gov/Archives/edgar/data/1579878/000162828025035381/figma-sx1a.htm' },
    why: 'A customer who uses more of the product pays for more of it. That is expansion revenue. Together with retention it makes net revenue retention.',
  },
  {
    id: 'system', n: 6, when: 'before', name: 'One system', words: ['serve'],
    example: { stat: '4.2 h → 2 h', statLabel: 'to build the same form', lesson: 'Shared parts cut the time to build, and the cost of every later change.', art: 'race', icon: 'component', who: 'Sparkbox and IBM Carbon', text: 'Eight developers built the same form twice: from scratch, then with a design system. The median time fell from 4.2 hours to 2 hours. It was a small test, but the gap is large.', source: 'Sparkbox', url: 'https://sparkbox.com/foundry/design_system_roi_impact_of_design_systems_business_value_carbon_design_system' },
    why: 'Screens that all work the same way need less support and less build time. That lowers the cost to serve each customer.',
  },
  {
    id: 'website', n: 7, when: 'before', name: 'The website', words: ['cac', 'conversion'],
    example: { stat: '+$12M', statLabel: 'profit a year, from removing one field', lesson: 'On a form, every extra field has a price.', art: 'field', logo: 'expedia', who: 'Expedia', text: 'One optional field, Company, confused buyers into typing the wrong address, and their payment failed. Removing the field added about $12 million of profit a year.', source: 'The Mary Sue, from a ZDNet report, 2010', url: 'https://themarysue.com/expedia-12-million-field-delete' },
    why: 'The website is the first step for every new customer. It sets what each customer costs to win, and how many visitors ask for a demo.',
  },
  {
    id: 'test', n: 8, when: 'before', name: 'Usability test', words: ['serve', 'conversion'],
    feeds: 'The test checks every decision before the build.',
    example: { stat: '85%', statLabel: 'of usability problems, found by five testers', lesson: 'Five people trying the real tasks, before launch, is the cheapest research there is.', art: 'five', icon: 'users-round', who: 'Nielsen Norman Group', text: 'Jakob Nielsen and Tom Landauer modelled how many problems each extra tester finds. Five people find about 85% of them, so a small test before launch catches most of what would hurt.', source: 'Nielsen Norman Group', url: 'https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/' },
    why: 'A problem found in a test costs an afternoon to fix. The same problem found after launch costs support tickets and lost customers.',
    brief: {
      title: 'Usability test, before launch',
      lead: 'Before anything ships, five people try the real tasks while I watch. This is where human-computer interaction research checks the design, with four measures.',
      rows: [
        { icon: 'circle-check', k: 'Task success', line: 'How many of the five finish each task without help.' },
        { icon: 'clock-3', k: 'Time on task', line: 'How long each task takes, against the time an expert needs.' },
        { icon: 'triangle-alert', k: 'Errors', line: 'Where people go wrong, and whether they can recover on their own.' },
        { icon: 'message-square-text', k: 'A short score', line: 'Ten standard questions after the test, the System Usability Scale. A score of 68 is taken as average.' },
      ],
      out: 'A short list of fixes, made before launch. The same tasks become the events that analytics counts after launch.',
    },
  },
  {
    id: 'pa', n: 9, when: 'after', name: 'Product analytics', words: ['churn', 'ttv', 'expansion', 'serve'],
    example: { stat: '4.5×', statLabel: 'daily active users in four years', lesson: 'Analytics says which number to work on. Design then moves it.', art: 'streak', logo: 'duolingo', who: 'Duolingo', text: 'The team modelled its own usage data, then worked on bringing current users back each day with leaderboards, streaks and better reminders. Daily active users grew 4.5 times in four years.', source: 'Jorge Mazal in Lenny’s Newsletter', url: 'https://www.lennysnewsletter.com/p/how-duolingo-reignited-user-growth' },
    why: 'After launch, the product reports what people really do. Each finding points at one number: customers lost, days to value, features used or tickets raised.',
    brief: {
      title: 'Product analytics, after launch',
      lead: 'Once people use the product, it reports what they really do. I read it as one funnel, from sign-up to renewal, and look for the widest gap.',
      funnel: {
        tag: 'Sample',
        steps: [
          { k: 'Signed up', v: 100 },
          { k: 'Finished setup', v: 65 },
          { k: 'Finished the first task', v: 51 },
          { k: 'Active each week', v: 38 },
          { k: 'Renewed', v: 30 },
        ],
      },
      out: 'Five findings from the product, and one decision for each. Every decision goes back into the product in the next release.',
    },
  },
  {
    id: 'wa', n: 10, when: 'after', name: 'Website analytics', words: ['cac'],
    example: { stat: '8.26% → 11.6%', statLabel: 'sign-ups on the winning page', lesson: 'The team’s own favourite lost the test. Measure, do not guess.', art: 'abtest', icon: 'users-round', who: 'Obama campaign, 2008', text: 'The team tested 24 versions of its sign-up page on 310,382 visitors. The winner lifted sign-ups from 8.26% to 11.6%, which the team estimated at $60 million more in donations.', source: 'Optimizely', url: 'https://www.optimizely.com/insights/blog/how-obama-raised-60-million-by-running-a-simple-experiment/' },
    why: 'After launch, Google Analytics shows which pages and buttons bring enquiries, so each new customer costs less to win.',
    brief: {
      title: 'Website analytics, after launch',
      lead: 'Google Analytics shows where visitors come from, how far they read and which button they press. These are the real numbers from this site.',
      funnel: {
        tag: 'Real',
        source: 'This site, 5 Nov to 2 Dec 2026, Google Analytics',
        steps: [
          { k: 'Visitors', v: 90 },
          { k: 'Button clicks', v: 7 },
          { k: 'Contact clicks', v: 1 },
        ],
      },
      out: 'One finding: the total hides which section earned each enquiry. So the next decision is to count enquiries by section.',
    },
  },
];

/* ---------- the 16 decisions, numbered in the order of the story ---------- */
export const decisions: Decision[] = [
  {
    n: 1, lane: 'product', when: 'before', stage: 'signup',
    title: 'Setup in three short steps', short: 'Setup in three steps',
    data: 'New admins faced one long setup form before they could do anything useful.',
    design: 'Three short steps. The first project is created during setup, so the product is useful on day one.',
    metric: 'Sign-ups that create a first project', sample: '40% → 65%',
    evidence: { title: 'Sign-ups that reach the first useful moment', bars: [{ k: 'AI and machine learning', v: 54.8, label: '54.8%' }, { k: 'CRM and sales', v: 42.6, label: '42.6%' }, { k: 'All SaaS, average', v: 37.5, label: '37.5%' }, { k: 'Marketing tools', v: 24, label: '24%' }], note: 'On average, more than six sign-ups in ten never reach the first useful moment.', source: 'Userpilot benchmark report, 2024', url: 'https://userpilot.com/saas-product-metrics/' },
    words: ['activation', 'ttv'],
    money: 'A customer who reaches the first useful moment is far more likely to become a paying customer.',
    principle: 'Progressive disclosure', principlePlain: 'Show only what is needed now. The rest waits until it is useful.', check: 'A walkthrough of each option as a new admin, then a usability test: time to the first project.', skills: ['UX design', 'Wireframing'], people: ['Product owner', 'Engineers'],
    options: [
      { name: 'One long form', why: 'Everything is asked before the product shows any value.', wire: frame(H(14, 12, 60) + fields(14, 24, 168, 6, 16) + scrollbar()) },
      { name: 'Three short steps', chosen: true, why: 'Each step is small, and setup ends with a real project in place.', wire: frame(steps(50, 15, 100, 3, 0) + R(48, 30, 104, 82, 'o', 5) + H(58, 40, 50) + fields(58, 52, 84, 2, 18) + btn(102, 94, 40)) },
      { name: 'Skip setup, start empty', why: 'People land on an empty product and do not know what to do first.', wire: app(C(116, 48, 11, 'o') + P('M116,43 V53 M111,48 H121', 'ln') + T(92, 68, 48) + T(100, 76, 32) + btn(98, 88, 36, 'o')) },
    ],
  },
  {
    n: 2, lane: 'product', when: 'before', stage: 'task',
    title: 'A long form becomes a guided chat', short: 'Form becomes a chat',
    data: 'The first real task was a questionnaire with dozens of questions. As one form, people gave up halfway.',
    design: 'One question at a time, one-tap answers, and progress always in view.',
    metric: 'Questionnaires finished, out of questionnaires started', sample: '55% → 78%',
    evidence: { title: 'Free trials that become paying customers', bars: [{ k: 'Card needed to start', v: 48.8, label: '48.8%' }, { k: 'No card needed', v: 18.2, label: '18.2%' }], note: 'With no card on file, fewer than one trial in five pays. The first real task has to earn it.', source: 'First Page Sage, 86 SaaS companies, 2022 to 2025', url: 'https://firstpagesage.com/seo-blog/saas-free-trial-conversion-rate-benchmarks/' },
    words: ['conversion', 'mrr'],
    money: 'Finishing the first real task is what turns a trial into a paying customer, and that is new recurring revenue.',
    principle: 'Recognition over recall', principlePlain: 'People choose from answers they can see, instead of writing from memory.', check: 'A usability test with five people: who finished, and where each person stopped.', skills: ['Interaction design', 'Prototyping'], people: ['Product owner', 'Engineers'],
    options: [
      { name: 'One long questionnaire', why: 'Dozens of questions on one page. People stop halfway.', wire: app(H(44, 12, 62) + seq(6).map((i) => C(47, 28.5 + i * 15, 2.5, 'd') + T(54, 27 + i * 15, 70) + R(54, 32 + i * 15, 132, 6, 'o', 2)).join('') + scrollbar()) },
      { name: 'A form in sections', why: 'Shorter pages, but it still reads like paperwork and cannot skip what does not apply.', wire: app(steps(44, 16, 144, 6, 1) + H(44, 30, 56) + fields(44, 44, 144, 3, 18) + T(44, 104, 34) + btn(148, 100, 40)) },
      { name: 'A guided chat', chosen: true, why: 'One question at a time with one-tap answers. It skips what does not apply.', wire: app(bubL(44, 14, 70) + bubR(132, 32, 30) + bubL(44, 50, 80) + chips(44, 68, 3, 1, 26) + R(44, 98, 90, 12, 'o', 6) + R(142, 12, 46, 100, 'o', 5) + H(148, 20, 26) + seq(5).map((i) => C(151, 37 + i * 13, 3, i < 2 ? 'a' : 'o') + T(158, 35.5 + i * 13, 22)).join('')) },
    ],
  },
  {
    n: 3, lane: 'product', when: 'before', stage: 'use',
    title: 'Two views of one result', short: 'Two views of a result',
    data: 'One results page tried to serve managers and reviewers, and worked for neither.',
    design: 'A summary for decisions and a detailed view for evidence, plus a locked view for approvers.',
    metric: 'Days from a result to its approval', sample: '6 days → 2 days',
    words: ['retention', 'ltv'],
    money: 'Faster approvals mean the results get used. Customers who use them renew, and they stay for longer.',
    principle: 'Flexibility for new and expert users', principlePlain: 'The same result serves a quick reader and a careful one.', check: 'A task analysis for each reader, then a test: time to find the answer.', skills: ['UX design', 'User research'], people: ['Product owner', 'QA'],
    options: [
      { name: 'One long report', why: 'Managers have to dig for the answer.', wire: app(H(44, 12, 70) + para(44, 24, 144, 4) + rows(44, 62, 144, 4, 12) + para(44, 112, 144, 1) + scrollbar()) },
      { name: 'A summary only', why: 'Reviewers cannot check the evidence behind the result.', wire: app(H(44, 12, 70) + tiles(44, 26, 144, 3, 0) + R(44, 60, 144, 50, 'ld', 5)) },
      { name: 'Summary first, evidence one click away', chosen: true, why: 'Managers get the answer. Reviewers open the evidence. Approvers get a locked view.', wire: app(R(44, 11, 40, 10, 'a', 5) + R(88, 11, 40, 10, 'o', 5) + tiles(44, 28, 144, 3, 0) + R(44, 60, 144, 52, 'o', 5) + rows(52, 70, 128, 3, 13)) },
    ],
  },
  {
    n: 4, lane: 'product', when: 'before', stage: 'use',
    title: 'A home screen in three states', short: 'Home in three states',
    data: 'A dashboard with no data is an empty page. New users did not know what to do first.',
    design: 'One home screen in three states, from a single next step on day one to a full dashboard.',
    metric: 'People active each week', sample: '35% → 55%',
    words: ['retention', 'ltv'],
    money: 'A product people open every week is a product they renew, year after year.',
    principle: 'Visibility of system status', principlePlain: 'The screen always shows where you are and what comes next.', check: 'A review of the three states against the usability heuristics, then a first-click test.', skills: ['UX design', 'Interaction design'], people: ['Product owner', 'Engineers'],
    options: [
      { name: 'The full dashboard from day one', why: 'On day one every chart is empty.', wire: app(tiles(44, 12, 144, 3, -1, 22).replace(/class="h"/g, 'class="d"') + R(44, 42, 144, 70, 'ld', 5) + P('M54,96 H178', 'ld')) },
      { name: 'A setup checklist that stays', why: 'Useful in week one. In the way by month three.', wire: app(H(44, 12, 60) + R(44, 26, 144, 86, 'o', 5) + seq(5).map((i) => C(56, 39 + i * 15, 4, 'a') + T(66, 37.5 + i * 15, 80 - (i % 2) * 14)).join('')) },
      { name: 'Three states of one screen', chosen: true, why: 'Day one shows one next step. Later it shows progress, then the full dashboard.', wire: frame(R(10, 22, 52, 78, 'o', 5) + C(36, 48, 8, 'o') + P('M36,44 V52 M32,48 H40', 'ln') + btn(21, 68, 30) + arrow(65, 61, 8) + R(76, 22, 52, 78, 'o', 5) + tiles(81, 30, 42, 2, 1, 20) + rows(81, 60, 42, 3, 11, false) + arrow(131, 61, 8) + R(142, 22, 48, 78, 'as', 5) + bars(148, 40, 36, 44, [0.4, 0.6, 0.5, 0.8, 1], 4) + T(18, 108, 34) + T(84, 108, 34) + T(150, 108, 30)) },
    ],
  },
  {
    n: 5, lane: 'product', when: 'before', stage: 'grow',
    title: 'Two ways into advanced setup', short: 'Two ways into setup',
    data: 'The advanced features need expertise. Beginners did not know where to start, and experts did not want hand-holding.',
    design: 'Two ways in, one shared screen: start from a recommended setup, or start from scratch.',
    metric: 'Accounts with advanced features switched on', sample: '45% → 70%',
    words: ['expansion', 'nrr'],
    money: 'Customers who use more of the product add seats and modules. That is expansion, and it lifts net revenue retention.',
    principle: 'Sensible defaults', principlePlain: 'A good starting choice is already made, and it can be changed.', check: 'A walkthrough of each option, once as a beginner and once as an expert.', skills: ['Interaction design', 'UX design'], people: ['Product owner', 'Engineers'],
    options: [
      { name: 'A blank list of switches', why: 'A beginner has no idea which ones matter.', wire: app(H(44, 12, 60) + R(44, 26, 144, 86, 'o', 5) + toggles(52, 36, 128, [0, 0, 0, 0, 0])) },
      { name: 'Everything on by default', why: 'It does too much at once, so teams switch everything off.', wire: app(H(44, 12, 60) + banner(44, 24, 144) + R(44, 42, 144, 70, 'o', 5) + toggles(52, 50, 128, [1, 1, 1, 1])) },
      { name: 'Recommended, or from scratch', chosen: true, why: 'Beginners start from a recommended setup. Experts start clean. Both end on the same screen.', wire: app(R(44, 12, 69, 30, 'as', 5) + H(51, 20, 34) + T(51, 30, 46) + R(119, 12, 69, 30, 'o', 5) + H(126, 20, 30) + T(126, 30, 42) + R(44, 50, 144, 62, 'o', 5) + toggles(52, 60, 128, [1, 1, 0])) },
    ],
  },
  {
    n: 6, lane: 'product', when: 'before', stage: 'system',
    title: 'One design system for the whole product', short: 'One design system',
    data: 'Every new feature added screens, and each one drifted a little from the last.',
    design: 'A guide page and shared components, so one change updates the whole product.',
    metric: 'Design and build hours for a new screen', sample: '16 hours → 9 hours',
    words: ['serve'],
    money: 'Screens that all work the same way are easier to learn and to support, and each new screen costs less to build.',
    principle: 'Consistency and standards', principlePlain: 'The same thing looks and works the same way everywhere.', check: 'A review of every screen against the guide page.', skills: ['Visual design', 'UX design'], people: ['Engineers'],
    options: [
      { name: 'Design each screen on its own', why: 'Every screen ends up slightly different, and slower to build.', wire: frame(R(10, 20, 54, 84, 'o', 5) + H(16, 28, 30) + R(16, 84, 28, 11, 'a', 5.5) + R(73, 20, 54, 84, 'o', 5) + H(79, 34, 22) + R(95, 84, 26, 11, 'o', 1) + R(136, 20, 54, 84, 'o', 5) + H(152, 28, 30) + R(142, 80, 42, 14, 'a', 1)) },
      { name: 'A ready-made kit, as it is', why: 'Fast to start, but it does not fit data-heavy screens.', wire: frame(seq(8).map((i) => R(14 + (i % 4) * 44, 20 + Math.floor(i / 4) * 44, 38, 38, 's', 4)).join('')) },
      { name: 'One system for every screen', chosen: true, why: 'Colours, type and components are defined once, in light and dark.', wire: frame(C(24, 30, 7, 'a') + C(24, 52, 7, 'as') + C(24, 74, 7, 'o') + T(15, 92, 18) + arrow(38, 61, 12) + R(58, 22, 58, 80, 'o', 5) + btn(66, 32, 42) + R(66, 50, 42, 9, 'o', 2) + chips(66, 66, 2, 0, 18) + T(66, 86, 30) + arrow(120, 61, 12) + R(140, 22, 50, 80, 'as', 5) + H(146, 30, 26) + R(146, 42, 38, 8, 'o', 2) + R(146, 54, 38, 8, 'o', 2) + btn(158, 82, 26)) },
    ],
  },
  {
    n: 7, lane: 'website', when: 'before', stage: 'website',
    title: 'Open with the problem and what it costs', short: 'Problem first',
    data: 'The buyers are busy managers. They feel the problem before they know the product.',
    design: 'The page opens with the problem and its cost, then shows the product as the way out.',
    metric: 'Demo requests for every 100 visitors', sample: '1.2 → 2.0',
    evidence: { title: 'Visitors who convert on a landing page (median)', bars: [{ k: 'All industries', v: 6.6, label: '6.6%' }, { k: 'SaaS', v: 3.8, label: '3.8%' }], note: 'SaaS pages convert the least of any industry in the report, so the story on the page has the most to gain.', source: 'Unbounce Conversion Benchmark Report, 2024', url: 'https://unbounce.com/conversion-benchmark-report/' },
    words: ['conversion', 'cac'],
    money: 'More demo requests from the same traffic, with no extra spend on ads.',
    principle: 'Match the visitor’s own words', principlePlain: 'The page starts from the visitor’s problem, in the words they use for it.', check: 'A five-second test: can a new visitor say what the product is for?', skills: ['UX design', 'Business thinking'], people: ['Sales', 'Product owner'],
    options: [
      { name: 'A list of features first', why: 'The visitor does not yet know why they need them.', wire: site(H(60, 34, 80) + seq(3).map((i) => R(14 + i * 59, 50, 54, 58, 'o', 5) + C(26 + i * 59, 62, 5, 'd') + H(20 + i * 59, 74, 30) + T(20 + i * 59, 86, 40) + T(20 + i * 59, 94, 32)).join('')) },
      { name: 'A product tour first', why: 'A big screen means little before the problem is clear.', wire: site(H(70, 32, 60) + img(30, 46, 140, 64)) },
      { name: 'The problem and its cost first', chosen: true, why: 'The visitor recognises their own problem, then meets the product as the way out.', wire: site(R(14, 34, 110, 7, 'h', 2) + R(14, 46, 84, 7, 'h', 2) + T(14, 60, 96) + btn(14, 72, 46) + tiles(14, 92, 172, 3, 0, 22) + img(136, 32, 50, 50)) },
    ],
  },
  {
    n: 8, lane: 'website', when: 'before', stage: 'website',
    title: 'Four starting points, by what is most urgent', short: 'Four starting points',
    data: 'Visitors arrive with different urgent jobs, so one button does not fit all of them.',
    design: 'Four starting points on the page, each named after an urgent job.',
    metric: 'Visitors who pick a starting point', sample: '18% → 34%',
    words: ['conversion'],
    money: 'A visitor who finds their own case fast is more likely to ask for a demo.',
    principle: 'Fewer, clearer choices (Hick’s law)', principlePlain: 'The more choices there are, the longer a decision takes.', check: 'A first-click test on the four starting points.', skills: ['User research', 'UX design'], people: ['Sales'],
    options: [
      { name: 'One button for everyone', why: 'It asks for a demo before the visitor has found their own case.', wire: site(R(44, 44, 112, 7, 'h', 2) + R(64, 56, 72, 7, 'h', 2) + T(58, 70, 84) + btn(76, 84, 48)) },
      { name: 'A menu sorted by feature', why: 'The visitor has to know the product to use the menu.', wire: site(R(96, 26, 92, 84, 'ob', 5) + seq(6).map((i) => C(106, 37 + i * 12.5, 2.5, 'd') + T(113, 35.5 + i * 12.5, 56 - (i % 3) * 8)).join('') + R(14, 40, 70, 7, 'h', 2) + T(14, 54, 60) + T(14, 62, 44)) },
      { name: 'Four starting points', chosen: true, why: 'Each visitor picks the job that is urgent for them today.', wire: site(R(44, 32, 112, 7, 'h', 2) + T(62, 44, 76) + seq(4).map((i) => R(14 + i * 44, 56, 40, 52, i === 1 ? 'as' : 'o', 5) + C(24 + i * 44, 67, 4, i === 1 ? 'a' : 'd') + H(20 + i * 44, 78, 24) + T(20 + i * 44, 89, 28) + T(20 + i * 44, 96, 20)).join('')) },
    ],
  },
  {
    n: 9, lane: 'website', when: 'before', stage: 'website',
    title: 'A short demo form', short: 'Short demo form',
    data: 'The demo form asked nine questions. Many visitors started it and left.',
    design: 'Three fields on the form. The other questions are asked on the call.',
    metric: 'Forms finished, out of forms started', sample: '30% → 55%',
    evidence: { title: 'Why shoppers abandon a checkout form', bars: [{ k: 'The site wanted an account', v: 18, label: '18%' }, { k: 'Too long or complicated', v: 17, label: '17%' }], note: 'From online shops, the most studied forms on the web. The same study finds most checkouts could show 20% to 60% fewer fields.', source: 'Baymard Institute', url: 'https://baymard.com/blog/cart-abandonment-rate' },
    words: ['conversion', 'cac'],
    money: 'More finished forms from the same visitors means each demo costs less to win.',
    principle: 'Less effort for the same task', principlePlain: 'Every field adds seconds and a chance of error.', check: 'A keystroke-level estimate: the time to fill nine fields against three.', skills: ['UX design', 'Data analysis'], people: ['Sales'],
    options: [
      { name: 'Nine fields, to qualify every lead', why: 'Sales gets every detail, but most visitors leave before the end.', wire: site(fields(14, 32, 82, 5, 16) + fields(104, 32, 82, 4, 16) + btn(146, 100, 40)) },
      { name: 'Only an email address', why: 'Nothing to count, and no way to send the request to the right person.', wire: site(H(60, 46, 80) + T(50, 60, 100) + R(52, 76, 96, 13, 'o', 6.5) + T(62, 81, 56)) },
      { name: 'Three fields, the rest on the call', chosen: true, why: 'Quick to finish, and still enough to start the conversation.', wire: site(R(14, 36, 80, 7, 'h', 2) + R(14, 48, 58, 7, 'h', 2) + T(14, 62, 70) + T(14, 70, 54) + R(104, 30, 84, 84, 'as', 5) + fields(112, 38, 68, 3, 17) + btn(112, 94, 68)) },
    ],
  },
  {
    n: 10, lane: 'website', when: 'before', stage: 'website',
    title: 'Product pictures drawn in code', short: 'Pictures drawn in code',
    data: 'Screenshots go out of date with every release, load slowly and can show private data.',
    design: 'Every product picture is drawn in code: sharp, light, and changed with a text edit.',
    metric: 'Page load time', sample: '3.1 s → 1.4 s',
    evidence: { title: 'More visitors leave as a page gets slower', bars: [{ k: 'Load time 1 s to 3 s', v: 32, label: '+32%' }, { k: 'Load time 1 s to 5 s', v: 90, label: '+90%' }], note: 'The rise in the chance that a visitor leaves without doing anything.', source: 'Google and SOASTA research, 2017', url: 'https://thinkwithgoogle.com/data/page-load-time-statistics' },
    words: ['cac'],
    money: 'A faster page keeps more visitors, and an update takes minutes, so each demo request costs less.',
    principle: 'Simple, minimal design', principlePlain: 'Nothing on the page competes with the message.', check: 'Page speed measured before and after, on a slow phone connection.', skills: ['Visual design', 'Prototyping'], people: ['Engineers'],
    options: [
      { name: 'Screenshots', why: 'Out of date after each release, heavy to load, and they can show private data.', wire: site(img(14, 32, 172, 66) + R(14, 104, 172, 5, 'd', 2.5) + R(14, 104, 150, 5, 'h', 2.5)) },
      { name: 'A video walkthrough', why: 'Heavy, and hard to update.', wire: site(R(14, 32, 172, 78, 's', 5) + C(100, 71, 14, 'ob') + P('M96,64 L107,71 L96,78 Z', 'pl')) },
      { name: 'Pictures drawn in code', chosen: true, why: 'Sharp at any size, quick to load, and safe to show.', wire: site(R(14, 32, 110, 78, 'o', 5) + tiles(20, 38, 98, 3, 2, 20) + bars(20, 66, 98, 38, [0.4, 0.55, 0.45, 0.7, 0.6, 0.9, 1], 6) + R(132, 32, 54, 78, 's', 5) + seq(7).map((i) => T(138 + (i % 3) * 5, 40 + i * 9, 30 - (i % 3) * 6, i === 3 ? 'ac' : 't')).join('')) },
    ],
  },
  {
    n: 11, lane: 'product', when: 'after', stage: 'pa',
    title: 'Warn people before their plan ends', short: 'Renewal warning',
    data: 'Product analytics showed most renewal talks starting in the last days before a plan ended.',
    design: 'Show the days left, and give one button to start the renewal talk.',
    metric: 'Renewal talks started 30 days or more before the end date', sample: '20% → 60%',
    words: ['churn', 'mrr'],
    money: 'A renewal that starts early is rarely lost, so the recurring revenue stays. One that starts on the last day often is lost.',
    principle: 'Visibility of system status', principlePlain: 'People should never be surprised by something the system already knew.', check: 'A usability test of the bar: did people notice it, and did it get in the way?', skills: ['Data analysis', 'Business thinking'], people: ['Product owner', 'Sales'],
    options: [
      { name: 'One email on the last day', why: 'Too late to start a renewal talk.', wire: frame(envelope() + C(140, 32, 7, 'a') + T(78, 100, 44)) },
      { name: 'A pop-up at every login', why: 'It interrupts work, so people learn to close it.', wire: app(tiles(44, 12, 144, 3, -1, 22) + rows(44, 48, 144, 4, 13) + R(8, 8, 184, 108, 'dim', 6) + R(62, 30, 92, 64, 'fr', 6) + H(72, 42, 44) + T(72, 54, 70) + T(72, 62, 54) + btn(104, 76, 40)) },
      { name: 'A quiet bar with the days left', chosen: true, why: 'It is always visible, never blocks work, and one button starts the talk.', wire: app(R(44, 10, 144, 14, 'as', 4) + T(50, 15.5, 54, 't') + R(152, 12, 32, 10, 'a', 3) + tiles(44, 32, 144, 3, -1, 22) + rows(44, 68, 144, 4, 12)) },
    ],
  },
  {
    n: 12, lane: 'product', when: 'after', stage: 'pa',
    title: 'Cut the waiting, not only the clicks', short: 'Cut the waiting',
    data: 'The funnel showed days of waiting between steps, while each step took only minutes.',
    design: 'Tell the next person it is their turn, and show who everyone is waiting for.',
    metric: 'Days from sign-up to the first finished task', sample: '9 days → 4 days',
    words: ['ttv', 'activation'],
    money: 'The sooner a customer sees value, the sooner a trial becomes a contract.',
    principle: 'Feedback at every step', principlePlain: 'After every action, the system says what happened and whose turn it is.', check: 'A journey map drawn from the funnel data, then a walkthrough of each hand-off.', skills: ['Data analysis', 'UX design'], people: ['Product owner', 'Engineers'],
    options: [
      { name: 'Fewer clicks inside each step', why: 'The steps get shorter, but the waiting between them stays.', wire: frame(R(14, 44, 30, 36, 'o', 5) + P('M48,62 H82', 'ld') + R(86, 44, 30, 36, 'o', 5) + P('M120,62 H154', 'ld') + R(158, 44, 30, 36, 'o', 5) + C(65, 50, 6, 'o') + P('M65,46.5 V50 H68', 'ln') + C(137, 50, 6, 'o') + P('M137,46.5 V50 H140', 'ln')) },
      { name: 'A status page to check', why: 'Nobody remembers to check it.', wire: app(H(44, 12, 60) + R(44, 26, 144, 86, 'o', 5) + rows(52, 38, 128, 5, 14)) },
      { name: 'Tell the next person it is their turn', chosen: true, why: 'The hand-off happens the moment a step is done.', wire: frame(R(14, 50, 34, 36, 'o', 5) + arrow(52, 68, 26, 'la') + R(83, 50, 34, 36, 'as', 5) + arrow(121, 68, 26, 'la') + R(152, 50, 34, 36, 'o', 5) + R(72, 20, 56, 18, 'a', 5) + T(79, 27.5, 30, 'ta') + P('M100,38 V50', 'la') + C(126, 21, 5, 'kn2')) },
    ],
  },
  {
    n: 13, lane: 'product', when: 'after', stage: 'pa',
    title: 'Suggest the next feature to try', short: 'Next feature to try',
    data: 'Usage data showed most accounts using one feature out of five.',
    design: 'One suggestion on the home screen, chosen from what the team already uses.',
    metric: 'Accounts using three or more features', sample: '22% → 41%',
    words: ['expansion', 'nrr'],
    money: 'Accounts that use more of the product add seats and modules, and they rarely leave.',
    principle: 'Recognition over recall', principlePlain: 'The next useful thing is shown, not left for people to find.', check: 'An A/B test: the suggestion card against no card.', skills: ['Data analysis', 'Interaction design'], people: ['Product owner', 'Engineers'],
    options: [
      { name: 'A feature tour for everyone', why: 'It shows everything at once, so people skip it.', wire: app(tiles(44, 12, 144, 3, -1, 22) + rows(44, 48, 144, 4, 13) + R(8, 8, 184, 108, 'dim', 6) + R(56, 20, 104, 84, 'fr', 6) + img(64, 28, 88, 36) + T(64, 72, 64) + T(64, 80, 44) + C(100, 94, 2.5, 'a') + C(108, 94, 2.5, 'd') + C(116, 94, 2.5, 'd')) },
      { name: 'A monthly email about features', why: 'It arrives when people are not working in the product.', wire: frame(envelope() + T(72, 100, 56)) },
      { name: 'One suggestion on the home screen', chosen: true, why: 'It appears at the moment of work, and it fits what the team already does.', wire: app(tiles(44, 12, 144, 3, -1, 22) + R(44, 42, 144, 30, 'as', 5) + H(52, 50, 50) + T(52, 60, 70) + btn(146, 51.5, 34) + rows(44, 86, 144, 3, 12)) },
    ],
  },
  {
    n: 14, lane: 'product', when: 'after', stage: 'pa',
    title: 'Show where an AI answer came from', short: 'Show AI sources',
    data: 'People stopped using the AI helper after one answer they could not check.',
    design: 'Every AI answer shows its sources, so a person can check it in one click.',
    metric: 'People who use the AI helper again within a week', sample: '48% → 71%',
    words: ['churn', 'retention'],
    money: 'People keep using a helper they can check. A feature in daily use is a reason to renew.',
    principle: 'Explain what the system did', principlePlain: 'People trust an answer when they can see where it came from.', check: 'A usability test: can people find and open the source of an answer?', skills: ['Usability testing', 'Interaction design'], people: ['Engineers', 'QA'],
    options: [
      { name: 'The answer only', why: 'One wrong answer, and people stop trusting all of them.', wire: frame(bubR(184, 14, 80) + R(16, 36, 150, 60, 's', 7) + para(24, 46, 134, 5)) },
      { name: 'A long warning under every answer', why: 'Nobody reads it, and it does not help anyone check.', wire: frame(R(16, 12, 150, 38, 's', 7) + para(24, 21, 134, 3) + R(16, 58, 168, 54, 'o', 5) + seq(6).map((i) => R(24, 66 + i * 7, 152 - (i % 3) * 14, 2, 't', 1)).join('')) },
      { name: 'Sources under every answer', chosen: true, why: 'A person can open the source and check the answer in one click.', wire: frame(R(16, 12, 150, 46, 's', 7) + para(24, 21, 134, 4) + seq(3).map((i) => R(16 + i * 56, 66, 50, 13, 'ao', 6.5) + T(24 + i * 56, 71, 30, 'ac')).join('') + T(16, 96, 56) + R(80, 95, 104, 5, 'd', 2.5) + R(80, 95, 76, 5, 'a', 2.5)) },
    ],
  },
  {
    n: 15, lane: 'product', when: 'after', stage: 'pa',
    title: 'Ask “Was this right?” after an AI answer', short: 'Was this right?',
    data: 'Support tickets about wrong AI answers were the largest group, and they arrived days later.',
    design: 'One tap to rate an answer, then one optional reason. Flagged answers go to review.',
    metric: 'Support tickets about AI answers', sample: '14 a month → 5 a month',
    words: ['serve'],
    money: 'Each ticket avoided is support time saved, and the reasons show what to fix first.',
    principle: 'Help people recover from errors', principlePlain: 'When something goes wrong, a person can say so and move on.', check: 'A usability test of the feedback step: taps needed, and reasons given.', skills: ['Interaction design', 'Usability testing'], people: ['QA', 'Product owner'],
    options: [
      { name: 'A support form', why: 'Slow, and far from the moment the answer went wrong.', wire: app(H(44, 12, 60) + fields(44, 26, 144, 3, 18) + T(44, 82, 40) + R(44, 87, 144, 14, 'o', 2) + btn(148, 105, 40)) },
      { name: 'Thumbs up or down, nothing more', why: 'It counts unhappy people, but not the reason.', wire: frame(R(16, 20, 150, 52, 's', 7) + para(24, 30, 134, 4) + C(26, 90, 8, 'o') + P('M22.5,90 L25,92.5 L29.5,87.5', 'ln') + C(48, 90, 8, 'o') + P('M45,87 L51,93 M51,87 L45,93', 'ln')) },
      { name: 'One tap, then one reason', chosen: true, why: 'The rating takes a second, and the reason tells the team what to fix.', wire: frame(R(16, 12, 150, 42, 's', 7) + para(24, 21, 134, 3) + R(16, 62, 168, 50, 'as', 5) + T(24, 72, 56) + R(118, 67, 28, 12, 'a', 6) + R(150, 67, 28, 12, 'o', 6) + chips(24, 90, 3, 0, 46)) },
    ],
  },
  {
    n: 16, lane: 'website', when: 'after', stage: 'wa',
    title: 'Track which section leads to an enquiry', short: 'Track every enquiry',
    data: 'Website analytics counted visits, but could not say which section made a visitor get in touch.',
    design: 'Every contact button reports where it was clicked: the menu, the top of the page, a case study or the footer.',
    metric: 'Enquiries by section', sample: 'Footer 5 · Case study 3 · Menu 2',
    // Google Analytics, property "Sidhant Sardar", events report, 5 Nov to 2 Dec 2026 (read on 3 Dec 2026).
    real: { value: '90 visitors → 7 button clicks → 1 contact click', source: 'This site, 5 Nov to 2 Dec 2026, Google Analytics' },
    words: ['cac'],
    money: 'Knowing which section earns enquiries shows where the next hour of design should go.',
    principle: 'Close the loop: measure, then change', principlePlain: 'A design is finished when its effect has been measured.', check: 'An event on every contact button, read once a month.', skills: ['Data analysis', 'Business thinking'], people: ['Sales'],
    options: [
      { name: 'Count page views only', why: 'It shows visits, not what made a visitor get in touch.', wire: frame(tiles(14, 14, 172, 2, -1, 24) + R(14, 46, 172, 64, 'o', 5) + P('M24,96 L50,84 L76,90 L102,70 L128,76 L154,58 L176,62', 'ln')) },
      { name: 'One total for all enquiries', why: 'It cannot say which section earned them.', wire: frame(R(40, 28, 120, 68, 'o', 6) + R(56, 44, 50, 16, 'h', 3) + T(56, 70, 80) + T(56, 78, 56)) },
      { name: 'Every button reports its place', chosen: true, why: 'Each enquiry is tied to the section that earned it.', wire: frame(H(14, 14, 60) + seq(4).map((i) => T(14, 36 + i * 20, 30) + R(52, 32 + i * 20, [130, 92, 58, 30][i], 11, i === 0 ? 'a' : 's', 3)).join('')) },
    ],
  },
];

/** Every stop of the story, in order. "s-" is a step with its own brief, "d-" is a decision. */
export const stops: string[] = stages.flatMap((s) => [
  ...(s.brief ? [`s-${s.id}`] : []),
  ...decisions.filter((d) => d.stage === s.id).map((d) => `d-${d.n}`),
]);

/** The eleven business words. `name` is the short form, `full` adds the abbreviation. */
export const words: { id: WordId; name: string; full: string; plain: string }[] = [
  { id: 'mrr', name: 'Recurring revenue', full: 'Recurring revenue (MRR, ARR)', plain: 'Subscription money that comes in every month or every year.' },
  { id: 'activation', name: 'Activation', full: 'Activation', plain: 'A new customer reaches the first useful moment.' },
  { id: 'ttv', name: 'Time to value', full: 'Time to value', plain: 'Days from sign-up to the first useful moment.' },
  { id: 'conversion', name: 'Conversion rate', full: 'Conversion rate', plain: 'The share of people who take the step you want: visitor to demo, trial to paid.' },
  { id: 'retention', name: 'Retention', full: 'Retention', plain: 'The share of customers who stay. The other side of churn.' },
  { id: 'ltv', name: 'Lifetime value', full: 'Lifetime value (LTV)', plain: 'All the money one customer pays before they leave.' },
  { id: 'expansion', name: 'Expansion revenue', full: 'Expansion revenue', plain: 'Extra money from customers you already have: more seats, more modules.' },
  { id: 'nrr', name: 'Net revenue retention', full: 'Net revenue retention (NRR)', plain: 'Revenue from last year’s customers, one year later. Above 100% means growth with no new customers.' },
  { id: 'serve', name: 'Cost to serve', full: 'Cost to serve', plain: 'Support and onboarding cost per customer.' },
  { id: 'cac', name: 'Cost to win a customer', full: 'Cost to win a customer (CAC)', plain: 'Sales and marketing spend, divided by new customers.' },
  { id: 'churn', name: 'Churn rate', full: 'Churn rate', plain: 'The share of customers, or of revenue, lost in a period.' },
];
