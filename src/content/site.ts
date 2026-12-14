/**
 * Single source of truth for all site copy and data.
 *
 * Facts here come from the CV (resume.tex), the career inventory, the
 * measurement notes and each project's public README. Do not add a number
 * that is not traceable to one of them.
 */

import type { OrgLogoKey } from '@/components/ui/org-logo';

export const SITE_URL = 'https://yassinekrichen.vercel.app';

export type Service = {
  label: string;
  title: string;
  description: string;
};

export type StackItem = {
  /** simple-icons export key, e.g. "siNextdotjs"; omitted when no mark exists */
  icon?: string;
  name: string;
};

export type StackGroup = {
  /** console-style path shown as the column label */
  label: string;
  items: StackItem[];
};

export type Stat = {
  value: number;
  suffix: string;
  label: string;
};

/** "code" = a GitHub repository, "live" = a running deployment. */
export type ProjectLink = {
  kind: 'code' | 'live';
  href: string;
  /** shown instead of the default "code" / "live" when a project has several */
  label?: string;
};

export type Metric = {
  figure: string;
  label: string;
};

export type CaseStudy = {
  /** URL segment: /work/[slug] */
  slug: string;
  name: string;
  tagline: string;
  /** e.g. "internship build" */
  kind: string;
  period: string;
  context: string;
  problem: string;
  built: string[];
  /** the single number shown on the home page row */
  headline: Metric;
  results: Metric[];
  /** where the numbers stop holding; shown on the case-study page */
  limits: string[];
  stack: string[];
  links: ProjectLink[];
};

export type ClientDelivery = {
  slug: string;
  name: string;
  /** from the repository's commit history */
  period: string;
  /** what the client needed, in one paragraph */
  brief: string;
  /** what shipped, from the project README */
  built: string[];
  /** the limits this one was built under, said plainly */
  constraints: string;
  /** what the client is, shown above the name */
  client: string;
  /** screenshot of the live site in /public/shots */
  shot: string;
  /** host shown in the browser frame */
  host: string;
  description: string;
  stack: string[];
  links: ProjectLink[];
};

export type Experience = {
  company: string;
  logos: OrgLogoKey[];
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: Metric[];
  points: string[];
  stack: string[];
  /** slug of the related case study, if one exists */
  caseSlug?: string;
  links?: ProjectLink[];
};

export type Education = {
  institution: string;
  logo: OrgLogoKey;
  program: string;
  period: string;
  note?: string;
};

export type Credential = {
  name: string;
  logo?: OrgLogoKey;
  /** issuer, or the context for an honor */
  issuer: string;
  date?: string;
  /** verification URL; omitted when there is no public proof page */
  href?: string;
};

export type CredentialGroup = {
  label: string;
  logo?: OrgLogoKey;
  kind: 'certification' | 'honor';
  items: Credential[];
};

export type Recommendation = {
  quote: string;
  author: string;
  role: string;
  /** link to the original LinkedIn recommendation */
  href?: string;
};

const GITHUB = 'https://github.com/yassine-krichen';

/** Public GitHub repositories on yassine-krichen as of 2026-12-13; update by hand. */
const PUBLIC_REPO_COUNT = 28;

