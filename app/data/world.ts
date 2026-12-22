export interface GalleryPhoto {
  id: string
  src: string
  title: string
  caption: string
  category: 'Portraits' | 'Moments' | 'Studio'
}

export interface BookItem {
  id: string
  title: string
  author: string
  category: 'AI & Tech' | 'Mindset & Execution' | 'Business & Startups' | 'Philosophy'
  status: 'Reading' | 'Completed' | 'Up Next'
  progress: number
  rating: string
  accent: string
  quote: string
  takeaways: string[]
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

export interface TrackItem {
  id: string
  title: string
  artist: string
  vibe: string
  bpm: number
  loopReason: string
  duration: string
  youtubeSearchUrl: string
  spotifySearchUrl: string
  freqBase: number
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
  { id: '1', src: '/photo1.jpg', title: 'Portrait I', caption: 'Clean focus and builder mindset.', category: 'Portraits' },
  { id: '2', src: '/photo2.jpg', title: 'Portrait II', caption: 'Always shipping, always learning.', category: 'Portraits' },
  { id: '3', src: '/photo3.jpg', title: 'Golden Hour', caption: 'Stepping away from the terminal for a moment.', category: 'Moments' },
  { id: '4', src: '/photo4.jpg', title: 'Punjab Skies', caption: 'Home ground and clear perspectives.', category: 'Moments' },
  { id: '5', src: '/photo5.jpg', title: 'Late Afternoon', caption: 'Thinking through the next system architecture.', category: 'Studio' },
  { id: '6', src: '/photo6.jpg', title: 'Minimal Frame', caption: 'Less noise, sharper execution.', category: 'Portraits' },
  { id: '7', src: '/photo7.jpg', title: 'High-Res Capture', caption: 'Full clarity — pixel to product.', category: 'Studio' },
  { id: '8', src: '/photo8.jpg', title: 'Candid Moment', caption: 'Between sprints and late-night deployments.', category: 'Moments' },
  { id: '9', src: '/photo9.jpg', title: 'Square Shot', caption: 'Balanced frame, calm energy.', category: 'Portraits' },
  { id: '10', src: '/photo10.jpg', title: 'On The Move', caption: 'Exploring ideas beyond the screen.', category: 'Moments' },
  { id: '11', src: '/photo11.jpg', title: 'Studio Vibe', caption: 'Ready for the next big build.', category: 'Studio' },
]

export const favoriteSinger = {
  name: 'Arijit Singh & Karan Aujla (Code Mode Rotation)',
  subtitle: 'On endless repeat during 2 AM debugging & architecture sprints',
  bio: 'Melodic lo-fi Hindi/Punjabi vocals mixed with deep-focus beats keep flow state locked in when building AI agents, debugging FastAPI endpoints, or polishing Three.js shaders.',
  loopStats: [
    { label: 'Coding Mode', value: 'Lo-Fi + Punjabi' },
    { label: 'Peak Focus Time', value: '11 PM – 3 AM' },
    { label: 'Avg Session Loop', value: '4+ Hours' },
  ],
}

export const codingTracks: TrackItem[] = [
  {
    id: 'track-1',
    title: 'Midnight Flow (Lo-Fi Coding Loop)',
    artist: 'Arijit Singh · Slowed + Reverb Mix',
    vibe: 'Deep Focus',
    bpm: 78,
    duration: '04:12',
    loopReason: 'Smooth vocals without harsh drops — ideal for writing complex TypeScript & LangGraph state machines.',
    youtubeSearchUrl: 'https://www.youtube.com/results?search_query=arijit+singh+lofi+slowed+reverb+coding',
    spotifySearchUrl: 'https://open.spotify.com/search/arijit%20singh%20lofi',
    freqBase: 220,
  },
  {
    id: 'track-2',
    title: 'Late Night Shipping',
    artist: 'Karan Aujla · Instrumental & Bass',
    vibe: 'High Energy',
    bpm: 96,
    duration: '03:28',
    loopReason: 'High-momentum rhythm when pushing features fast before a Vercel production launch.',
    youtubeSearchUrl: 'https://www.youtube.com/results?search_query=karan+aujla+songs',
    spotifySearchUrl: 'https://open.spotify.com/search/karan%20aujla',
    freqBase: 246.94,
  },
  {
    id: 'track-3',
    title: 'Neural Drift (Synth Focus)',
    artist: 'AP Dhillon · Midnight Vibes',
    vibe: 'Atmospheric',
    bpm: 88,
    duration: '03:45',
    loopReason: 'Dreamy synth pads that pair cleanly with UI design, Tailwind styling, and Framer Motion tuning.',
    youtubeSearchUrl: 'https://www.youtube.com/results?search_query=ap+dhillon+chill+vibes',
    spotifySearchUrl: 'https://open.spotify.com/search/ap%20dhillon',
    freqBase: 196,
  },
  {
    id: 'track-4',
    title: 'Zero Distraction Rain & Piano',
    artist: 'Ambient Coding Radio',
    vibe: 'System Design',
    bpm: 70,
    duration: '05:04',
    loopReason: 'Pure instrumental texture for reading documentation, database schema design, and debugging.',
    youtubeSearchUrl: 'https://www.youtube.com/results?search_query=lofi+coding+beats+rain+piano',
    spotifySearchUrl: 'https://open.spotify.com/search/lofi%20coding%20beats',
    freqBase: 261.63,
  },
]

export const booksList: BookItem[] = [
  {
    id: 'atomic-habits',
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Mindset & Execution',
    status: 'Completed',
    progress: 100,
    rating: '5.0 / 5',
    accent: '#e63946',
    quote: 'You do not rise to the level of your goals. You fall to the level of your systems.',
    takeaways: [
      'Inspired the daily execution loops inside GrowthOS.',
      '1% daily compounding beats irregular bursts of motivation.',
      'Environment design removes friction from deep coding sessions.',
    ],
  },
  {
    id: 'zero-to-one',
    title: 'Zero to One',
    author: 'Peter Thiel',
    category: 'Business & Startups',
    status: 'Completed',
    progress: 100,
    rating: '4.9 / 5',
    accent: '#b5179e',
    quote: 'Competition is for losers; build 10x better products that create new value.',
    takeaways: [
      'Focus on building vertical AI products instead of generic wrappers.',
      'Distribution and user experience matter as much as the underlying model.',
      'Start small with a focused niche before scaling horizontally.',
    ],
  },
  {
    id: 'designing-data-intensive',
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    category: 'AI & Tech',
    status: 'Reading',
    progress: 68,
    rating: '5.0 / 5',
    accent: '#0ea5e9',
    quote: 'Reliability means continuing to work correctly, even when things go wrong.',
    takeaways: [
      'Shaped how I design deduplication pipelines and Celery + Redis queues.',
      'Idempotency and backpressure are essential in autonomous job scrapers.',
      'Understanding storage engines helps write faster PostgreSQL queries.',
    ],
  },
  {
    id: 'almanack-naval',
    title: 'The Almanack of Naval Ravikant',
    author: 'Eric Jorgenson',
    category: 'Philosophy',
    status: 'Completed',
    progress: 100,
    rating: '4.9 / 5',
    accent: '#10b981',
    quote: 'Code and media are permissionless leverage — they work for you while you sleep.',
    takeaways: [
      'Build reusable software systems and autonomous agents as compounding assets.',
      'Specific knowledge comes from genuine curiosity, not chasing trends.',
      'Clear thinking leads to clean architecture.',
    ],
  },
  {
    id: 'ai-engineering',
    title: 'AI Engineering',
    author: 'Chip Huyen',
    category: 'AI & Tech',
    status: 'Up Next',
    progress: 15,
    rating: '4.8 / 5',
    accent: '#f59e0b',
    quote: 'Evaluation is the backbone of reliable production AI systems.',
    takeaways: [
      'Structured LLM evaluation rubrics outperform gut-feel prompt tweaks.',
      'Latency, cost routing, and fallback models define real-world UX.',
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
    title: 'Why Chess, Lo-Fi Loops, and Side Projects Sharpen Engineering Instincts',
    excerpt:
      'Reflections on pattern recognition, deep work playlists, and building things you genuinely enjoy using.',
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
          'Put one reliable playlist on loop, silence non-urgent tabs, pick one concrete problem to solve, and ship it before closing the laptop.',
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
    title: 'Music on Endless Loop',
    emoji: '🎧',
    subtitle: 'Arijit Singh, Karan Aujla & Lo-Fi Beats',
    description:
      'Curating coding-only playlists that lock in focus during late-night builds without breaking concentration.',
    tags: ['Lo-Fi', 'Punjabi', 'Deep Focus'],
    href: '/music',
    hrefLabel: 'Open Music Loop →',
  },
  {
    id: 'reading-hobby',
    title: 'Reading Tech & Execution Books',
    emoji: '📚',
    subtitle: 'Systems, Startups & Philosophy',
    description:
      'Reading books that reshape how I architect software, design habits, and think about leverage.',
    tags: ['Architecture', 'Habits', 'Startups'],
    href: '/books',
    hrefLabel: 'Browse Bookshelf →',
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
    title: 'Capturing Moments & Visuals',
    emoji: '📸',
    subtitle: 'Full HD Frames & Visual Aesthetics',
    description:
      'Collecting candid shots, travel frames, and minimal compositions — showcased in full HD resolution.',
    tags: ['HD Gallery', 'Portraits', 'Moments'],
    href: '/gallery',
    hrefLabel: 'Open HD Gallery →',
  },
]
