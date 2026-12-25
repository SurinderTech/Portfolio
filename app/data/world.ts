export interface GalleryPhoto {
  id: string
  src: string
  title: string
  subtitle: string
  story: string
  date: string
  location: string
  category: 'Hackathons & Tech' | 'Trips & Outdoors' | 'Builder Life'
  featured?: boolean
}

export interface BookStoryChapter {
  step: string
  heading: string
  summary: string
  metric: string
}

export interface BookItem {
  id: 'atomic-habits' | 'the-5am-club' | 'subtle-art' | 'psychology-of-money' | 'zero-to-one'
  title: string
  subtitle: string
  author: string
  category: string
  status: 'Completed' | 'Reading'
  progress: number
  rating: string
  accent: string
  gradient: string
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
  tag: 'AI Agents' | 'System Design' | 'Full-Stack' | 'Builder Notes'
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
    title: 'INNO-TECH 2025 · Hackathon & Science City',
    subtitle: 'Pushpa Gujral Science City × IKGPTU',
    story:
      'Two intense days of live demos, pitching prototypes, and debugging with teammates at Pushpa Gujral Science City (INNO-TECH 2025). Moments like these forged my love for shipping real products under tight deadlines.',
    date: 'March 18–19, 2025',
    location: 'Kapurthala, Punjab',
    category: 'Hackathons & Tech',
    featured: true,
  },
  {
    id: 'squad-celebration',
    src: '/photo6.jpg',
    title: 'Post-Sprint Squad Meetup',
    subtitle: 'Friends, Ideas & Celebration',
    story:
      'Stepping out with the crew after long build weeks and tech events — sharing stories, food, and planning the next ambitious project together.',
    date: 'Spring 2025',
    location: 'Punjab',
    category: 'Hackathons & Tech',
  },
  {
    id: 'mountain-snow-summit',
    src: '/photo9.jpg',
    title: 'Fresh Snow at the Summit',
    subtitle: 'Himalayan Escape · Cold Air, Clear Mind',
    story:
      'Holding fresh mountain snow high above the valley. Getting away from screens and climbing into the mountains always resets perspective and brings fresh product clarity.',
    date: 'Winter Trip',
    location: 'Himalayas',
    category: 'Trips & Outdoors',
    featured: true,
  },
  {
    id: 'himalayan-road',
    src: '/photo8.jpg',
    title: 'Open Road Through the Peaks',
    subtitle: 'Mountain Highway · Breathing Room',
    story:
      'Arms wide on a crisp mountain morning — reminding myself that life outside the terminal is just as important as the systems we build inside it.',
    date: 'Winter Trip',
    location: 'Mountain Pass',
    category: 'Trips & Outdoors',
  },
  {
    id: 'python-builder',
    src: '/photo2.jpg',
    title: 'Python Builder Mode',
    subtitle: 'Where AI Agents & FastAPI Begin',
    story:
      'Wearing the Python tee that started it all — from my earliest scripts and automations to building production FastAPI backends and autonomous AI agents.',
    date: 'Studio Moment',
    location: 'Punjab, India',
    category: 'Builder Life',
  },
  {
    id: 'deep-reading',
    src: '/photo4.jpg',
    title: 'Offline Study & Books',
    subtitle: 'Sharp Mindset Before Writing Code',
    story:
      'Flipping through pages away from notifications. Books like Atomic Habits, The 5 AM Club, and Zero to One sit behind every system I design.',
    date: 'Reading Routine',
    location: 'Study Room',
    category: 'Builder Life',
  },
  {
    id: 'poolside-reset',
    src: '/photo11.jpg',
    title: 'Summer Poolside Recharge',
    subtitle: 'Cooling Down After Shipping',
    story:
      'Taking a breather in the pool after shipping intense client milestones — resting well so the next sprint stays sharp.',
    date: 'Summer Break',
    location: 'Outdoors',
    category: 'Trips & Outdoors',
  },
  {
    id: 'music-groove',
    src: '/photo3.jpg',
    title: 'Headphones On, World Off',
    subtitle: 'Rhythm & Flow State',
    story:
      'Headphones locked in, music playing — whether celebrating traditions or looping Taylor Swift, Ariana Grande, and Selena Gomez during late-night builds.',
    date: 'Off-Screen Vibe',
    location: 'Home Studio',
    category: 'Builder Life',
  },
  {
    id: 'mirror-frame',
    src: '/photo7.jpg',
    title: 'Quiet Confidence',
    subtitle: 'Everyday Builder Snapshot',
    story:
      'A crisp candid frame before heading out for college, meetings, and another day of learning and building.',
    date: '2025',
    location: 'Punjab',
    category: 'Builder Life',
  },
  {
    id: 'red-jacket-1',
    src: '/photo1.jpg',
    title: 'Late-Evening Walk',
    subtitle: 'Red Jacket · Always Moving Forward',
    story:
      'Paused in the corridor between late-evening brainstorming sessions and coding sprints.',
    date: '2025',
    location: 'Campus',
    category: 'Builder Life',
  },
  {
    id: 'red-jacket-2',
    src: '/photo10.jpg',
    title: 'High Energy Mode',
    subtitle: 'Ready for the Next Launch',
    story:
      'Lighthearted energy after crossing another milestone off the roadmap.',
    date: '2025',
    location: 'Campus',
    category: 'Builder Life',
  },
]

