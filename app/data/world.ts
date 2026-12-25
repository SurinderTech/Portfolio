export interface GalleryPhoto {
  id: string
  src: string
  title: string
  subtitle: string
  story: string
  date: string
  location: string
  outcome: string
  category: 'HACKATHONS' | 'BUILDER SHOOTS' | 'LIVE DEMOS'
  featured?: boolean
}

export interface BookStoryChapter {
  step: string
  heading: string
  summary: string
  metric: string
}

export interface BookItem {
  id:
    | 'atomic-habits'
    | 'the-5am-club'
    | 'subtle-art'
    | 'psychology-of-money'
    | 'zero-to-one'
    | 'do-epic-shit'
  title: string
  subtitle: string
  author: string
  coverImage: string
  category: string
  status: 'Completed' | 'Reading'
  rating: string
  accent: string
  spineColor: string
  quote: string
  howItChangedMe: string
  takeaways: string[]
  chapters: BookStoryChapter[]
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  date: string
  readTime: string
  tag: 'AGENTIC ARCHITECTURE' | 'SYSTEMS DESIGN' | 'FOUNDER NOTES'
  projectLink?: string
  sections: {
    heading: string
    body: string[]
    code?: string
  }[]
}

export interface SingerProfile {
  id: 'taylor' | 'ariana' | 'selena'
  name: string
  eraTitle: string
  vibe: string
  accent: string
  photos: string[]
  signatureTracks: string[]
  whyOnLoop: string
}

export interface MusicTrack {
  id: string
  title: string
  artist: string
  album: string
  previewUrl: string
  artwork: string
  durationMs: number
  vibe?: string
}

export interface GameItem {
  id: string
  title: string
  genre: string
  emoji: string
  status: string
  description: string
  accent: string
  playHref: string
  external?: boolean
  ctaLabel: string
}

export interface HobbyItem {
  id: string
  title: string
  emoji: string
  subtitle: string
  description: string
  tags: string[]
  href?: string
  hrefLabel?: string
}

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: 'innotech-hackathon',
    src: '/photo5.jpg',
    title: 'INNO-TECH 2025 · Science City Hackathon',
    subtitle: 'Pushpa Gujral Science City × IKGPTU',
    story:
      'Built & pitched live AI/software prototypes across a 48-hour sprint with teammates at Pushpa Gujral Science City.',
    date: 'MAR 2025',
    location: 'Kapurthala, Punjab',
    outcome: '48-Hour Sprint & Live Demo',
    category: 'HACKATHONS',
    featured: true,
  },
  {
    id: 'squad-celebration',
    src: '/photo6.jpg',
    title: 'Post-Hackathon Builder Crew',
    subtitle: 'Team Debrief & Next Product Roadmap',
    story:
      'Stepping out with the engineering squad after live tech demos — planning the next AI product iteration.',
    date: '2025',
    location: 'Punjab',
    outcome: 'Team Sprint Debrief',
    category: 'HACKATHONS',
  },
  {
    id: 'mountain-snow-summit',
    src: '/photo9.jpg',
    title: 'Himalayan Summit Reset',
    subtitle: 'Zero Screens · High Altitude Clarity',
    story:
      'Holding fresh summit snow after an intense shipping streak — disconnecting to sharpen long-term product focus.',
    date: 'WINTER',
    location: 'Himalayas',
    outcome: 'Summit Reset',
    category: 'BUILDER SHOOTS',
    featured: true,
  },
  {
    id: 'python-builder',
    src: '/photo2.jpg',
    title: 'Python Core Builder Mode',
    subtitle: 'Where FastAPI & Multi-Agent Graphs Start',
    story:
      'Wearing the Python tee behind my earliest automations, OCR grounding pipelines, and production FastAPI backends.',
    date: 'STUDIO',
    location: 'Punjab, India',
    outcome: 'AI Systems Origin',
    category: 'BUILDER SHOOTS',
  },
  {
    id: 'deep-reading',
    src: '/photo4.jpg',
    title: 'Offline Architecture & Reading',
    subtitle: 'Mental Models Before Code',
    story:
      'Reading Atomic Habits, The 5 AM Club, Psychology of Money, and Zero to One away from notifications.',
    date: 'MORNING ROUTINE',
    location: 'Study Desk',
    outcome: 'Deep Focus Session',
    category: 'BUILDER SHOOTS',
  },
  {
    id: 'himalayan-road',
    src: '/photo8.jpg',
    title: 'Mountain Pass Perspective',
    subtitle: 'Long-Horizon Thinking',
    story:
      'Clear mountain roads and breathing space between deploying GrowthOS and VedaAI milestones.',
    date: 'WINTER',
    location: 'Mountain Pass',
    outcome: 'Field Escape',
    category: 'LIVE DEMOS',
  },
  {
    id: 'music-groove',
    src: '/photo3.jpg',
    title: 'Coding Frequency Session',
    subtitle: 'Headphones On · Flow State Locked',
    story:
      'Taylor Swift, Ariana Grande, and Selena Gomez on loop during late-night UI engineering.',
    date: 'LATE NIGHT',
    location: 'Home Studio',
    outcome: 'Flow State',
    category: 'LIVE DEMOS',
  },
  {
    id: 'mirror-frame',
    src: '/photo7.jpg',
    title: 'Builder Day Check-In',
    subtitle: 'Campus → Product Launch',
    story:
      'Heading out for client syncs, college engineering labs, and product demos.',
    date: '2025',
    location: 'Punjab',
    outcome: 'Daily Ops',
    category: 'BUILDER SHOOTS',
  },
  {
    id: 'poolside-reset',
    src: '/photo11.jpg',
    title: 'Post-Launch Recovery Cycle',
    subtitle: 'Rest & Reset Between Sprints',
    story:
      'Twin cycles of intense focus and real recovery — keeping shipping stamina sustainable.',
    date: 'SUMMER',
    location: 'Outdoors',
    outcome: 'Sprint Recovery',
    category: 'LIVE DEMOS',
  },
]