const caseStudies: CaseStudy[] = [
  {
    slug: 'adequia',
    name: 'AdéquIA',
    tagline:
      'Ranks internal experts against the roles in a tender, cites the source passage for every claim, and leaves the decision to a human reviewer.',
    kind: 'internship build',
    period: 'Jul – Aug 2026',
    context:
      'Built solo during my AI Engineer internship at ST2i in Tunis. All candidate data in the repository is synthetic; the tenders are public documents from donor and government sources.',
    problem:
      'A consulting firm answering a tender has to decide which of its own experts fit each role the tender asks for. Someone reads the document, then searches the CV pool by hand, which I estimate at 12 to 24 person-hours per tender. It fails both ways: a missed good match loses a winnable bid, and a missed disqualifying gap commits unqualified staff.',
    built: [
      'Parses CVs and 100 to 268-page tender PDFs into typed schemas. For tenders it first retrieves the sections about required profiles, using semantic chunking and keyword-boosted re-ranking, then extracts positions from those.',
      'Scores candidates with hybrid logic instead of asking an LLM for a number: rule-based hard filters, pgvector similarity over a bilingual skill taxonomy, and one narrow LLM judgment. A zero-LLM-call vector pre-filter shortlists first.',
      'Writes every rationale from a citation ledger checked in code, so the report can only cite what the CV and tender text contain.',
      'Pauses at a LangGraph interrupt backed by a PostgreSQL checkpoint. A reviewer approves, rejects or overrides each ranking, and the decision is stored as calibration data.',
      'Masks email, phone and name before a prompt reaches a cloud provider, routes across free-tier Groq and Gemini keys with a local Ollama fallback, and traces every node in LangSmith.',
    ],
    headline: { figure: '100%', label: 'Recall@3 on 11 gold cases' },
    results: [
      { figure: '100%', label: 'Recall@3 of the shortlist (11 gold cases)' },
      { figure: '0.978', label: 'F1 on CV field extraction (11 synthetic CVs, 8 field types)' },
      { figure: '12 / 13', label: 'real public tenders extracted (the 13th is a scanned PDF)' },
      { figure: '3.52 s', label: 'median per match, 4.65 s P95 (28 candidate-position pairs)' },
      { figure: '0.91', label: 'report faithfulness, with 100% citation coverage (11 claims)' },
      { figure: '5 / 5', label: 'prompt-injection cases handled; the suite found and I fixed one scoring exploit' },
    ],
    limits: [
      'The gold set is small and partly hand-built.',
      'Precision@3 is 0.33 by construction: one relevant candidate per position against k = 3.',
      'Reviewer agreement was measured on only 2 reviews.',
      'Extraction took minutes per document on free-tier LLMs.',
    ],
    stack: ['FastAPI', 'LangGraph', 'PostgreSQL', 'pgvector', 'Redis', 'Ollama', 'Next.js', 'MCP'],
    links: [
      { kind: 'code', href: `${GITHUB}/adequia-tender-expert-matching` },
    ],
  },
  {
    slug: 'resumiq',
    name: 'Resumiq',
    tagline:
      'Scans nine job boards, scores each posting against a typed career profile, and drafts a tailored one-page LaTeX resume and outreach email.',
    kind: 'personal build',
    period: 'Jun 2026 – present',
    context:
      'A full-stack monorepo: Next.js front end, NestJS API, Postgres, Redis queues. The web app and API are deployed on Vercel and Render. The same repository holds a read-only MCP server over the career data.',
    problem:
      'A tailored resume per application means rewriting from an old CV, a LinkedIn export and memory. A program has nothing structured to select from, and an LLM left alone will invent details.',
    built: [
      'A typed career profile parsed from pasted text, confirmed by the user, then used as the only source for everything else.',
      'A daily scan of nine job sources (Greenhouse, Lever, Ashby, Workday, SmartRecruiters, RemoteOK, Himalayas, Remotive, We Work Remotely) behind SSRF-hardened fetching.',
      'A multi-agent pipeline: job analysis, compatibility score, content selection, then critique and revise. Below the match threshold it returns a gap report instead of a resume. It never sends email itself.',
      'Every LLM reply is validated against a shared Zod schema, with one repair re-prompt on failure.',
      'A read-only MCP server (TypeScript, stdio) with three tools: search_profile, get_entry and list_gaps. Contact details are structurally excluded.',
    ],
    headline: { figure: '83 → 100%', label: 'valid LLM outputs after validation and repair' },
    results: [
      { figure: '83 → 100%', label: 'valid agent outputs over 100 real calls (5 agents, 20 trials each)' },
      { figure: '19 / 20', label: 'MCP queries returned the expected entry first (recall@5 93.6%, MRR 0.97)' },
      { figure: '97.5%', label: 'less context per MCP lookup: 2.9 KB against the 114 KB inventory' },
      { figure: '~5 ms', label: 'per MCP call over stdio, with 58 fixture-based tests' },
    ],
    limits: [
      'The validation run is one run on a synthetic profile with five hand-written job descriptions and a rotating free-tier model pool. It shows the failure mode exists and is cheap to repair, not a production rate. All 17 first-reply failures were one defect, a null summary.',
      'The MCP retrieval eval is self-built: 20 queries I wrote after reading the inventory. Real job descriptions are vaguer, so treat 93.6% recall as an upper-leaning estimate.',
      'Savings are per lookup in bytes, not tokens, and not measured on a full tailoring task.',
    ],
    stack: ['TypeScript', 'NestJS', 'Next.js', 'PostgreSQL', 'Prisma', 'Redis', 'MCP', 'LaTeX'],
    links: [
      { kind: 'code', href: `${GITHUB}/resumiq-job-match-resume-engine` },
      {
        kind: 'code',
        href: `${GITHUB}/resumiq-job-match-resume-engine/tree/main/packages/mcp-server`,
        label: 'mcp server',
      },
      { kind: 'live', href: 'https://resume-web-six-black.vercel.app' },
    ],
  },
  {
    slug: 'prospectra',
    name: 'Prospectra',
    tagline:
      'Finds companies whose own website reveals technical debt, drafts the outreach, and refuses to send anything a human has not approved.',
    kind: 'personal build',
    period: 'Jun 2025 – present',
    context:
      'Built for one operator running their own outbound pipeline, not as a multi-tenant product. The live app is a login-only operator dashboard.',
    problem:
      'Cold outreach usually means a static list or paid intent data that is really a keyword match. A company’s own public surface says more: an unencrypted site, a stack that has not shipped in years, a hiring post for a role it cannot yet support.',
    built: [
      'A discovery pipeline that scores companies on public tech-debt signals from several sources and degrades gracefully when a source or API key is missing.',
      'Outreach drafting with rotating multi-key Gemini and Groq models, three copywriting frameworks per prospect, and a post-generation check with one retry.',
      'Every cold email and follow-up sits behind human approval. Each send first claims its draft under a row lock inside a transaction, so two tabs or a network retry cannot send the same draft twice. The daily send cap is a zero-argument function with no bypass.',
      'SSRF-safe fetching that revalidates every redirect hop, a do-not-contact floor that survives re-discovery, and a deny-by-default session gate.',
    ],
    headline: { figure: '1,144', label: 'automated tests' },
    results: [
      { figure: '1,144', label: 'automated tests across the pipeline, queue and send paths, plus real-database tests for the send claim' },
      { figure: '4', label: 'follow-up touches before a prospect is marked dead; follow-ups need approval by default' },
    ],
    limits: [
      'No reply-rate or conversion figures are claimed. The repository measures correctness, not sales outcomes.',
      'Single operator by design: two fixed accounts, no registration.',
    ],
    stack: ['TypeScript', 'Next.js', 'Prisma', 'PostgreSQL', 'Playwright', 'LLMs'],
    links: [
      { kind: 'code', href: `${GITHUB}/prospectra-client-acquisition-tool` },
      { kind: 'live', href: 'https://biz-scraper-delta.vercel.app' },
    ],
  },
  {
    slug: 'chorus',
    name: 'Chorus',
    tagline:
      'An offline CLI that turns an EPUB into a chaptered, multi-voice audiobook on a laptop CPU.',
    kind: 'personal build',
    period: 'Aug 2026 – present',
    context:
      'Command-line tool, runs locally with no GPU and no API key. Rendering uses the Kokoro neural TTS model through ONNX Runtime and FFmpeg.',
    problem:
      'Commercial AI audiobook tools are cloud-only and billed per minute, and they take your library to someone else’s servers.',
    built: [
      'Splits narration from dialogue and attributes each line to a speaker with heuristics. Each detected character gets one neural voice, assigned once and kept for the whole book.',
      'Muxes chapter audio into a chaptered .m4b with cover art and metadata.',
      'Resumes per chapter: re-running the same command skips finished chapters and repeats only the interrupted one.',
      'Each stage between the EPUB and the audio works on plain data, so segmentation, attribution and casting are unit-tested without loading a model.',
    ],
    headline: { figure: '1.7–1.9×', label: 'real time on a laptop CPU' },
    results: [
      {
        figure: '1.7–1.9×',
        label: 'real-time rendering: two runs of 725 s of audio took 7:17 and 6:20',
      },
    ],
    limits: [
      'Measured on one chapter of one public-domain book (2,181 words) on an Intel Core i5-12500H, with other applications running.',
      'Wall time comes from the CLI’s progress timer, at one-second resolution.',
      'Speaker attribution is heuristic. I do not publish an accuracy figure for it here.',
    ],
    stack: ['Python', 'Kokoro TTS', 'ONNX Runtime', 'FFmpeg', 'pytest'],
    links: [{ kind: 'code', href: `${GITHUB}/chorus-epub-to-audiobook` }],
  },
  {
    slug: 'tickit',
    name: 'TickIT',
    tagline:
      'A ticketing platform that replaced email-and-file tracking for Orange’s fiber installation team.',
    kind: 'internship build',
    period: 'Feb – Jun 2025',
    context:
      'Co-built with Talel Turki during my internship at Sofrecom Tunisie (Orange Group). It was picked over earlier intern attempts and shipped to production, and the team asked me to stay on afterwards; I had planned from day one to continue my studies. It was also our end-of-studies project at ISET Charguia, named best capstone of 2025. The repositories hold synthetic data.',
    problem:
      'The roughly 40-person FTTH installation team tracked requests through email threads and shared files. In a thread nobody can tell which phase a request is stuck in, who touched it last, or whether a deadline is at risk.',
    built: [
      'A Spring Boot API that models each request as a case with treatment acts, tickets, activities and comments, with JWT authentication and five roles. An Angular client sits on top.',
      'STOMP over WebSocket push notifications instead of polling.',
      'A tamper-evident audit trail: every state change is an entry that stores the previous entry’s hash and an RSA signature, so edits to history are detectable.',
      'A RAG fix-suggestion assistant. For a blocked ticket it retrieves the three most similar past blockages from ChromaDB and asks a local Ollama model for a resolution. The model runs locally because ticket text describes an operator’s network.',
    ],
    headline: { figure: '−60%', label: 'prompt tokens with top-3 retrieval' },
    results: [
      { figure: '−60%', label: 'prompt tokens (612 → 244) with top-3 retrieval, at 90% precision@1' },
      { figure: '8 ms', label: 'average notification round trip, 35 ms P95, for 30 concurrent clients with no dropped messages' },
      { figure: '~5.6 s', label: 'per fix suggestion on CPU (3.5 to 10.4 s range), the cost of keeping the LLM local' },
    ],
    limits: [
      'Precision@1 is 18 of 20 queries against 90 synthetic blockage records.',
      'The load test is k6 on one machine: 30 clients, 100 events.',
    ],
    stack: ['Spring Boot', 'Java', 'PostgreSQL', 'Angular', 'WebSocket', 'ChromaDB', 'FastAPI', 'Ollama'],
    links: [
      { kind: 'code', href: `${GITHUB}/tickit-ticketing-backend`, label: 'backend' },
      { kind: 'code', href: `${GITHUB}/tickit-ticketing-frontend`, label: 'frontend' },
    ],
  },
  {
    slug: 'cuda-neural-net-kernels',
    name: 'CUDA kernels',
    tagline:
      'Matrix multiplication and neural-network sum-reduction kernels, each improved one technique at a time and benchmarked on an RTX 3050.',
    kind: 'course lab',
    period: 'May 2026',
    context:
      'Lab 2 of the CODESIGN course at INSAT. The goal was to see how much GPU throughput comes from how memory is accessed and which hardware path is used.',
    problem:
      'The same arithmetic can run orders of magnitude apart on a GPU depending on memory access pattern and whether it uses Tensor Cores. I wanted each effect isolated and measured on one problem size.',
    built: [
      'Matrix multiplication with two thread-to-element mappings (coalesced and not), then cuBLAS SGEMM, then a Tensor Core kernel through the WMMA API with FP16 inputs and FP32 accumulation.',
      'Sum reduction for a sigmoid hidden layer (8192 neurons × 8192 inputs) in four steps: naive, interleaved addressing, unrolled last warp, and warp shuffle with __shfl_down_sync.',
      'Every optimized reduction is checked against the naive output.',
    ],
    headline: { figure: '8.95×', label: 'faster sum reduction, naive to warp shuffle' },
    results: [
      { figure: '8.95×', label: 'sum reduction: 15.5 ms naive to 1.7 ms with warp shuffle (mean of 10 runs)' },
      { figure: '7.3×', label: 'from memory coalescing alone: 18.6 s to 2.5 s at N = 8192' },
      { figure: '14.3 TFLOPS', label: 'Tensor Core matmul (WMMA, FP16 in, FP32 accumulate), 77 ms' },
    ],
    limits: [
      'The matmul figures are a single run. There is no CPU baseline, no run-to-run variance and no Nsight profile.',
      'The 57.7× (cuBLAS) and 241× (Tensor Cores) speedups are against the non-coalesced kernel, so they overstate the gain over a reasonable hand-written baseline.',
      'FP16 error against FP32 was not measured.',
    ],
    stack: ['CUDA', 'C++', 'cuBLAS', 'WMMA'],
    links: [{ kind: 'code', href: `${GITHUB}/cuda-neural-net-kernels` }],
  },
  {
    slug: 'esg-text-classification',
    name: 'ESG text classifier',
    tagline:
      'Multi-label classification of corporate text into Environmental, Social and Governance: fine-tuned BERT against a TF-IDF baseline.',
    kind: 'hackathon',
    period: 'Feb 2026',
    context:
      'Built for the GODS 5.0 data science hackathon (IEEE ENSI). I re-ran both models from code and the saved checkpoint afterwards to confirm the numbers.',
    problem:
      'Each row is a short piece of corporate text with four binary labels (E, S, G, non-ESG), and a row can carry several. The classes are imbalanced: E is about 4.4% of rows.',
    built: [
      'Preprocessing and an 80/20 multilabel-stratified split: 21,373 training and 5,324 validation rows.',
      'A TF-IDF plus class-weighted logistic regression baseline, one classifier per label.',
      'A fine-tuned bert-base-uncased with a linear head and sigmoid outputs, trained for 3 epochs.',
      'An evaluation script that reproduces the comparison table from the saved checkpoint.',
    ],
    headline: { figure: '0.744', label: 'macro-F1 vs 0.640 for the baseline' },
    results: [
      { figure: '0.744', label: 'macro-F1 for BERT against 0.640 for TF-IDF and logistic regression' },
      { figure: '+0.104', label: 'absolute macro-F1 gain; micro-F1 0.782 against 0.712' },
      { figure: '0.357 → 0.622', label: 'F1 on the rare E class' },
    ],
    limits: [
      'The best checkpoint was selected on the same validation split that is reported. It was the last epoch, so the effect should be small, but it is not an untouched holdout.',
      'One split and one seed, no confidence intervals. E has only 236 validation positives, so its F1 is noisy.',
      'No leaderboard or test-set score is claimed.',
    ],
    stack: ['Python', 'PyTorch', 'BERT', 'scikit-learn'],
    links: [{ kind: 'code', href: `${GITHUB}/esg-text-classification` }],
  },
];