export const favoriteSingers: SingerProfile[] = [
  {
    id: 'taylor',
    name: 'Taylor Swift',
    eraTitle: 'Eras · Storytelling & Midnights Loop',
    vibe: 'Synth-Pop · Storytelling · Late-Night Code',
    accent: '#e63946',
    photos: ['/singers/taylor-1.jpg', '/singers/taylor-2.jpg', '/singers/taylor-3.jpg'],
    signatureTracks: ['Cruel Summer', 'Anti-Hero', 'Blank Space', 'Style'],
    whyOnLoop:
      'Unmatched storytelling, addictive synth hooks, and bridge energy that keeps momentum alive at 2 AM while refactoring complex components.',
  },
  {
    id: 'ariana',
    name: 'Ariana Grande',
    eraTitle: 'Vocals · Eternal Sunshine & R&B Pop',
    vibe: 'Crisp Vocals · Smooth R&B · Flow State',
    accent: '#b5179e',
    photos: ['/singers/ariana-1.jpg', '/singers/ariana-2.jpg', '/singers/ariana-3.jpg'],
    signatureTracks: ['7 rings', "we can't be friends", 'positions', 'into you'],
    whyOnLoop:
      'Effortless vocal harmonies and sleek basslines that keep deep UI/UX design sessions feeling calm, confident, and fast.',
  },
  {
    id: 'selena',
    name: 'Selena Gomez',
    eraTitle: 'Dreamy Pop · Calm Midnight Energy',
    vibe: 'Atmospheric · Melodic · Focus Mode',
    accent: '#0ea5e9',
    photos: ['/singers/selena-1.jpg', '/singers/selena-2.jpg', '/singers/selena-3.jpg'],
    signatureTracks: ['Calm Down', 'Lose You to Love Me', 'Wolves', 'Same Old Love'],
    whyOnLoop:
      'Warm, mellow pop textures — perfect when reading docs, designing backend schemas, or debugging edge cases without stress.',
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
    id: 'atomic-habits',
    title: 'Atomic Habits',
    subtitle: 'Tiny Changes, Remarkable Results',
    author: 'James Clear',
    category: 'Systems & Habits',
    status: 'Completed',
    progress: 100,
    rating: '5.0 / 5',
    accent: '#f59e0b',
    gradient: 'from-amber-900/35 via-surface to-bg',
    quote: 'You do not rise to the level of your goals. You fall to the level of your systems.',
    howItChangedMe:
      'Directly inspired the daily execution loops inside GrowthOS and my habit of shipping at least one meaningful commit every single day.',
    takeaways: [
      '1% better every day compounds into 37.78× growth over a year.',
      'Make good habits obvious, attractive, easy, and satisfying.',
      'Build an environment where deep coding starts with zero friction.',
    ],
    chapters: [
      {
        step: 'LAW 01',
        heading: 'Cue — Design Your Environment',
        summary: 'Keep your code workspace, checklist, and focus playlist one click away so starting requires zero willpower.',
        metric: '1.01³⁶⁵ = 37.78×',
      },
      {
        step: 'LAW 02',
        heading: 'Craving — Identity-Based Habits',
        summary: 'Shift from "I want to build apps" to "I am a builder who ships every day."',
        metric: 'Identity > Outcome',
      },
      {
        step: 'LAW 03',
        heading: 'Response — The Two-Minute Rule',
        summary: 'Break intimidating architectures into a two-minute first step — once momentum starts, flow follows.',
        metric: 'Start < 120s',
      },
      {
        step: 'LAW 04',
        heading: 'Reward — Never Miss Twice',
        summary: 'Track streaks visually; if one day breaks, protect the system by rebounding immediately the next.',
        metric: 'Zero Double-Zero',
      },
    ],
  },
  {
    id: 'the-5am-club',
    title: 'The 5 AM Club',
    subtitle: 'Own Your Morning. Elevate Your Life.',
    author: 'Robin Sharma',
    category: 'Discipline & Focus',
    status: 'Completed',
    progress: 100,
    rating: '4.9 / 5',
    accent: '#ec4899',
    gradient: 'from-pink-900/30 via-surface to-bg',
    quote: 'All change is hard at first, messy in the middle and gorgeous at the end.',
    howItChangedMe:
      'Taught me to protect the quiet early-morning Victory Hour for deep learning and uninterrupted architecture before notifications begin.',
    takeaways: [
      'The 20/20/20 Rule turns the first hour of the morning into unbeatable momentum.',
      'Balance all 4 Interior Empires: Mindset, Heartset, Healthset, and Soulset.',
      'Elite performance relies on twin cycles of intense focus and deep recovery.',
    ],
    chapters: [
      {
        step: '5:00 – 5:20',
        heading: 'Move — Ignite Energy',
        summary: '20 minutes of intense movement to clear morning fog, drop cortisol, and release dopamine & BDNF before touching a screen.',
        metric: '20 Min Sweat',
      },
      {
        step: '5:20 – 5:40',
        heading: 'Reflect — Plan & Journal',
        summary: '20 minutes of quiet reflection, gratitude, and writing down the top 1–2 engineering priorities for the day.',
        metric: '20 Min Clarity',
      },
      {
        step: '5:40 – 6:00',
        heading: 'Grow — Read & Study',
        summary: '20 minutes reading engineering papers, books, or studying system architecture while the world sleeps.',
        metric: '20 Min Mastery',
      },
    ],
  },
  {
    id: 'subtle-art',
    title: 'The Subtle Art of Not Giving a F*ck',
    subtitle: 'A Counterintuitive Approach to Living a Good Life',
    author: 'Mark Manson',
    category: 'Clarity & Mindset',
    status: 'Completed',
    progress: 100,
    rating: '4.8 / 5',
    accent: '#f97316',
    gradient: 'from-orange-900/35 via-surface to-bg',
    quote: 'Who you are is defined by what you are willing to struggle for.',
    howItChangedMe:
      'Helped me stop chasing vanity metrics or perfectionism, and instead direct 100% of my energy toward hard engineering problems I truly care about.',
    takeaways: [
      'You have a limited budget of attention — spend it only on things that matter.',
      'Action creates inspiration, not the other way around ("Do Something" principle).',
      'True confidence comes from accepting flaws, shipping anyway, and iterating.',
    ],
    chapters: [
      {
        step: 'SHIFT 01',
        heading: 'Choose Your Struggles',
        summary: 'Every meaningful build comes with bugs and rejection; love the struggle of debugging and shipping.',
        metric: 'Signal > Noise',
      },
      {
        step: 'SHIFT 02',
        heading: 'The "Do Something" Principle',
        summary: 'Action → Inspiration → Motivation. Don’t wait to feel ready before building and launching.',
        metric: 'Ship First',
      },
      {
        step: 'SHIFT 03',
        heading: 'Rejection Makes You Stronger',
        summary: 'Saying no to distractions gives deep focus and your craft the room to compound.',
        metric: 'Focused Energy',
      },
    ],
  },
  {
    id: 'psychology-of-money',
    title: 'The Psychology of Money',
    subtitle: 'Timeless Lessons on Wealth, Greed, and Happiness',
    author: 'Morgan Housel',
    category: 'Wealth & Long-Term Thinking',
    status: 'Completed',
    progress: 100,
    rating: '5.0 / 5',
    accent: '#10b981',
    gradient: 'from-emerald-900/35 via-surface to-bg',
    quote: 'The highest form of wealth is the ability to wake up every morning and say, "I can do whatever I want today."',
    howItChangedMe:
      'Shaped how I think about building sustainable software assets, keeping room for error, and optimizing for long-term freedom over short-term hype.',
    takeaways: [
      'Behavior and patience matter far more than raw intelligence in compounding.',
      'Wealth is what you do NOT spend — freedom and optionality are the ultimate ROI.',
      'Always leave Room for Error in both financial plans and system engineering.',
    ],
    chapters: [
      {
        step: 'PRINCIPLE 01',
        heading: 'Confounding Compounding',
        summary: 'Shut up and wait — small consistent gains over long horizons beat flashy one-off wins every single time.',
        metric: 'Time × Consistency',
      },
      {
        step: 'PRINCIPLE 02',
        heading: 'Tail Events Drive Everything',
        summary: 'Out of 100 experiments or products, a handful of breakthrough projects define your whole trajectory.',
        metric: 'Power Law',
      },
      {
        step: 'PRINCIPLE 03',
        heading: 'Freedom Over Flash',
        summary: 'Control over your time and creative autonomy beats chasing external status symbols.',
        metric: 'True Wealth = Time',
      },
    ],
  },
  {
    id: 'zero-to-one',
    title: 'Zero to One',
    subtitle: 'Notes on Startups, or How to Build the Future',
    author: 'Peter Thiel',
    category: 'Startups & Innovation',
    status: 'Completed',
    progress: 100,
    rating: '4.9 / 5',
    accent: '#0ea5e9',
    gradient: 'from-sky-900/35 via-surface to-bg',
    quote: 'Doing what someone else already knows how to do takes the world from 1 to n. Creating something new takes it from 0 to 1.',
    howItChangedMe:
      'Pushed me to build original AI-native products like GrowthOS and Autonomous Job Agent instead of generic clones.',
    takeaways: [
      'Go from 0 → 1 (vertical breakthrough innovation), not 1 → n (copying competition).',
      'Build technology 10× better than existing alternatives in a focused niche first.',
      'Every durable product balances engineering mastery with clear distribution.',
    ],
    chapters: [
      {
        step: 'AXIS 0 → 1',
        heading: 'Vertical Progress vs Horizontal Copying',
        summary: 'Copying existing SaaS gives diminishing margins; inventing new workflows creates category ownership.',
        metric: '10× Better',
      },
      {
        step: 'SECRETS',
        heading: 'Find What Nobody Is Building Yet',
        summary: 'Ask: "What important truth do very few people agree with you on?" — build the answer.',
        metric: 'Contrarian Truth',
      },
      {
        step: '7 QUESTIONS',
        heading: 'Engineering + Timing + Distribution',
        summary: 'Great tech alone isn’t enough — align engineering edge, market timing, and durable distribution.',
        metric: 'Build + Distribute',
      },
    ],
  },
]