export const favoriteSingers: SingerProfile[] = [
  {
    id: 'taylor',
    name: 'Taylor Swift',
    eraTitle: 'Midnights & 1989 · Synth-Pop Coding Loop',
    vibe: 'SYNTH-POP • STORYTELLING • 2 AM BUILD',
    accent: '#00E5FF',
    photos: ['/singers/taylor-1.jpg', '/singers/taylor-2.jpg', '/singers/taylor-3.jpg'],
    signatureTracks: ['Cruel Summer', 'Anti-Hero', 'Blank Space', 'Style'],
    whyOnLoop:
      'Unmatched storytelling and addictive synth momentum that keeps late-night LangGraph & React refactors flowing smoothly.',
  },
  {
    id: 'ariana',
    name: 'Ariana Grande',
    eraTitle: 'eternal sunshine · Crisp R&B Pop Focus',
    vibe: 'R&B POP • VOCAL LAYERS • UI POLISH',
    accent: '#3B82F6',
    photos: ['/singers/ariana-1.jpg', '/singers/ariana-2.jpg', '/singers/ariana-3.jpg'],
    signatureTracks: ['7 rings', "we can't be friends", 'positions', 'into you'],
    whyOnLoop:
      'Clean basslines and effortless vocal harmonies that keep UI design and Framer Motion tuning crisp and effortless.',
  },
  {
    id: 'selena',
    name: 'Selena Gomez',
    eraTitle: 'Rare & Calm Midnight Energy',
    vibe: 'ATMOSPHERIC • MELODIC • DEEP SYSTEMS',
    accent: '#10B981',
    photos: ['/singers/selena-1.jpg', '/singers/selena-2.jpg', '/singers/selena-3.jpg'],
    signatureTracks: ['Calm Down', 'Lose You to Love Me', 'Wolves', 'Same Old Love'],
    whyOnLoop:
      'Warm atmospheric pop ideal for reading docs, designing PostgreSQL schemas, and debugging production edge cases calmly.',
  },
]