const clientDeliveries: ClientDelivery[] = [
  {
    slug: 'vehicle-inspection-app',
    name: 'Vehicle inspection app',
    period: 'Dec 2025 – 2026',
    brief:
      'Paper inspection forms get lost, are hard to read and cannot be sent to the customer. The shop needed the same checklist on a tablet, a way to show the customer what was found, and invoices built from the same data.',
    built: [
      'A 31-item checklist in four categories, each with a green, yellow, red or N/A status, a measurement and notes, plus a four-corner tire tread grid.',
      'Draft and complete workflow, and a report view that counts critical, caution and passed items.',
      'Public report links the owner can switch off or rotate, which kills the old URL at once.',
      'An invoice builder with free-form sections, tax and auto-numbering by a database trigger, and A4 PDF export for reports and invoices.',
      'Row ownership enforced by Postgres row-level security, not only by the app.',
    ],
    constraints:
      'One shop, one developer and a small budget kept the scope tight: server actions instead of a separate API layer, and one brand across the screens and the PDFs.',
    client: 'Auto repair shop',
    shot: '/shots/vehicle-inspection.webp',
    host: 'vehicle-inspection-app.vercel.app',
    description:
      'Multi-point inspection and invoicing for an auto repair shop (Prince Auto Works). A 31-item tablet checklist, revocable public report links for customers, invoices and PDF export. Authorization is enforced by Postgres row-level security, not only in application code.',
    stack: ['Next.js', 'Supabase', 'Zod', 'jsPDF'],
    links: [
      { kind: 'code', href: `${GITHUB}/vehicle-inspection-app` },
      { kind: 'live', href: 'https://vehicle-inspection-app.vercel.app/' },
    ],
  },
  {
    slug: 'day-night-event-hall',
    name: 'Day & Night Event Hall',
    period: 'May – Jul 2025',
    brief:
      'The hall needed a place to show the room, answer the first questions a couple or party planner asks (where, how big, what does it look like) and push them to call or email.',
    built: [
      'Four pages: home, about, a 12-image gallery with a lightbox, and contact with an embedded map.',
      'A dark, gold-accented look with Playfair Display headings, a preloader, parallax and reusable Framer Motion reveals.',
      'Directions links for Google and Apple Maps, and a floating "Book Now" button on every page.',
    ],
    constraints:
      'A short timeline and a small budget: started from a v0 scaffold and shipped in about eight weeks. Booking happens by phone and email, so the site has no backend to maintain.',
    client: 'Event venue, Staten Island NY',
    shot: '/shots/day-night-event-hall.webp',
    host: 'day-night-event-hall.vercel.app',
    description:
      'Four-page site for an event hall in Staten Island, NY, with a gallery lightbox, preloader, parallax and an embedded map.',
    stack: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
    links: [{ kind: 'live', href: 'https://day-night-event-hall.vercel.app/' }],
  },
  {
    slug: 'jdn-roofing',
    name: 'JDN Roofing',
    period: 'Aug 2025 – Sep 2026',
    brief:
      'A family roofing company needed one place to present its services, past work, supplier brands and reviews, and to turn visitors into estimate requests.',
    built: [
      'A single-page site with a background-video hero, eight service cards, a project showcase and eight supplier brands.',
      'A reviews section and a gallery page with photos and video.',
      'An estimate form that posts to a hosted form service and handles rejection, network failure and success separately.',
    ],
    constraints:
      'Content came from the client and changed along the way: new videos, a removed state reference, an adjusted stat. I kept it static and easy to edit, so each request was a small change rather than a rebuild.',
    client: 'Family roofing contractor',
    shot: '/shots/jdn-roofing.webp',
    host: 'jdn-roofing.com',
    description:
      'Marketing site for a family roofing contractor: gallery, partner brands, reviews and an estimate-request form, revised after the client’s content requests.',
    stack: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
    links: [{ kind: 'live', href: 'https://jdn-roofing.com/' }],
  },
];