export const blogPosts: BlogPost[] = [
  {
    slug: 'building-growthos-multi-agent-execution',
    title: 'How I Built GrowthOS with LangGraph Multi-Agent Orchestration',
    excerpt:
      'Lessons from turning passive productivity lists into a real-time AI execution operating system using Next.js, FastAPI, PostgreSQL, and LangGraph.',
    date: 'Dec 2026',
    readTime: '5 min read',
    tag: 'AI Agents',
    projectLink: 'https://www.growthosai.tech',
    sections: [
      {
        heading: 'Why Passive To-Do Apps Fail Builders',
        body: [
          'Most developers do not struggle from lack of courses or bookmarks — they stall from decision fatigue and zero feedback loops.',
          'With GrowthOS, I wanted an environment where AI agents actively schedule, prioritize, and adapt tasks around real engineering velocity rather than acting as another passive note database.',
        ],
      },
      {
        heading: 'Separating Planning Agents from Execution Nodes',
        body: [
          'Using LangGraph allowed me to model each responsibility as an explicit state node: context retrieval, task decomposition, priority scoring, and schedule synthesis.',
          'Instead of one giant brittle prompt, smaller deterministic nodes with Pydantic-validated outputs made retries and observability drastically easier.',
        ],
        code: `// Pattern: typed state handoff between agents
interface ExecutionState {
  userGoal: string
  activeTasks: TaskNode[]
  nextAction: string
  confidence: number
}`,
      },
      {
        heading: 'Shipping Fast Without Sacrificing Reliability',
        body: [
          'Pairing a FastAPI backend with OpenRouter model routing lets us balance speed and reasoning quality per step, while keeping PostgreSQL as the single source of truth.',
        ],
      },
    ],
  },
  {
    slug: 'three-layer-deduplication-autonomous-job-agent',
    title: 'Designing 3-Layer Deduplication in an Autonomous Job Agent',
    excerpt:
      'How to prevent duplicate WhatsApp & Email job alerts when scraping dozens of feeds concurrently with Celery, Redis, and LLMs.',
    date: 'Dec 2026',
    readTime: '4 min read',
    tag: 'System Design',
    projectLink: 'https://autonomous-job-agent-omega.vercel.app',
    sections: [
      {
        heading: 'The Duplicate Alert Problem',
        body: [
          'Job boards repost identical roles with slightly changed URLs, tracking parameters, or company abbreviations. Sending the same alert twice immediately breaks user trust.',
        ],
      },
      {
        heading: 'Three Layers of Defense',
        body: [
          'Layer 1 normalizes canonical URLs and strips UTM query strings before hitting the database.',
          'Layer 2 computes fuzzy similarity (RapidFuzz) on normalized company + title pairs so cross-posted listings are caught in milliseconds.',
          'Layer 3 caches recent fingerprint hashes in Redis before queuing the 6-criterion LLM matcher in Celery — saving tokens and keeping WhatsApp notifications crisp.',
        ],
      },
    ],
  },
  {
    slug: 'realtime-webrtc-ai-avatars-interviewai',
    title: 'Engineering Real-Time AI Mock Interviews with Live Video Avatars',
    excerpt:
      'Inside InterviewAI: combining WebRTC video streams, adaptive follow-up questioning, and Three.js visuals in Next.js.',
    date: 'Nov 2026',
    readTime: '6 min read',
    tag: 'Full-Stack',
    projectLink: 'https://interview-ai-n.vercel.app',
    sections: [
      {
        heading: 'Beyond Text-Box Mock Interviews',
        body: [
          'Real interviews test communication under live visual presence, pacing, and follow-up pressure — not typing into a chat box.',
          'In InterviewAI, connecting Tavus live WebRTC video avatars made every follow-up question respond directly to what the candidate just explained.',
        ],
      },
      {
        heading: 'Keeping the UI Responsive at 60fps',
        body: [
          'Streaming video alongside interactive analytics requires careful separation between media layers and React state updates so animations never stutter during an interview.',
        ],
      },
    ],
  },
  {
    slug: 'late-night-coding-rituals-chess-and-music',
    title: 'Why Chess, Music Loops, and Side Projects Sharpen Engineering Instincts',
    excerpt:
      'Reflections on pattern recognition, Taylor Swift / Ariana / Selena playlists, and building things you genuinely enjoy using.',
    date: 'Nov 2026',
    readTime: '3 min read',
    tag: 'Builder Notes',
    sections: [
      {
        heading: 'Pattern Recognition Under Time Pressure',
        body: [
          'Playing quick 5-minute Blitz chess teaches the same instinct you need when debugging production incidents: scan threats first, calculate two moves ahead, and avoid tunnel vision.',
        ],
      },
      {
        heading: 'Protecting Deep Work Hours',
        body: [
          'Put your favourite playlist on loop, silence non-urgent tabs, pick one concrete problem to solve, and ship it before closing the laptop.',
        ],
      },
    ],
  },
]