export const defaultTracks: MusicTrack[] = [
  {
    id: '1468058171',
    title: 'Cruel Summer',
    artist: 'Taylor Swift',
    album: 'Lover',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/44/af/81/44af8168-9609-1b85-5048-ada08dceacf3/mzaf_1341699644335558812.plus.aac.p.m4a',
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/49/3d/ab/493dab54-f920-9043-6181-80993b8116c9/19UMGIM53909.rgb.jpg/600x600bb.jpg',
    durationMs: 178426,
    vibe: 'High Energy Code',
  },
  {
    id: '1649434293',
    title: 'Anti-Hero',
    artist: 'Taylor Swift',
    album: 'Midnights',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/1d/56/2a/1d562a07-dc5f-a9c0-1f36-2051a8c14eb7/mzaf_7214829135431340590.plus.aac.p.m4a',
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/3d/01/f2/3d01f2e5-5a08-835f-3d30-d031720b2b80/22UM1IM07364.rgb.jpg/600x600bb.jpg',
    durationMs: 200690,
    vibe: 'Midnight Loop',
  },
  {
    id: '1440933517',
    title: 'Blank Space',
    artist: 'Taylor Swift',
    album: '1989 (Deluxe Edition)',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/79/55/b1/7955b10c-6cb6-462a-861c-8e5cbcacfb76/mzaf_3395570742482345989.plus.aac.p.m4a',
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a7/98/d8/a798d867-344d-2bf2-fbfe-d2d1412dcef8/14UMDIM03793.rgb.jpg/600x600bb.jpg',
    durationMs: 231827,
    vibe: 'Shipping Sprint',
  },
  {
    id: '1450334168',
    title: '7 rings',
    artist: 'Ariana Grande',
    album: 'thank u, next',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d5/c8/f3/d5c8f31b-1c8f-93ed-e78b-8c0bce3e8b66/mzaf_14456154925680073521.plus.aac.p.m4a',
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/bb/69/07/bb6907de-8ad4-970b-3311-121320e1bf9c/19UMGIM03691.rgb.jpg/600x600bb.jpg',
    durationMs: 178631,
    vibe: 'Builder Confidence',
  },
  {
    id: '1725913689',
    title: "we can't be friends (wait for your love)",
    artist: 'Ariana Grande',
    album: 'eternal sunshine',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/63/f1/45/63f1452d-5087-18b1-4426-52cd1f10bc06/mzaf_5211000209678891014.plus.aac.p.m4a',
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/2e/88/88/2e8888ad-a0cf-eece-70a7-1ff81377a3ab/24UMGIM00198.rgb.jpg/600x600bb.jpg',
    durationMs: 228639,
    vibe: 'UI Polish Flow',
  },
  {
    id: '1640501238',
    title: 'Calm Down',
    artist: 'Rema & Selena Gomez',
    album: 'Calm Down - Single',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c3/c7/54/c3c754cd-6680-4818-9182-e08a719d59ba/mzaf_1190051474475595816.plus.aac.p.m4a',
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/ee/f1/dc/eef1dc82-f516-fd0f-581c-3f952a0e2243/22UMGIM92113.rgb.jpg/600x600bb.jpg',
    durationMs: 239318,
    vibe: 'Chill Debugging',
  },
  {
    id: '1534082256',
    title: 'Lose You to Love Me',
    artist: 'Selena Gomez',
    album: 'Rare',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/15/67/47/15674707-77a0-3040-6040-4aadd0c4b053/mzaf_10303854845569903456.plus.aac.p.m4a',
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/1f/da/4e/1fda4e7e-389f-a209-ebd6-7b78ddcbebbb/20UMGIM85030.rgb.jpg/600x600bb.jpg',
    durationMs: 219001,
    vibe: 'Deep Focus',
  },
]

