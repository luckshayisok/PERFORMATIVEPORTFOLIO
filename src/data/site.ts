/* ============================================================
   SITE DATA
   Every indexed item carries a three-letter code and a numeric
   ID in the form  CODE MM-YY-NN.  These are part of the visual
   texture of the sheet, not decoration.
   ============================================================ */

export const profile = {
  name: 'Lakshya Maheshwari',
  location: 'Delhi, India',
  email: 'lakshyamaheshwari870@gmail.com',
  emailDisplay: 'LAKSHYAMAHESHWARI870@GMAIL.COM',
  phone: '+919354585287',
  phoneDisplay: '+91 93545 85287',
  github: 'https://github.com/luckshayisok',
  linkedin: 'https://www.linkedin.com/in/lakshya-maheshwari-b686131b3/',
  /** served from /public; replace the file to update the download */
  resume: '/Lakshya-Maheshwari-Resume.pdf',
  resumeName: 'Lakshya-Maheshwari-Resume.pdf',
  githubDisplay: 'github.com/luckshayisok',
  bio: [
    'I work full-stack on an AI-powered IT helpdesk platform, mostly on the language side: the NLU layer that decides what a request actually means, and the retrieval behind client bots, including a cascading knowledge-base and FAQ RAG fallback.',
    'Outside work it is mostly LLM projects: semantic search over company documents, a code copilot that chunks by function instead of by character count, and an interview coach that listens to you answer and grades it.',
  ],
  bioTail:
    'I care about the unglamorous parts: how text gets chunked, which embedding model fits, how fast an answer comes back, and how to stop a model from confidently making things up.',
} as const;

/* ---- the hero ----
   The stickers scattered over the name. Each one is draggable; `x` and `y`
   are where it starts, as a percentage of the hero, and `rot` its tilt.
   `shape` picks the die-cut; `tone` picks the sticker colour. */
import type { EmojiName } from '../components/Emoji/Emoji';

export type StickerTone = 'butter' | 'pink' | 'mint' | 'paper' | 'ink';
export type StickerShape = 'pill' | 'circle' | 'tag';

export const hero = {
  role: 'Software engineer building with LLMs',
  tagline: 'I build LLM systems that answer from real data.',
  intro:
    'Software engineer in Delhi building with LLMs: RAG pipelines, semantic search, conversational AI and voice agents that answer from real data instead of guessing.',
  stickers: [
    { text: 'RAG pipelines', icon: 'rag', art: '/stickers/rag-pipelines.webp', shape: 'pill', tone: 'butter', x: 50, y: 6, rot: -8 },
    { text: 'hallucinations down 40%', icon: 'hallucinate', art: '/stickers/hallucinations.webp', shape: 'circle', tone: 'pink', x: 70, y: 40, rot: 6 },
    { text: 'voice agents that talk back', shape: 'tag', tone: 'mint', x: 4, y: 80, rot: -4 },
    { text: 'Lakshya, grinning with a Diet Coke', icon: 'me-coke', art: '/stickers/hero.webp', iconOnly: true, shape: 'circle', tone: 'butter', x: 82, y: 8, rot: 12, big: true },
    { text: 'answers in under 350ms', shape: 'pill', tone: 'ink', x: 44, y: 76, rot: 3 },
    { text: 'runs on Diet Coke', icon: 'dietcoke', art: '/stickers/diet-coke.webp', shape: 'tag', tone: 'paper', x: 28, y: 4, rot: 9 },
  ] as {
    text: string;
    /** a custom emoji drawn on the sticker */
    icon?: EmojiName;
    /** a sticker image in public/stickers; replaces `icon` once the file exists */
    art?: string;
    /** show only the emoji; `text` becomes its label */
    iconOnly?: boolean;
    shape: StickerShape;
    tone: StickerTone;
    x: number;
    y: number;
    rot: number;
    big?: boolean;
  }[],
} as const;

/* ---- section names ---- */
export const chapters = {
  work: { no: 'Work', title: 'Stuff I made' },
  stack: { no: 'Toolkit', title: 'What I build with' },
  about: { no: 'About', title: 'Hi, I’m Lakshya' },
  contact: { no: 'Contact', title: 'Let’s build something' },
} as const;