const experience: Experience[] = [
  {
    company: 'ST2i',
    logos: ['st2i'],
    role: 'AI Engineer Intern',
    period: 'Jul – Aug 2026',
    location: 'Tunis, Tunisia',
    summary:
      'Built AdéquIA solo: a human-in-the-loop agentic RAG platform that ranks consultants against tender requirements, replacing a manual search I estimate at 12 to 24 person-hours per tender.',
    highlights: [
      { figure: '100%', label: 'Recall@3, 11 gold cases' },
      { figure: '0.978', label: 'F1, CV field extraction' },
      { figure: '12 / 13', label: 'real tenders extracted' },
      { figure: '3.52 s', label: 'median per match' },
    ],
    points: [
      'Retrieval-augmented extraction for 100 to 268-page tender PDFs, using semantic chunking and keyword-boosted re-ranking.',
      'Hybrid scoring behind a zero-LLM-call vector pre-filter: rule-based filters, pgvector similarity over a bilingual skill taxonomy, and an LLM judgment.',
      'A code-checked citation ledger grounds every generated claim (0.91 faithfulness, 100% citation coverage).',
      'Prompt-injection red-teaming found a scoring exploit, which I patched. The system ran at $0 through LLM provider failover.',
    ],
    stack: ['FastAPI', 'LangGraph', 'Next.js', 'pgvector'],
    caseSlug: 'adequia',
  },
  {
    company: 'Sofrecom Tunisie (Orange Group)',
    logos: ['sofrecom', 'orange'],
    role: 'Software Engineer Intern',
    period: 'Feb – Jun 2025',
    location: 'Tunis, Tunisia',
    summary:
      'Co-built TickIT with Talel Turki, replacing email-and-file tracking for Orange’s 40-person FTTH installation team. It was picked over earlier intern attempts and shipped to production, and the team asked me to stay on after the internship.',
    highlights: [
      { figure: '8 ms', label: 'avg notification, 35 ms P95' },
      { figure: '−60%', label: 'prompt tokens with RAG' },
      { figure: '90%', label: 'precision@1' },
    ],
    points: [
      'A RAG fix-suggestion assistant: top-3 retrieval cut prompt tokens by 60% at 90% precision@1.',
      'Real-time notifications over WebSocket (STOMP) for 30 concurrent agents with zero dropped messages.',
      'A blockchain-backed, tamper-evident audit trail for every state change.',
    ],
    stack: ['Spring Boot', 'Angular', 'ChromaDB'],
    caseSlug: 'tickit',
  },
  {
    company: 'TouchDown Apps by Cappsule',
    logos: ['touchdown'],
    role: 'Full Stack Developer Intern',
    period: 'Jan – Feb 2024',
    location: 'Tunis, Tunisia',
    summary:
      'Built three settings modules for a client-facing Next.js CRM, in an Agile Scrum team.',
    highlights: [
      { figure: '3', label: 'CRM modules shipped: roles, users, products' },
      { figure: '10+', label: 'React components refactored' },
    ],
    points: [
      'Each module came with AG Grid search, sort, Excel/CSV export and lifecycle actions: invite, block, duplicate, restore, delete.',
      'Moved my modules onto the team’s shared Zustand state pattern, with its persistence middleware, during a team-wide performance pass.',
      'Ant Design theming for a consistent, responsive UI across the modules.',
    ],
    stack: ['Next.js', 'Zustand', 'AG Grid', 'Ant Design'],
  },
  {
    company: 'AHEADIT Group',
    logos: ['aheadit'],
    role: 'Full Stack Developer Intern',
    period: 'Jan – Feb 2023',
    location: 'Tunis, Tunisia',
    summary:
      'Built an ERP, then rebuilt it later to fix the slowest paths.',
    highlights: [
      { figure: '313 → 1', label: 'queries per request (N+1 fix)' },
      { figure: 'up to 3.8×', label: 'faster with Redis caching' },
    ],
    points: [
      'In the later rebuild I removed an N+1 query and added Redis cache-aside.',
    ],
    stack: ['ASP.NET Core', 'Angular', 'Redis'],
    links: [{ kind: 'code', href: `${GITHUB}/material-management-system-aheadit` }],
  },
];