export const booksList: BookItem[] = [
  {
    id: 'zero-to-one',
    title: 'Zero to One',
    subtitle: 'Notes on Startups, or How to Build the Future',
    author: 'Peter Thiel',
    coverImage: '/books/zero-to-one.jpg',
    category: 'Startups & Innovation',
    status: 'Completed',
    rating: '4.9 / 5',
    accent: '#00E5FF',
    spineColor: '#EA580C',
    quote:
      'Doing what someone else already knows how to do takes the world from 1 to n. Creating something new takes it from 0 to 1.',
    howItChangedMe:
      'Pushed me to engineer original AI-native platforms like GrowthOS, VedaAI, and Operator AI instead of generic wrappers.',
    takeaways: [
      'Go from 0 → 1 (vertical breakthrough) rather than 1 → n (copying competition).',
      'Engineer technology 10× better than legacy alternatives in a focused wedge first.',
      'Pair deep systems engineering with clear distribution.',
    ],
    chapters: [
      {
        step: 'AXIS 0 → 1',
        heading: 'Vertical Innovation vs Horizontal Copying',
        summary: 'Creating new capabilities compounds value; copying existing SaaS erodes margins.',
        metric: '10× Edge',
      },
      {
        step: 'SECRETS',
        heading: 'Build What Others Overlook',
        summary: 'Find technical bottlenecks everyone accepts as normal—like handwritten OCR grading—and automate them.',
        metric: 'Contrarian Truth',
      },
      {
        step: '7 QUESTIONS',
        heading: 'Engineering + Timing + Distribution',
        summary: 'Durable startups align technical breakthroughs with real-world urgency.',
        metric: 'Build + Ship',
      },
    ],
  },
  {
    id: 'atomic-habits',
    title: 'Atomic Habits',
    subtitle: 'Tiny Changes, Remarkable Results',
    author: 'James Clear',
    coverImage: '/books/atomic-habits.jpg',
    category: 'Systems & Habits',
    status: 'Completed',
    rating: '5.0 / 5',
    accent: '#F59E0B',
    spineColor: '#D97706',
    quote: 'You do not rise to the level of your goals. You fall to the level of your systems.',
    howItChangedMe:
      'Directly inspired the daily execution loops in GrowthOS and my #100DaysOfCode shipping streak.',
    takeaways: [
      '1% daily compounding produces 37.78× improvement over a single year.',
      'Design your environment so deep coding begins with zero friction.',
      'Identity-based habits outlast short-lived bursts of motivation.',
    ],
    chapters: [
      {
        step: 'LAW 01',
        heading: 'Cue — Frictionless Environment',
        summary: 'Keep your terminal, checklist, and focus track one click away.',
        metric: '1.01³⁶⁵ = 37.78×',
      },
      {
        step: 'LAW 02',
        heading: 'Craving — Identity Shift',
        summary: 'Act like a builder who ships production code daily.',
        metric: 'Identity > Goal',
      },
      {
        step: 'LAW 03',
        heading: 'Response — Two-Minute Entry',
        summary: 'Start any complex task with two minutes of focused execution.',
        metric: 'Start < 120s',
      },
      {
        step: 'LAW 04',
        heading: 'Reward — Never Miss Twice',
        summary: 'Protect consistency by rebounding immediately after any break.',
        metric: '#100DaysOfCode',
      },
    ],
  },
  {
    id: 'psychology-of-money',
    title: 'The Psychology of Money',
    subtitle: 'Timeless Lessons on Wealth, Greed, and Happiness',
    author: 'Morgan Housel',
    coverImage: '/books/psychology-of-money.jpg',
    category: 'Long-Term Thinking',
    status: 'Completed',
    rating: '5.0 / 5',
    accent: '#10B981',
    spineColor: '#059669',
    quote:
      'The highest form of wealth is the ability to wake up every morning and say, "I can do whatever I want today."',
    howItChangedMe:
      'Shaped how I architect software assets with room for error and optimize for long-term autonomy over short-term noise.',
    takeaways: [
      'Consistency and time beat short-term genius in compounding.',
      'True wealth is optionality and control over your calendar.',
      'Always engineer Room for Error into systems and plans.',
    ],
    chapters: [
      {
        step: 'PRINCIPLE 01',
        heading: 'Quiet Compounding',
        summary: 'Small consistent technical gains over years outperform flashy one-off sprints.',
        metric: 'Time × Consistency',
      },
      {
        step: 'PRINCIPLE 02',
        heading: 'Tail Events Drive Outcomes',
        summary: 'A few breakthrough products define an entire career—keep shipping.',
        metric: 'Power Law',
      },
      {
        step: 'PRINCIPLE 03',
        heading: 'Room for Error',
        summary: 'Resilient systems expect failure and recover cleanly.',
        metric: 'Zero Fragility',
      },
    ],
  },
  {
    id: 'do-epic-shit',
    title: 'Do Epic Shit',
    subtitle: 'Practical Reflections on Work, Mindset & Action',
    author: 'Ankur Warikoo',
    coverImage: '/books/do-epic-shit.png',
    category: 'Execution & Ownership',
    status: 'Completed',
    rating: '4.8 / 5',
    accent: '#EAB308',
    spineColor: '#CA8A04',
    quote:
      'Failure is not the opposite of success; it is the tuition you pay to learn faster than everyone else.',
    howItChangedMe:
      'Reinforced bias toward action—launching early prototypes, taking real user feedback, and iterating fearlessly.',
    takeaways: [
      'Action removes anxiety faster than over-planning.',
      'Own your mistakes publicly and turn them into engineering fuel.',
      'Consistency makes ordinary builders extraordinary.',
    ],
    chapters: [
      {
        step: 'MINDSET 01',
        heading: 'Bias Toward Action',
        summary: 'Ship the v1, put it in front of real users, and refine with telemetry.',
        metric: 'Ship > Wait',
      },
      {
        step: 'MINDSET 02',
        heading: 'Self-Awareness Loop',
        summary: 'Audit how you spend energy, attention, and late-night focus hours.',
        metric: 'Daily Audit',
      },
      {
        step: 'MINDSET 03',
        heading: 'Fail Fast, Compound Faster',
        summary: 'Every failed experiment sharpens judgment for the winning build.',
        metric: 'Iterate Daily',
      },
    ],
  },
  {
    id: 'subtle-art',
    title: 'The Subtle Art of Not Giving a F*ck',
    subtitle: 'A Counterintuitive Approach to Living a Good Life',
    author: 'Mark Manson',
    coverImage: '/books/subtle-art.jpg',
    category: 'Clarity & Focus',
    status: 'Completed',
    rating: '4.8 / 5',
    accent: '#F97316',
    spineColor: '#EA580C',
    quote: 'Who you are is defined by what you are willing to struggle for.',
    howItChangedMe:
      'Kept me focused on hard, meaningful engineering challenges instead of vanity noise.',
    takeaways: [
      'Attention is finite—invest it strictly in what matters.',
      'Action creates motivation ("Do Something" principle).',
      'Embrace debugging and iteration as part of the craft.',
    ],
    chapters: [
      {
        step: 'SHIFT 01',
        heading: 'Signal Over Noise',
        summary: 'Say no to trivial distractions so deep systems work thrives.',
        metric: 'Focus Filter',
      },
      {
        step: 'SHIFT 02',
        heading: 'The Do Something Principle',
        summary: 'Action → Inspiration → Momentum.',
        metric: 'Start Now',
      },
    ],
  },
  {
    id: 'the-5am-club',
    title: 'The 5 AM Club',
    subtitle: 'Own Your Morning. Elevate Your Life.',
    author: 'Robin Sharma',
    coverImage: '/books/the-5am-club.jpg',
    category: 'Discipline & Morning Victory',
    status: 'Completed',
    rating: '4.9 / 5',
    accent: '#3B82F6',
    spineColor: '#2563EB',
    quote: 'All change is hard at first, messy in the middle and gorgeous at the end.',
    howItChangedMe:
      'Gave structure to my early-morning study blocks and twin-cycle balance of sprint focus and recovery.',
    takeaways: [
      'The 20/20/20 Victory Hour builds unstoppable morning clarity.',
      'Balance Mindset, Heartset, Healthset, and Soulset.',
      'Pair intense build cycles with real recovery.',
    ],
    chapters: [
      {
        step: '5:00 – 5:20',
        heading: 'Move — Ignite Energy',
        summary: '20 minutes of movement before touching screens.',
        metric: '20 Min Move',
      },
      {
        step: '5:20 – 5:40',
        heading: 'Reflect — Plan Priorities',
        summary: 'Define the 1–2 high-leverage engineering wins for the day.',
        metric: '20 Min Plan',
      },
      {
        step: '5:40 – 6:00',
        heading: 'Grow — Deep Study',
        summary: 'Read architecture papers and systems engineering notes.',
        metric: '20 Min Study',
      },
    ],
  },
]