/* ---- the job card in About ----
   Newest role first; keep it in step with the résumé. */
export const job = {
  title: 'Where I work',
  company: 'Team Computers',
  place: 'Noida, India',
  roles: [
    { title: 'Software Developer', dates: 'Jul 2026 to now' },
    { title: 'Full-Stack Developer Intern', dates: 'Jan to Jun 2026' },
  ],
} as const;

/* ---- the about stickers ----
   The parts of an LLM system I actually spend my time on. */
export const about = {
  tags: [
    'Chunking strategy',
    'Embedding models',
    'Vector search',
    'Prompt engineering',
    'Hallucinations',
    'Answer latency',
    'Intent detection',
  ],
} as const;

/* ---- the meme wall ----
   To add a meme image: drop the file in public/memes/ and add an entry with
   `src: '/memes/<file name>'` and an `alt` that describes the picture.
   Entries with `top` / `bottom` instead of `src` are drawn as text memes,
   so the wall still works before any images are added. */
export type Meme = {
  /** an image in public/memes, e.g. '/memes/rag.jpg' */
  src?: string;
  /** what the picture shows, for screen readers; needed with `src` */
  alt?: string;
  /** the image's pixel size, so its polaroid holds its shape while loading */
  width?: number;
  height?: number;
  /** text meme lines, used when there is no `src` */
  top?: string;
  bottom?: string;
  /** the handwritten note under the meme */
  caption: string;
};

export const memes: Meme[] = [
  {
    src: '/memes/cj-oye-chatgpt.webp',
    width: 426,
    height: 462,
    alt: 'CJ from GTA San Andreas grinning at a laptop, captioned "Oye ChatGPT".',
    caption: 'How every debugging session starts (via @CJ_Pumpfun)',
  },
  {
    src: '/memes/cj-cat-photo.webp',
    width: 374,
    height: 554,
    alt: 'CJ crouching on a sidewalk, carefully taking a phone photo of a kitten.',
    caption: 'When the model gets it right on the first try and you need proof',
  },
  {
    src: '/memes/cj-coke-thermos.webp',
    width: 362,
    height: 404,
    alt: 'CJ smiling as he pours a bottle of Coca-Cola into a red thermos.',
    caption: 'Packing for a long night of prompt tuning',
  },
  {
    src: '/memes/cj-office-coffee.webp',
    width: 366,
    height: 376,
    alt: 'CJ at an office desk with a lanyard, sipping iced coffee through a straw.',
    caption: 'Me while the embeddings finish indexing',
  },
  {
    src: '/memes/cj-750am.webp',
    width: 426,
    height: 306,
    alt: 'CJ jolting awake in bed next to an alarm clock showing 7:50 AM.',
    caption: 'When the demo is at 8 and the RAG still makes things up',
  },
  {
    src: '/memes/cj-bed-phone.webp',
    alt: 'CJ lying in bed, grinning at his phone.',
    width: 380,
    height: 526,
    caption: 'Me in bed at 2am, reading one more LLM paper',
  },
  {
    src: '/memes/cj-delay.webp',
    alt: 'CJ seen from behind on a subway platform under a sign that says DELAY.',
    width: 512,
    height: 560,
    caption: 'Waiting on a rate-limited API',
  },
];

/* ---- the mascot ----
   Cat stickers that stand in for Lakshya around the site. Until a file
   exists, each spot shows the drawn cartoon instead. */
export const mascot = {
  logo: '/stickers/logo.webp',
  about: '/stickers/about.webp',
  contact: '/stickers/contact.webp',
} as const;