const education: Education[] = [
  {
    logo: 'insat',
    institution: 'INSAT, National Institute of Applied Science and Technology',
    program: 'Engineering Degree in Software Engineering',
    period: 'Sep 2025 – Jun 2028 (expected)',
  },
  {
    logo: 'iset',
    institution: 'ISET Charguia, Higher Institute of Technological Studies',
    program: 'B.Sc. Information Systems Development',
    period: 'Sep 2022 – Jul 2025',
    note: 'Valedictorian, ranked 1st all three years. GPA 17.3/20. Best Capstone.',
  },
];

const credentialGroups: CredentialGroup[] = [
  {
    label: 'NVIDIA Deep Learning Institute',
    logo: 'nvidia',
    kind: 'certification',
    items: [
      {
        name: 'Fundamentals of Deep Learning',
        issuer: 'NVIDIA DLI',
        date: 'Feb 2026',
        href: 'https://learn.nvidia.com/certificates?id=-XfHB90RSpGmuqZGW325SA',
      },
      {
        name: 'Building Agentic AI Applications with LLMs',
        issuer: 'NVIDIA DLI',
        date: 'Oct 2026',
        href: 'https://learn.nvidia.com/certificates?id=9AdYGEIrS4q8ZQ1dBLLvqw',
      },
    ],
  },
  {
    label: 'Anthropic Academy',
    logo: 'claude',
    kind: 'certification',
    items: [
      {
        name: 'Claude Code in Action',
        issuer: 'Anthropic',
        date: 'Oct 2026',
        href: 'https://academy.claude.com/verify/e165b0ded864bab318b4e88e9031ddab',
      },
      {
        name: 'Building with the Claude API',
        issuer: 'Anthropic',
        date: 'Oct 2026',
        href: 'https://academy.claude.com/verify/bdc85d90a6140470fcdccde587d9123b',
      },
      {
        name: 'Introduction to Model Context Protocol',
        issuer: 'Anthropic',
        date: 'Mar 2026',
        href: 'https://verify.skilljar.com/c/szotkfi7tw93',
      },
      {
        name: 'Model Context Protocol: Advanced Topics',
        issuer: 'Anthropic',
        date: 'Mar 2026',
        href: 'https://verify.skilljar.com/c/okzbkhem6tbr',
      },
    ],
  },
  {
    label: 'Honors and leadership',
    kind: 'honor',
    items: [
      {
        name: 'Valedictorian, ISET Charguia',
        logo: 'iset',
        issuer: 'Ranked 1st in all three years, GPA 17.3/20',
        date: '2022 – 2025',
      },
      {
        name: 'Best Capstone Project 2025',
        logo: 'iset',
        issuer: 'ISET Charguia, for TickIT, with Talel Turki',
        date: 'Jul 2025',
      },
      {
        name: 'Webmaster, IEEE AINS 4.0 organizing committee',
        logo: 'ieeecs',
        issuer: 'Listed on the committee page',
        date: 'Sep 2025 – Jun 2026',
        href: 'https://www.ai-national-summit.tech/organization-communittee',
      },
    ],
  },
];