export const blogPosts: BlogPost[] = [
  {
    slug: 'eliminating-ocr-hallucinations-vedaai-visual-grounding',
    title: 'Eliminating OCR Hallucinations in Handwritten Grading with Visual Grounding',
    excerpt:
      'How VedaAI parses multi-column question papers into hierarchical graphs, grounds OCR bounding boxes, and maps out-of-order student answers back to original evidence.',
    date: 'DEC 2026',
    readTime: '5 MIN READ',
    tag: 'AGENTIC ARCHITECTURE',
    projectLink: 'https://veda-ai-assingment.vercel.app',
    sections: [
      {
        heading: 'Why Raw OCR Breaks on Student Answer Sheets',
        body: [
          'Students write answers out of order, cross out paragraphs, and span multiple columns. Feeding raw ungrounded text straight into an LLM leads to hallucinated rubric scores.',
          'VedaAI solves this by preserving exact spatial bounding boxes alongside a structured graph of question → sub-question dependencies.',
        ],
      },
      {
        heading: 'Graph Hierarchy + Evidence Navigation',
        body: [
          'Each extracted block retains normalized page coordinates so examiners can click any graded score and jump directly to the exact handwritten region on the scanned sheet.',
        ],
        code: `interface GroundedRegion {
  questionId: string
  page: number
  bbox: [number, number, number, number]
  ocrText: string
  confidence: number
}`,
      },
    ],
  },
  {
    slug: 'building-growthos-multi-agent-execution',
    title: 'Architecting GrowthOS: Real-Time State Sync, Leaderboards & AI Challenges',
    excerpt:
      'Inside the architecture of GrowthOS — combining timed CSE competitive assessments, skill leaderboards, and LangGraph agent workflows into one low-latency ecosystem.',
    date: 'DEC 2026',
    readTime: '4 MIN READ',
    tag: 'SYSTEMS DESIGN',
    projectLink: 'https://www.growthosai.tech',
    sections: [
      {
        heading: 'Turning Passive Study Into Active Execution',
        body: [
          'Most learning platforms show static videos with zero real-time feedback. GrowthOS pairs timed competitive coding & CSE quizzes with live leaderboards and AI agent challenges.',
        ],
      },
      {
        heading: 'Deterministic Agent Nodes with FastAPI + LangGraph',
        body: [
          'Separating planning, recommendation, and challenge evaluation into typed graph nodes keeps response latency predictable while persisting clean telemetry in PostgreSQL.',
        ],
        code: `interface ExecutionState {
  userId: string
  activeTrack: 'CSE' | 'AI' | 'FullStack'
  leaderboardRank: number
  nextChallengeId: string
}`,
      },
    ],
  },
  {
    slug: 'operator-ai-voice-to-crm-pipeline',
    title: 'Designing Operator AI: From Inbound Voice Call to HubSpot CRM & Calendar Lock',
    excerpt:
      'How we engineered an autonomous sales & operations agent with idempotent telephony webhooks, intent extraction, CRM retry queues, and double-booking prevention.',
    date: 'DEC 2026',
    readTime: '6 MIN READ',
    tag: 'AGENTIC ARCHITECTURE',
    projectLink: 'https://operator-ai-ten.vercel.app',
    sections: [
      {
        heading: 'Why Voice Agents Need Idempotent Tool Pipelines',
        body: [
          'An AI receptionist that sounds natural but double-books appointments or drops CRM updates fails in production.',
          'Operator AI separates speech understanding from deterministic tool execution: every HubSpot upsert and Google Calendar slot check runs behind strict conflict checks and durable retry workers.',
        ],
      },
    ],
  },
  {
    slug: 'late-night-coding-rituals-chess-and-music',
    title: 'Why Chess, Coding Frequency, and 100 Days of Code Compound Together',
    excerpt:
      'Lessons from balancing C++ STL foundations, blitz chess tactics, and late-night product shipping with Taylor Swift, Ariana Grande, and Selena Gomez on loop.',
    date: 'NOV 2026',
    readTime: '3 MIN READ',
    tag: 'FOUNDER NOTES',
    projectLink: 'https://interview-ai-n.vercel.app',
    sections: [
      {
        heading: 'Pattern Recognition Under Pressure',
        body: [
          'Blitz chess and production incident debugging reward the exact same habit: scan threats early, evaluate branches calmly, and execute cleanly.',
        ],
      },
    ],
  },
]

