export type HostingPlatform = 'Firebase' | 'Vercel' | 'Render';

export type ProjectCategory =
  | 'Faith & Ministry'
  | 'Real Estate'
  | 'Media & Fun'
  | 'Business & Wellness'
  | 'Health & Fitness'
  | 'Events & Personal'
  | 'Recent Launch';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  url: string;
  repoUrl?: string;
  domainLabel: string;
  platform: HostingPlatform;
  category: ProjectCategory;
  previewImage: string;
  featured?: boolean;
  createdAt?: string;
  isAutoSynced?: boolean;
  coldStartNote?: string;
  highlights: string[];
  techStack: string[];
  accentGradient: string;
  badgeColor: string;
  iconKey:
    | 'music'
    | 'mic'
    | 'spa'
    | 'book'
    | 'sparkles'
    | 'dumbbell'
    | 'heart'
    | 'rocket'
    | 'guitar'
    | 'moon'
    | 'building';
}

export interface DeveloperProfile {
  brandName: string;
  fullName: string;
  role: string;
  location: string;
  headline: string;
  bio: string;
  email: string;
  githubUrl: string;
  availability: string;
  skills: { group: string; items: string[] }[];
}

export const PROFILE: DeveloperProfile = {
  brandName: 'onin.dev',
  fullName: 'Cemar (Onin)',
  role: 'Full-Stack Web, PWA & Mobile Developer',
  location: 'Canada',
  headline: 'Building practical, fast, and offline-ready web apps for real life.',
  bio: 'Developer & musician based in Canada — designing and shipping web, PWA, and mobile applications from church worship songbooks and faith companions to booking portals, media readers, and workout timers across Firebase, Vercel, and Render.',
  email: 'oninninoonin@gmail.com',
  githubUrl: 'https://github.com/codewat',
  availability: 'Open for freelance builds & web app collaborations',
  skills: [
    {
      group: 'Frontend & PWA',
      items: ['React', 'TypeScript', 'Next.js / Vite', 'Tailwind CSS', 'Angular', 'Offline-First IndexedDB'],
    },
    {
      group: 'Mobile & Cloud',
      items: ['Kotlin (Android)', 'Swift (iOS)', 'Firebase Firestore', 'Firebase Hosting', 'Vercel', 'Render'],
    },
    {
      group: 'Product Focus',
      items: ['Mobile-First UX', 'Church & Worship Tools', 'Booking & Business Sites', 'Interactive Media Apps'],
    },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'fretcraft-guitar-chords',
    title: 'FretCraft — Guitar Chord Shapes & Song Board',
    subtitle: 'Color-Coded Guitar Chord Explorer & Song Board',
    description:
      'Interactive guitar fretboard and chord voicing explorer featuring color-coded intervals (Root, 3rd, 5th, 7th/9th), CAGED/barre & triad suggestions, custom shape crafting, and a side-by-side Song Board.',
    url: 'https://guitarchord-eta.vercel.app',
    repoUrl: 'https://github.com/codewat/guitarchord',
    domainLabel: 'guitarchord-eta.vercel.app',
    platform: 'Vercel',
    category: 'Media & Fun',
    previewImage: '/previews/fretcraft-guitar-chords.png',
    featured: true,
    createdAt: '2026-12-07T05:44:28.118Z',
    highlights: [
      'Interactive 15-fret guitar neck with color-coded Root, 3rd, 5th, and 7th/9th interval dots',
      'Instant chord explorer across 12 root notes and 10 chord types (Maj, Min, 7, Maj7, m7, sus2/4, dim, aug, add9)',
      'Suggested Open, Barre / CAGED, and 3-Note Triad voicings plus custom fretboard shape crafting',
      'Built-in Song Board with side-by-side Play View, progression reordering, and one-click shape swapping',
    ],
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Vercel'],
    accentGradient: 'from-blue-500/25 via-indigo-500/10 to-slate-900',
    badgeColor: 'text-sky-300 bg-sky-500/15 border-sky-500/30',
    iconKey: 'guitar',
  },
  {
    id: 'takipsilim-folklore-game',
    title: 'Takipsilim — Philippine Folklore Mafia',
    subtitle: 'Multi-Device Social Deduction Party Game',
    description:
      'A spooky-comedic Filipino mythology Mafia & Werewolf party game featuring 10 folklore roles (Manananggal, Tiktik, Sigbin, Babaylan, Albularyo, Marites, Tikbalang) with multi-device rooms and smart AI bots.',
    url: 'https://takipsilim.onrender.com',
    repoUrl: 'https://github.com/codewat/takipsilim',
    domainLabel: 'takipsilim.onrender.com',
    platform: 'Render',
    category: 'Media & Fun',
    previewImage: '/previews/takipsilim-folklore-game.png',
    createdAt: '2026-12-03T05:35:13.857Z',
    coldStartNote: 'Hosted on Render free tier — first visit may take ~20 seconds to wake up.',
    highlights: [
      '10 Philippine folklore roles across Kampon ng Dilim, Taumbayan, and Mga Ligaw plus Afterlife Spirits',
      'Play solo against Filipino AI bots or host multi-device rooms with 4-letter codes & QR join',
      'Built-in Auto-Moderator guiding Night actions, Dawn reveals, Town Hall discussion, and Day Trials',
      'Illustrated tarot-style creature cards and interactive Field Guide for quick rules reference',
    ],
    techStack: ['Next.js', 'TypeScript', 'Socket.IO', 'Tailwind CSS', 'Render Cloud'],
    accentGradient: 'from-amber-500/25 via-rose-500/10 to-slate-900',
    badgeColor: 'text-fuchsia-300 bg-fuchsia-500/15 border-fuchsia-500/30',
    iconKey: 'moon',
  },
  {
    id: 'cemar-watin-realtor',
    title: 'Cemar Watin, REALTOR® | Toronto & GTA',
    subtitle: 'Toronto & GTA Real Estate & MLS® Portal',
    description:
      'Professional real estate platform for Cemar Watin, REALTOR® at HomeLife / Miracle Realty Ltd., Brokerage, featuring active TRREB MLS® listings across Toronto & the GTA, REALTOR.ca search, and a Canadian Mortgage Calculator.',
    url: 'https://realestatesite-beta.vercel.app',
    repoUrl: 'https://github.com/codewat/realestatesite',
    domainLabel: 'realestatesite-beta.vercel.app',
    platform: 'Vercel',
    category: 'Real Estate',
    previewImage: '/previews/cemar-watin-realtor.png',
    createdAt: '2026-11-23T18:30:04.627Z',
    highlights: [
      'Featured MLS® representation showcase with photo gallery and direct REALTOR.ca® links',
      'Filterable Toronto & GTA listings by location, property type, bedrooms, sale/lease, and CAD/USD currency',
      'Interactive Canadian Mortgage Calculator with purchase price, down payment, rate, and 25/30-yr amortization',
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    accentGradient: 'from-emerald-500/25 via-amber-500/10 to-slate-900',
    badgeColor: 'text-emerald-300 bg-emerald-500/15 border-emerald-500/30',
    iconKey: 'building',
  },
  {
    id: 'worshipdeck-songbook',
    title: 'WorshipDeck — Church Chords & Lyrics',
    subtitle: 'Offline-First Worship Songbook PWA',
    description:
      'Built for church worship teams to store PDF chord charts and lyric images directly on their devices for zero-internet stage use, with automatic Firestore cloud sync across bandmates.',
    url: 'https://songbook-70d57.web.app',
    repoUrl: 'https://github.com/codewat/songbook',
    domainLabel: 'songbook-70d57.web.app',
    platform: 'Firebase',
    category: 'Faith & Ministry',
    previewImage: '/previews/worshipdeck-songbook.png',
    createdAt: '2026-11-10T00:00:00.000Z',
    highlights: [
      'Default 1. Chords and 2. Lyrics folders plus custom folders & Sunday setlist playlists',
      'True offline PDF & image storage in IndexedDB with built-in PDF.js canvas viewer',
      'Stage Mode with dark-sheet invert, Keep Screen Awake, and pedal-friendly Prev/Next navigation',
      'Real-time cross-device updates powered by Cloud Firestore',
    ],
    techStack: ['React', 'TypeScript', 'Vite PWA', 'IndexedDB', 'PDF.js', 'Firebase Firestore'],
    accentGradient: 'from-amber-500/25 via-orange-500/10 to-slate-900',
    badgeColor: 'text-amber-300 bg-amber-500/15 border-amber-500/30',
    iconKey: 'music',
  },
  {
    id: 'catholic-holy-bible',
    title: 'Catholic Holy Bible | 73 Books & Prayers',
    subtitle: 'Complete Faith & Prayer Companion',
    description:
      'A comprehensive Catholic Bible web application featuring all 73 books (Douay-Rheims Version), Holy Rosary, Divine Mercy Chaplet, daily prayers, mood guidance, and Audio Bible.',
    url: 'https://bible-app-five-umber.vercel.app/',
    repoUrl: 'https://github.com/codewat/bible-app',
    domainLabel: 'bible-app-five-umber.vercel.app',
    platform: 'Vercel',
    category: 'Faith & Ministry',
    previewImage: '/previews/catholic-holy-bible.png',
    highlights: [
      'Full 73-book Catholic Canon in Douay-Rheims Version',
      'Guided Holy Rosary, Divine Mercy, and Daily Catholic Prayers',
      'Mood-based scripture guidance and Audio Bible playback',
    ],
    techStack: ['React', 'Next.js / Web', 'Audio Playback', 'Responsive UI', 'Vercel'],
    accentGradient: 'from-sky-500/25 via-indigo-500/10 to-slate-900',
    badgeColor: 'text-sky-300 bg-sky-500/15 border-sky-500/30',
    iconKey: 'book',
  },
  {
    id: 'charlene-massage-clinic',
    title: 'Charlene Agdan RMT | Massage Clinic',
    subtitle: 'Therapeutic Wellness & Appointment Portal',
    description:
      'Modern clinic website and appointment booking portal for Charlene Agdan RMT, presenting therapeutic massage treatments, wellness services, and easy client scheduling.',
    url: 'https://massage-clinic.vercel.app/',
    repoUrl: 'https://github.com/codewat/massage_clinic',
    domainLabel: 'massage-clinic.vercel.app',
    platform: 'Vercel',
    category: 'Business & Wellness',
    previewImage: '/previews/charlene-massage-clinic.png',
    highlights: [
      'Clean service showcase for personalized therapeutic massage sessions',
      'Streamlined clinic appointment & inquiry flow for clients',
      'Mobile-friendly layout tailored for local wellness bookings',
    ],
    techStack: ['React', 'Tailwind CSS', 'Firebase / Web', 'Vercel'],
    accentGradient: 'from-emerald-500/25 via-teal-500/10 to-slate-900',
    badgeColor: 'text-emerald-300 bg-emerald-500/15 border-emerald-500/30',
    iconKey: 'spa',
  },
  {
    id: 'kara-ok',
    title: 'Kara-OK (Party Karaoke)',
    subtitle: 'Dual-Phone Screen & Remote Karaoke System',
    description:
      'Dual-phone karaoke web app hosted on Render: use Phone 1 as the TV/lyrics screen with room QR code and Phone 2 as a remote song search, queue reservation, and player controller.',
    url: 'https://kara-ok.onrender.com',
    repoUrl: 'https://github.com/codewat/karaoke2',
    domainLabel: 'kara-ok.onrender.com',
    platform: 'Render',
    category: 'Media & Fun',
    previewImage: '/previews/kara-ok.png',
    coldStartNote: 'Hosted on Render free tier — first visit may take ~20 seconds to wake up.',
    highlights: [
      'Phone 1 Screen Mode: plays YouTube Karaoke video, displays lyrics & room QR code',
      'Phone 2 Remote Control: auto-karaoke search, song queue reservations & favorites',
      'Instant room code pairing over shared Wi-Fi for group sing-alongs',
    ],
    techStack: ['Full-Stack Web', 'Node.js / Web App', 'Render Cloud'],
    accentGradient: 'from-fuchsia-500/25 via-purple-500/10 to-slate-900',
    badgeColor: 'text-fuchsia-300 bg-fuchsia-500/15 border-fuchsia-500/30',
    iconKey: 'mic',
  },
  {
    id: 'mangaverse-reader',
    title: 'MangaVerse — Manga, Manhwa & Manhua',
    subtitle: 'High-Quality Comic & Chapter Reader',
    description:
      'Online reader for Manga, Manhwa, and Manhua featuring crisp chapter reading, personal bookmarks, reading history, and cross-device sync.',
    url: 'https://mangaapp-eta.vercel.app/',
    repoUrl: 'https://github.com/codewat/manga_app',
    domainLabel: 'mangaapp-eta.vercel.app',
    platform: 'Vercel',
    category: 'Media & Fun',
    previewImage: '/previews/mangaverse-reader.png',
    highlights: [
      'Smooth high-resolution vertical & page reader for Manga, Manhwa, and Manhua',
      'Library bookmarks, chapter reading history, and cross-device sync',
      'Fast search and discovery across series',
    ],
    techStack: ['React', 'TypeScript', 'Cloud Sync', 'Tailwind CSS', 'Vercel'],
    accentGradient: 'from-rose-500/25 via-pink-500/10 to-slate-900',
    badgeColor: 'text-rose-300 bg-rose-500/15 border-rose-500/30',
    iconKey: 'sparkles',
  },
  {
    id: 'workoutwork-timer',
    title: 'Workoutwork — Routine & Rest Timer',
    subtitle: 'Gym Workout Builder & Interval Timer',
    description:
      'A fast, distraction-free workout routine builder and interval rest timer designed for smooth gym sessions and consistent set tracking.',
    url: 'https://workout-mocha-zeta.vercel.app/',
    repoUrl: 'https://github.com/codewat/workout',
    domainLabel: 'workout-mocha-zeta.vercel.app',
    platform: 'Vercel',
    category: 'Health & Fitness',
    previewImage: '/previews/workoutwork-timer.png',
    highlights: [
      'Customizable workout routines with clean exercise & set flow',
      'Built-in interval rest timer to keep gym pacing tight',
      'Instant-loading mobile interface built for one-handed gym use',
    ],
    techStack: ['React', 'TypeScript', 'Web Audio / Timers', 'Vercel'],
    accentGradient: 'from-cyan-500/25 via-blue-500/10 to-slate-900',
    badgeColor: 'text-cyan-300 bg-cyan-500/15 border-cyan-500/30',
    iconKey: 'dumbbell',
  },
  {
    id: 'baby-shower-celebration',
    title: 'Baby Shower Celebration | Charlene & Onin',
    subtitle: 'Event Invitation, RSVP & Gift Registry',
    description:
      'Custom event celebration website for Charlene and Onin featuring interactive invitation details, guest RSVP management, and Amazon Baby Registry links.',
    url: 'https://babyshower-iota-lime.vercel.app/',
    repoUrl: 'https://github.com/codewat/babyshower',
    domainLabel: 'babyshower-iota-lime.vercel.app',
    platform: 'Vercel',
    category: 'Events & Personal',
    previewImage: '/previews/baby-shower-celebration.png',
    highlights: [
      'Bespoke invitation experience with warm visual storytelling',
      'Online guest RSVP workflow and event schedule details',
      'Integrated registry links for family & friends',
    ],
    techStack: ['React', 'Tailwind CSS', 'Interactive RSVP', 'Vercel'],
    accentGradient: 'from-violet-500/25 via-indigo-500/10 to-slate-900',
    badgeColor: 'text-violet-300 bg-violet-500/15 border-violet-500/30',
    iconKey: 'heart',
  },
];