const stack: StackGroup[] = [
  {
    label: '~/ai-llm',
    items: [
      { icon: 'siLanggraph', name: 'LangGraph' },
      { icon: 'siLangchain', name: 'LangChain' },
      { icon: 'rag', name: 'RAG' },
      { icon: 'pgvector', name: 'pgvector' },
      { icon: 'chromadb', name: 'ChromaDB' },
      { icon: 'siOllama', name: 'Ollama' },
      { icon: 'siModelcontextprotocol', name: 'MCP' },
      { icon: 'siClaudecode', name: 'Claude Code' },
    ],
  },
  {
    label: '~/web',
    items: [
      { icon: 'siNextdotjs', name: 'Next.js' },
      { icon: 'siReact', name: 'React' },
      { icon: 'siAngular', name: 'Angular' },
      { icon: 'siFastapi', name: 'FastAPI' },
      { icon: 'siNestjs', name: 'NestJS' },
      { icon: 'siSpringboot', name: 'Spring Boot' },
      { icon: 'siDotnet', name: 'ASP.NET Core' },
      { icon: 'siExpress', name: 'Express' },
      { icon: 'siGraphql', name: 'GraphQL' },
      { icon: 'websockets', name: 'WebSockets' },
    ],
  },
  {
    label: '~/data-devops',
    items: [
      { icon: 'siPostgresql', name: 'PostgreSQL' },
      { icon: 'siRedis', name: 'Redis' },
      { icon: 'siMongodb', name: 'MongoDB' },
      { icon: 'siMysql', name: 'MySQL' },
      { icon: 'siPrisma', name: 'Prisma' },
      { icon: 'siDocker', name: 'Docker' },
      { icon: 'siGitlab', name: 'GitLab CI/CD' },
      { icon: 'siGithubactions', name: 'GitHub Actions' },
    ],
  },
  {
    label: '~/languages',
    items: [
      { icon: 'siPython', name: 'Python' },
      { icon: 'siTypescript', name: 'TypeScript' },
      { icon: 'siJavascript', name: 'JavaScript' },
      { icon: 'java', name: 'Java' },
      { icon: 'siSharp', name: 'C#' },
      { icon: 'sql', name: 'SQL' },
    ],
  },
];