export const gamesList: GameItem[] = [
  {
    id: 'chess',
    title: 'Chess Arena',
    genre: 'STRATEGY • BOARD ENGINE',
    emoji: '♟️',
    status: 'Playable Live Here',
    description:
      'Challenge my built-in tactical AI bot or solve signature endgame combinations with legal move highlighting and tactile audio feedback.',
    accent: '#00E5FF',
    playHref: '/games/chess',
    ctaLabel: 'Launch Full Chess Arena →',
  },
  {
    id: 'lichess',
    title: 'Blitz Chess (Lichess)',
    genre: '3+2 / 5+0 COMPETITIVE',
    emoji: '⚡',
    status: 'Daily Warmup',
    description:
      'Fast tactical blitz games and puzzle streaks before diving into system design or debugging.',
    accent: '#3B82F6',
    playHref: 'https://lichess.org',
    external: true,
    ctaLabel: 'Open Lichess ↗',
  },
  {
    id: 'coding-puzzles',
    title: 'DSA & Logic Speedruns',
    genre: 'C++ STL • #100DAYSOFCODE',
    emoji: '🧩',
    status: 'LeetCode Grind',
    description:
      'Treating algorithmic puzzles like mini strategy games — trees, graphs, and dynamic programming.',
    accent: '#10B981',
    playHref: 'https://leetcode.com/u/surinderdigital',
    external: true,
    ctaLabel: 'View LeetCode ↗',
  },
]