export const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Toolkit', href: '#stack' },
  { label: 'Memes', href: '#memes' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;

import type { PlateKind } from '../lib/plot';

export type WorkLabel = 'CLIENT' | 'PERSONAL';

/** A benchmark drawn as a line chart: one main line against its baselines. */
export type Bench = {
  title: string;
  /** what the chart shows, for screen readers */
  alt: string;
  yLabel: string;
  xLabel: string;
  /** how it was measured, printed under the chart on the project page */
  note: string;
  /** measured points, drawn on a log2 axis */
  x: number[];
  /** gridlines, and the value at the top of the plot */
  ticks: number[];
  max: number;
  series: { name: string; values: number[]; main?: boolean }[];
};

export type WorkItem = {
  code: string;
  id: string;
  slug: string;
  label: WorkLabel;
  name: string;
  tagline: string;
  year: string;
  role: string;
  tags: string[];
  summary: string[];
  highlights: string[];
  stack: string[];
  /** Real links only. Client work has none — it is not mine to publish. */
  repo?: string;
  demo?: string;
  /** what the demo button says, when 'Live site' is not what it opens */
  demoLabel?: string;
  /** A real screenshot of the running project. Where there is no public
      build to photograph, the card falls back to the plate below. */
  shot?: {
    src: string;
    srcSet: string;
    webpSet: string;
    width: number;
    height: number;
    alt: string;
  };
  /** Measured results, drawn as a chart where the screenshot would go. */
  bench?: Bench;
  /** Which generator draws this project's plate when there is no shot, and
      the one number that cannot be counted from this file: commits in its
      public repository, read from the GitHub API on 2026-10-03. */
  plate: PlateKind;
  /** the emoji printed on the project's corner sticker */
  emoji: string;
  /** a custom emoji to use instead of `emoji` */
  icon?: EmojiName;
  /** a sticker image in public/stickers; replaces `icon` and `emoji` once the file exists */
  art?: string;
  /** an LLM sits at the core of it, so it gets the 'LLM inside' sticker */
  llm?: boolean;
  commits?: number;
};

export const work: WorkItem[] = [
  {
    code: 'VLM',
    id: 'VLM 12-26-11',
    slug: 'mini-vllm',
    art: '/stickers/diet-coke.webp',
    emoji: '⚡',
    llm: true,
    label: 'PERSONAL',
    name: 'mini-vLLM',
    tagline: 'An LLM inference server, written from scratch.',
    year: '2026',
    role: 'Author',
    tags: ['PyTorch', 'Triton', 'CUDA graphs', 'FastAPI'],
    summary: [
      'An inference server that answers 64 requests at once on a 4 GB laptop GPU, at 1,234 tokens per second. The model code, attention, KV cache, scheduler, sampler and API are about 1,700 lines of Python. Only PyTorch, the tokenizer and the weights are borrowed.',
      'Generating a token means reading every weight of the model from GPU memory. With one user, the GPU mostly waits on that memory. With 64 users in the same step, the weights are read once for all of them, so the whole design is about keeping as many requests in each step as memory allows.',
    ],
    highlights: [
      'At 32 requests at once, the median wait for a first token is 0.6 seconds. Served one at a time, it is 50.',
      'A paged KV cache in 16-token blocks wastes 1.4% of its memory, against 73% when every request reserves its maximum length.',
      'Continuous batching, a Triton attention kernel and CUDA graphs reach 4.3× the throughput of static batching on requests of mixed length.',
      'Greedy output matches Hugging Face transformers token for token on every code path, across 6 test prompts.',
      'The API is OpenAI-compatible, so the official client streams from it by changing only the base URL.',
    ],
    stack: ['Python', 'PyTorch', 'Triton', 'CUDA graphs', 'FastAPI'],
    repo: 'https://github.com/luckshayisok/mini-vllm',
    demo: 'https://luckshayisok.github.io/mini-vllm/',
    demoLabel: 'Interactive guide',
    /* rounded from results/bench_*.json in the repository */
    bench: {
      title: '62× the throughput of serving one request at a time',
      alt: 'Line chart of output tokens per second. mini-vLLM climbs from 66 with one request to 1,234 with 64 at once. A naive loop stays near 20 and transformers near 16.',
      yLabel: 'Output tokens per second',
      xLabel: 'Requests at once (log scale)',
      note: 'Qwen2.5-0.5B-Instruct in fp16 on an RTX 2050 Laptop GPU with 4 GB, 128 input and 64 output tokens per request. The naive loop and transformers baselines each handle one request at a time.',
      x: [1, 8, 32, 64],
      ticks: [0, 400, 800, 1200],
      max: 1300,
      series: [
        { name: 'mini-vLLM', values: [66, 413, 962, 1234], main: true },
        { name: 'naive loop', values: [19, 19, 20, 20] },
        { name: 'transformers', values: [15, 15, 15, 16] },
      ],
    },
    plate: 'strata',
    commits: 2,
  },
  {
    code: 'VRT',
    id: 'VRT 06-25-04',
    slug: 'veritas-rag',
    art: '/stickers/veritas-rag.webp',
    emoji: '🔎',
    icon: 'rag',
    llm: true,
    label: 'PERSONAL',
    name: 'Veritas-RAG',
    tagline: 'Semantic search over a company’s own documents.',
    year: '2025',
    role: 'Author',
    tags: ['Python', 'LangChain', 'FAISS', 'Gemini API'],
    summary: [
      "An enterprise knowledge intelligence suite: ask a question in plain language and get an answer drawn from the organisation's own material rather than from whatever the model happens to remember.",
      'Retrieval runs over a FAISS index built by a Sentence-Transformers embedding pipeline, and Gemini synthesises the answer from what comes back — so every claim is anchored to a document that actually exists.',
    ],
    highlights: [
      'Semantic retrieval across 500+ corporate assets, at 92% accuracy.',
      'Query latency under 350ms, through chunking strategy and tuned cosine-similarity search.',
      'A secure Gemini API integration whose prompt engineering cut hallucinations by 40%.',
    ],
    stack: [
      'Python',
      'LangChain',
      'FAISS',
      'Sentence-Transformers',
      'Gemini API',
    ],
    /* The GitHub repo of this name is empty — created, never pushed to — so
       there is nothing to link. Push the code and add `repo` here. */
    plate: 'weave',
  },
  {
    code: 'CPL',
    id: 'CPL 08-26-10',
    slug: 'code-copilot',
    art: '/stickers/code-copilot.webp',
    emoji: '🧠',
    icon: 'llm',
    llm: true,
    label: 'PERSONAL',
    name: 'Code Copilot',
    tagline: 'Ask a codebase questions, get answers from the real code.',
    year: '2026',
    role: 'Author',
    tags: ['RAG', 'tree-sitter', 'Chroma', 'Gemini Flash'],
    summary: [
      'Semantic search over codebases. Instead of splitting files every few hundred characters, a tree-sitter AST chunker cuts along function and class boundaries, so every chunk is a piece of code that makes sense on its own.',
      'Chunks are embedded with MiniLM and stored in Chroma; Gemini Flash writes the answer from the code that comes back, so it points at functions that actually exist.',
    ],
    highlights: [
      'AST-aware chunking with tree-sitter: a chunk is a whole function or class, never half of one.',
      'MiniLM embeddings in a Chroma store for semantic search over the repository.',
      'Gemini Flash answers from the retrieved code rather than from memory.',
    ],
    stack: ['Python', 'tree-sitter', 'MiniLM', 'Chroma', 'Gemini Flash'],
    plate: 'graph',
  },
  {
    code: 'PRP',
    id: 'PRP 09-26-05',
    slug: 'prepify',
    art: '/stickers/prepify.webp',
    emoji: '🎤',
    llm: true,
    label: 'PERSONAL',
    name: 'Prepify',
    tagline: 'An AI interview coach that talks back.',
    year: '2026',
    role: 'Author',
    tags: ['LLM grading', 'Voice AI', 'Next.js', 'Monaco'],
    summary: [
      'An interview coach with three rounds: timed MCQs generated for any topic and difficulty, a spoken voice interview, and a coding round in a Monaco editor.',
      'Answers are scored server-side with explanations and a per-topic weak-area breakdown. Voice transcripts are graded on communication, technical accuracy, STAR structure, confidence and filler words.',
    ],
    highlights: [
      'Three interview modes — MCQ, voice and coding — with questions personalised from your résumé.',
      'A Vapi voice agent runs technical, behavioural or mixed interviews and grades the transcript.',
      'Progress dashboard with XP, levels, streaks, badges and a leaderboard.',
    ],
    stack: ['Next.js', 'TypeScript', 'Vapi', 'Monaco Editor', 'Auth'],
    repo: 'https://github.com/luckshayisok/prepify',
    demo: 'https://prepify-chi.vercel.app',
    shot: {
      src: '/work/prepify-1600.jpg',
      srcSet: '/work/prepify-800.jpg 800w, /work/prepify-1600.jpg 1600w',
      webpSet: '/work/prepify-800.webp 800w, /work/prepify-1600.webp 1600w',
      width: 1600,
      height: 1000,
      alt: "Prepify's landing page: “Practice interviews until they feel easy.”",
    },
    plate: 'orbits',
    commits: 25,
  },
  {
    code: 'MED',
    id: 'MED 09-26-06',
    slug: 'medassist',
    art: '/stickers/medassist.webp',
    emoji: '💊',
    label: 'PERSONAL',
    name: 'MedAssist',
    tagline: 'Medication adherence for older adults.',
    year: '2026',
    role: 'Author',
    tags: ['Expo', 'React Native', 'Express', 'Prisma'],
    summary: [
      'A medication-adherence app aimed at older adults: an Expo / React Native app on the phone, an Express and PostgreSQL API on the server.',
      'The backend runs in an in-memory mode as well, so the whole thing can be brought up without provisioning a database first.',
    ],
    highlights: [
      'Expo Router app built with React Native Reusables and NativeWind.',
      'Express 5 + Prisma 7 API over PostgreSQL, with a no-database development mode.',
      'Architecture, schema and release plan documented in the repository.',
    ],
    stack: ['Expo', 'React Native', 'TypeScript', 'Express', 'Prisma', 'PostgreSQL'],
    repo: 'https://github.com/luckshayisok/medassist',
    plate: 'strata',
    commits: 12,
  },
  {
    code: 'GNX',
    id: 'GNX 04-26-07',
    slug: 'geonix',
    art: '/stickers/geonix.webp',
    emoji: '📍',
    label: 'PERSONAL',
    name: 'Geonix',
    tagline: 'Attendance and geofencing for a workforce.',
    year: '2026',
    role: 'Author',
    tags: ['React', 'TypeScript', 'Django REST', 'PostgreSQL'],
    summary: [
      'An employee attendance and geofencing system: a React dashboard for the web, with shared types, services and utilities factored out for a React Native client.',
      'Attendance is bound to location, so a check-in only counts inside the boundary it belongs to.',
    ],
    highlights: [
      'React + Vite dashboard for administering sites and attendance.',
      'Shared types and services split out so web and mobile stay in step.',
      'Geofenced check-in rather than honour-system attendance.',
    ],
    stack: ['React (Vite)', 'TypeScript', 'Redux Toolkit', 'Django REST', 'PostgreSQL'],
    repo: 'https://github.com/luckshayisok/GEONIX',
    demo: 'https://geonix-beta.vercel.app',
    shot: {
      src: '/work/geonix-1600.jpg',
      srcSet: '/work/geonix-800.jpg 800w, /work/geonix-1600.jpg 1600w',
      webpSet: '/work/geonix-800.webp 800w, /work/geonix-1600.webp 1600w',
      width: 1600,
      height: 1000,
      alt: "The Geonix sign-in screen, with the geofencing globe beside it.",
    },
    plate: 'graph',
    commits: 13,
  },
  {
    code: 'KZN',
    id: 'KZN 08-26-09',
    slug: 'kaizen',
    art: '/stickers/kaizen.webp',
    emoji: '🔥',
    label: 'PERSONAL',
    name: 'Kaizen',
    tagline: 'A daily productivity tracker.',
    year: '2026',
    role: 'Author',
    tags: ['Next.js', 'Prisma', 'Postgres', 'React'],
    summary: [
      'A daily productivity tracker built on Next.js, Prisma and Postgres.',
      'Contribution heatmap, streaks, and optimistic UI so a tick registers the instant you press it rather than after the round trip.',
    ],
    highlights: [
      'Contribution heatmap over daily activity.',
      'Streak tracking across habits.',
      'Optimistic UI on every mutation.',
    ],
    stack: ['Next.js', 'React', 'Prisma', 'PostgreSQL', 'TypeScript'],
    repo: 'https://github.com/luckshayisok/kaizen',
    demo: 'https://kaizen-theta-five.vercel.app',
    shot: {
      src: '/work/kaizen-1600.jpg',
      srcSet: '/work/kaizen-800.jpg 800w, /work/kaizen-1600.jpg 1600w',
      webpSet: '/work/kaizen-800.webp 800w, /work/kaizen-1600.webp 1600w',
      width: 1600,
      height: 1000,
      alt: "Kaizen's sign-in screen.",
    },
    plate: 'orbits',
    commits: 7,
  },
  {
    code: 'JOB',
    id: 'JOB 07-26-08',
    slug: 'job-monitor',
    art: '/stickers/job-monitor.webp',
    emoji: '📨',
    label: 'PERSONAL',
    name: 'Job Monitor',
    tagline: 'Watches Naukri, then applies from WhatsApp.',
    year: '2026',
    role: 'Author',
    tags: ['Python', 'Automation', 'SQLite', 'WhatsApp'],
    summary: [
      'Scrapes Naukri search results through a logged-in browser session, filters by skills, experience, location, remote or hybrid, blacklist, whitelist and recency, then pushes what survives to Telegram, Discord, email or WhatsApp.',
      'Every result is deduped against a local SQLite database, so the same job never arrives twice. Replying “apply 3” on WhatsApp submits a one-click application.',
    ],
    highlights: [
      'Session-based scraping — no password is ever stored.',
      'SQLite dedupe so a listing is only ever delivered once.',
      'Reply-to-apply over WhatsApp, driving the one-click application flow.',
    ],
    stack: ['Python', 'Browser automation', 'SQLite', 'Telegram', 'WhatsApp'],
    repo: 'https://github.com/luckshayisok/job_automation',
    plate: 'weave',
    commits: 1,
  },
];

export type StackRow = {
  code: string;
  id: string;
  title: string;
  colA: string[];
  colB: string[];
  from: string;
  to: string;
};

export const stack: StackRow[] = [
  {
    code: 'LLM',
    id: 'LLM 01-26-01',
    title: 'LLMs & RAG',
    colA: [
      'Retrieval-Augmented Generation',
      'LLM integration (Gemini API)',
      'Prompt engineering',
      'Semantic search',
    ],
    colB: ['Vector embeddings', 'Cosine similarity', 'Voice agents (Vapi)'],
    from: 'ASK',
    to: 'ANS',
  },
  {
    code: 'AIT',
    id: 'AIT 02-26-02',
    title: 'AI tooling',
    colA: ['LangChain', 'Sentence-Transformers', 'MiniLM', 'tree-sitter'],
    colB: ['FAISS', 'Chroma', 'NumPy', 'Pandas'],
    from: 'TXT',
    to: 'VEC',
  },
  {
    code: 'LNG',
    id: 'LNG 03-26-03',
    title: 'Languages',
    colA: ['Python', 'TypeScript', 'JavaScript'],
    colB: ['Java'],
    from: 'SRC',
    to: 'RUN',
  },
  {
    code: 'FRM',
    id: 'FRM 04-26-04',
    title: 'Frameworks',
    colA: ['React.js', 'Next.js', 'Node.js', 'Express.js'],
    colB: ['Django', 'Electron.js', 'Redux Toolkit'],
    from: 'API',
    to: 'APP',
  },
  {
    code: 'DAT',
    id: 'DAT 05-26-05',
    title: 'Databases',
    colA: ['PostgreSQL', 'SQL', 'Prisma'],
    colB: ['MongoDB', 'FAISS (Vector DB)'],
    from: 'ROW',
    to: 'IDX',
  },
  {
    code: 'DEV',
    id: 'DEV 06-26-06',
    title: 'Dev tools',
    colA: ['Git', 'GitHub', 'VS Code'],
    colB: ['Postman', 'CI/CD basics'],
    from: 'DIF',
    to: 'SHP',
  },
  {
    code: 'CRS',
    id: 'CRS 07-26-07',
    title: 'Coursework',
    colA: ['Data Structures & Algorithms', 'Operating Systems', 'DBMS'],
    colB: ['Computer Networks', 'OOP'],
    from: 'THY',
    to: 'USE',
  },
];