const certificationCount = credentialGroups
  .filter((group) => group.kind === 'certification')
  .reduce((total, group) => total + group.items.length, 0);

export const site = {
  name: 'Yassine Krichen',
  role: 'AI & Full-Stack Engineer',
  metaTitle:
    'Yassine Krichen | AI & Full-Stack Engineer: agentic RAG, LLM pipelines, Next.js',
  description:
    'AI and full-stack engineer in Tunis building agentic RAG systems, schema-validated LLM pipelines and production web apps. Four internships with measured results, public repositories, available for freelance projects.',
  heroLine:
    'Agentic RAG, LLM pipelines and production web apps, built end to end and measured.',
  heroFacts: [
    'Engineering cycle at INSAT, 2025 to 2028',
    'Valedictorian, ISET Charguia',
    'AI Engineer intern at ST2i, 2026',
  ],
  availability: 'Available for freelance',
  ogLine: 'Agentic RAG · LLM pipelines · Next.js · FastAPI',
  location: 'Tunis, Tunisia',

  // Contact. Phone is deliberately not published.
  email: 'krichenyassine22@gmail.com',
  linkedin: 'https://linkedin.com/in/krichenyassine',
  github: GITHUB,
  repo: `${GITHUB}/portfolio-site`,

  about: {
    heading: 'From the retrieval pipeline to the last pixel.',
    paragraphs: [
      'I’m an AI and full-stack engineer. I’m in the engineering cycle at INSAT in Tunis, after a B.Sc. at ISET Charguia where I graduated valedictorian, ranked first in all three years.',
      'Four internships so far, across AI, telecom, CRM and ERP work. At ST2i I built an agentic RAG platform on my own. At Sofrecom (Orange) I co-built TickIT, which was picked over earlier intern attempts and went to production.',
      'Outside school I take freelance projects for small businesses, including US-based ones, and I publish what I build. The repositories are public, and each README says how a number was measured and where it stops holding.',
    ],
  },

  education,

  services: [
    {
      label: '~/ai-pipelines',
      title: 'LLM Pipelines & Agentic RAG',
      description:
        'Retrieval, scoring and agent workflows with schema-validated outputs, citations and a human approval step. LangGraph, pgvector, FastAPI, MCP servers.',
    },
    {
      label: '~/full-stack',
      title: 'Full-Stack Web Apps',
      description:
        'End-to-end product development with a Next.js front end and a NestJS or FastAPI back end. From auth to deployment.',
    },
    {
      label: '~/backend',
      title: 'Backend APIs & System Design',
      description:
        'REST and GraphQL APIs, real-time systems over WebSockets, PostgreSQL + Redis architecture, Docker-ready from day one.',
    },
    {
      label: '~/sites',
      title: 'Landing Pages & Client Sites',
      description:
        'Fast, conversion-focused marketing sites. Clean design, strong performance, deployed and maintainable.',
    },
  ] satisfies Service[],

  experience,
  caseStudies,
  clientDeliveries,
  credentialGroups,
  stack,

  stats: [
    { value: experience.length, suffix: '', label: 'internships' },
    { value: PUBLIC_REPO_COUNT, suffix: '', label: 'public repositories' },
    { value: certificationCount, suffix: '', label: 'verified certifications' },
    { value: 3, suffix: '', label: 'years ranked 1st at ISET' },
  ] satisfies Stat[],

  /**
   * Real LinkedIn recommendations only. While this array is empty the
   * section does not render at all.
   */
  recommendations: [] as Recommendation[],

  contact: {
    heading: 'Let’s build something.',
    subline: 'Available for freelance projects. Response within 24h.',
  },
};

export const hasLink = (url: string): boolean =>
  url.length > 0 && !url.startsWith('<<');

/** "https://github.com/x" -> "github.com/x" for display. */
export const displayUrl = (url: string): string =>
  url.replace(/^https?:\/\//, '').replace(/\/$/, '');

export const getClientDelivery = (slug: string): ClientDelivery | undefined =>
  site.clientDeliveries.find((client) => client.slug === slug);

export const getCaseStudy = (slug: string): CaseStudy | undefined =>
  site.caseStudies.find((study) => study.slug === slug);