export const hobbiesList: HobbyItem[] = [
  {
    id: 'coding',
    title: 'Late-Night AI & Product Coding',
    emoji: '💻',
    subtitle: 'Python · Next.js · FastAPI · Autonomous Agents',
    description:
      'Architecting multi-agent systems, OCR grounding pipelines, and interactive full-stack platforms.',
    tags: ['Next.js', 'FastAPI', 'LangGraph', 'Three.js'],
    href: '/#work',
    hrefLabel: 'Explore Shipped Work →',
  },
  {
    id: 'chess-hobby',
    title: 'Chess & Tactical Pattern Recognition',
    emoji: '♟️',
    subtitle: 'Mini-Bot Matches & Endgame Puzzles',
    description:
      'Playing blitz chess to sharpen calm calculation under time pressure.',
    tags: ['Strategy', 'Blitz', 'Tactics'],
    href: '/games/chess',
    hrefLabel: 'Play Chess Live →',
  },
  {
    id: 'music-hobby',
    title: 'Taylor, Ariana & Selena on Loop',
    emoji: '🎧',
    subtitle: 'Coding Frequency Vault & Playlist Builder',
    description:
      'Listening to Taylor Swift, Ariana Grande, and Selena Gomez on repeat — search any song and build your own playlist.',
    tags: ['Taylor Swift', 'Ariana Grande', 'Selena Gomez'],
    href: '/music',
    hrefLabel: 'Open Music Vault →',
  },
  {
    id: 'reading-hobby',
    title: 'Physical Library & Mental Models',
    emoji: '📚',
    subtitle: 'Zero to One · Atomic Habits · Psychology of Money · Do Epic Shit',
    description:
      'Applying systems thinking, 1% compounding, and 5 AM discipline to software and life.',
    tags: ['Visual Books', 'Habits', 'Startups'],
    href: '/books',
    hrefLabel: 'Open Visual Bookshelf →',
  },
]