export const gamesList: GameItem[] = [
  {
    id: 'chess',
    title: 'Chess Arena',
    genre: 'Strategy · Board Game',
    emoji: '♟️',
    status: 'Playable Live Here',
    description:
      'My go-to mental reset between coding sprints. Click to launch the full interactive Chess board right here — play against my built-in AI bot or pass-and-play with legal move validation, castling, en passant, and move history.',
    accent: '#e63946',
    playHref: '/games/chess',
    ctaLabel: 'Play Chess Now →',
  },
  {
    id: 'lichess',
    title: 'Blitz Chess (Lichess)',
    genre: '3+2 / 5+0 Competitive',
    emoji: '⚡',
    status: 'Daily Warmup',
    description:
      'Fast tactical blitz games and puzzle streaks before diving into system design or debugging.',
    accent: '#0ea5e9',
    playHref: 'https://lichess.org',
    external: true,
    ctaLabel: 'Open Lichess ↗',
  },
  {
    id: 'valorant',
    title: 'Tactical FPS / Co-op',
    genre: 'Team Strategy · Reflex',
    emoji: '🎯',
    status: 'Weekend Squad',
    description:
      'High-focus squad sessions with friends after shipping milestones — great for communication and quick reflexes.',
    accent: '#b5179e',
    playHref: '/games/chess',
    ctaLabel: 'Warmup in Chess →',
  },
  {
    id: 'coding-puzzles',
    title: 'DSA & Logic Speedruns',
    genre: 'Algorithms · Problem Solving',
    emoji: '🧩',
    status: 'LeetCode Grind',
    description:
      'Treating algorithmic puzzles like mini strategy games — trees, graphs, and dynamic programming.',
    accent: '#10b981',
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
      'Experimenting with multi-agent systems, automation pipelines, 3D web experiences, and turning wild ideas into live deployed apps.',
    tags: ['Next.js', 'FastAPI', 'LangGraph', 'Three.js'],
    href: '/#projects',
    hrefLabel: 'See Live Projects →',
  },
  {
    id: 'chess-hobby',
    title: 'Chess & Tactical Thinking',
    emoji: '♟️',
    subtitle: 'Openings, Endgames & Pattern Recognition',
    description:
      'Playing rapid & blitz chess to train calm calculation and spot patterns fast — both on the 64 squares and in code.',
    tags: ['Strategy', 'Blitz', 'Tactics'],
    href: '/games/chess',
    hrefLabel: 'Play Chess Here →',
  },
  {
    id: 'music-hobby',
    title: 'Taylor, Ariana & Selena on Loop',
    emoji: '🎧',
    subtitle: 'Live Song Search, Audio Player & Custom Playlists',
    description:
      'Listening to Taylor Swift, Ariana Grande, and Selena Gomez on repeat while building — search any song and build your own coding playlist right here.',
    tags: ['Taylor Swift', 'Ariana Grande', 'Selena Gomez'],
    href: '/music',
    hrefLabel: 'Open Music Studio →',
  },
  {
    id: 'reading-hobby',
    title: 'Visual Book Walkthroughs',
    emoji: '📚',
    subtitle: 'Atomic Habits · 5 AM Club · Psychology of Money · Zero to One',
    description:
      'Visual mental models and stories from the 5 books that shaped my mindset, morning discipline, wealth thinking, and product vision.',
    tags: ['Visual Stories', 'Mental Models', 'Habits'],
    href: '/books',
    hrefLabel: 'Explore Books Visually →',
  },
  {
    id: 'writing-hobby',
    title: 'Writing Engineering Blogs',
    emoji: '✍️',
    subtitle: 'Documenting Real Builds & Lessons',
    description:
      'Breaking down real architectures I built — from deduplication pipelines to multi-agent orchestration.',
    tags: ['AI Systems', 'Case Studies', 'Notes'],
    href: '/blogs',
    hrefLabel: 'Read Blogs →',
  },
  {
    id: 'photography-hobby',
    title: 'Hackathons, Trips & Life Stories',
    emoji: '📸',
    subtitle: 'Every Photo Speaks Its Story in Full HD',
    description:
      'INNO-TECH 2025 hackathon memories, Himalayan snow summits, and behind-the-scenes builder moments — each told with context in Full HD.',
    tags: ['Hackathons', 'Trips', 'HD Stories'],
    href: '/gallery',
    hrefLabel: 'Open Story Gallery →',
  },
]
