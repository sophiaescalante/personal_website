// ✦ Everything on the site lives in this file. Edit text here; you shouldn't
//   need to touch the components. Anything in [BRACKETS] or marked TODO is a
//   placeholder for you to fill in.

export const PROFILE = {
  name: "Sophia Escalante",
  shortName: "Sophia",
  location: "Ithaca, NY",
  nextStop: "Edinburgh '27",
  email: "sae85@cornell.edu",
  linkedin: "https://www.linkedin.com/in/sophia-escalante/",
  github: "https://github.com/sophiaescalante",
  resume: "/Sophia_Escalante_Resume.pdf",
  photo: "/images/sophia-beach.jpg",
  photoCaption: "hola hola hola :)",
  blurb:
    "Information Science at Cornell. I turn messy data and real user problems into products people want to use, and I'm usually under a barbell when I'm not.",
  roles: [
    "future PM @ Intuit",
    "data engineer",
    "powerlifter",
    "bilingual (EN/ES)",
    "challenge course facilitator",
    "foodie",
  ],
  lookingFor: "[What I'm looking for right now: e.g. coffee chats about product, data roles for summer 2028, Edinburgh recs]",
};

// The five apps on the desktop. `id` is also the link: yoursite.com/#/hobbies
export const APPS = [
  { id: "experience", name: "experience", file: "experience.app", icon: "/icons/experience.svg" },
  { id: "academics", name: "academics", file: "academics.app", icon: "/icons/academics.svg" },
  { id: "about", name: "about me", file: "about_me.app", icon: "/icons/about.svg" },
  { id: "hobbies", name: "hobbies", file: "hobbies.app", icon: "/icons/hobbies.svg" },
  { id: "fun", name: "fun", file: "fun.app", icon: "/icons/fun.svg" },
];

/* ───────────────────────── EXPERIENCE ───────────────────────── */

export const WORK = [
  {
    role: "Product Management Intern (incoming)",
    org: "Intuit",
    place: "Mountain View, CA",
    dates: "Summer 2027",
    tint: "pink",
    points: ["Joining the PM internship program in summer 2027 ✦", "[What team / what you're excited to build]"],
  },
  {
    role: "Data Engineer Intern",
    org: "Cornell Research Administration Information Services",
    place: "Ithaca, NY · Hybrid",
    dates: "Jun – Sep 2026",
    tint: "beige",
    points: [
      "Migrated an ETL pipeline (Kuali + Workday) processing 4M+ rows from MySQL to Redshift for a university-wide expense dashboard.",
      "Rebuilt CTE-heavy logic as stored procedures to enable parallelization, targeting ~3x faster dashboard loads.",
      "Verified migration integrity with pandas and documented the final schema in a data dictionary.",
    ],
  },
  {
    role: "Student Coordinator & Challenge Course Facilitator",
    org: "Cornell Outdoor Education · Team & Leadership Center",
    place: "Ithaca, NY",
    dates: "Apr 2024 – Present",
    tint: "butter",
    points: [
      "Mined client data back to 2006 to find lapsed segments; re-engagement won back 10 clients (~$4,500).",
      "Redesigned the feedback + staff-interest workflow, raising applicant capture 20%.",
      "Facilitate programs for 100+ clients across 40+ orgs: 99% satisfaction, 90% return rate.",
    ],
  },
  {
    role: "Front of House",
    org: "Panera Bread",
    place: "Ithaca, NY",
    dates: "[dates]",
    tint: "mint",
    points: ["[Two years on the register and the floor: what it taught you about customers]"],
  },
];

export const SKILLS = {
  tools: ["Python", "R", "SQL", "Java", "JavaScript", "HTML/CSS", "pandas", "scikit-learn", "Tableau", "Power BI", "Figma", "Notion", "Git"],
  languages: ["English (native)", "Spanish (native)", "French (elementary)"],
};

/* ───────────────────────── ACADEMICS ───────────────────────── */

export const PROJECTS = [
  {
    name: "Crossfade",
    tagline: "Context-aware music recommendations",
    description:
      "Ran 12 contextual interviews and a 4-day diary study (43+ entries), found five drivers of how students pick music, then designed a calendar-aware recommender in Figma.",
    tags: ["UX research", "Figma", "Product"],
    link: "", // TODO: case study or Figma link
    status: "done",
  },
  {
    name: "Airfare Analysis",
    tagline: "30 years of U.S. airfares, inflation-adjusted",
    description:
      "Analyzed 245K rows of airfare + CPI data (1993–2024). Real fares fell ~39% since 1993 (R² = 0.77) even though nominal prices look like they rose.",
    tags: ["pandas", "scikit-learn", "SQL"],
    link: "", // TODO: GitHub repo link
    status: "done",
  },
  {
    name: "Listening Log",
    tagline: "A music journal for your listening history",
    description: "A zoomable timeline of my listening history: genre maps, loops, and notes tagged to moments in time.",
    tags: ["Python", "JavaScript", "API"],
    link: "",
    status: "building",
  },
  {
    name: "This website!",
    tagline: "sophia.os, built in React",
    description: "The site you're on: React + Vite, real 3D letters in Three.js, a hand-drawn SVG mini-me, and a lot of pink.",
    tags: ["React", "Three.js", "SVG"],
    link: "",
    status: "building",
  },
];

export const SCHOOL = {
  school: "Cornell University",
  degree: "B.S. Information Science · Data Science concentration",
  minor: "Minor in Business (SC Johnson College of Business)",
  dates: "Aug 2024 – May 2028",
  coursework: [
    "Data Science & Visualization",
    "Probability & Statistics",
    "Causal Inference",
    "Linear Algebra",
    "Object-Oriented Programming",
    "Qualitative Research & Design",
    "Accounting & Finance",
    "Project Management",
  ],
  thisSemester: ["Networks", "Business Intelligence Systems", "Sports Analytics in Practice", "Communication & Technology", "Causal Inference"],
  abroad: {
    school: "University of Edinburgh",
    dates: "Spring 2027 · visiting student",
    note: "[What you're taking / most excited for]",
  },
};

export const CAMPUS = [
  {
    role: "Director of Operations",
    org: "Project Level the Field · Cornell Chapter",
    dates: "Aug 2024 – Present",
    blurb: "Grew our partner network to 6 schools and connected 50+ students with mentors.",
    tint: "pink",
  },
  {
    role: "Communications Chair",
    org: "Cornell Barbell Club",
    dates: "Sep 2025 – Present",
    blurb: "Run @cornell_barbell_club, spotlight athletes, and lead brand outreach for sponsorships.",
    tint: "butter",
  },
  {
    role: "[ROLE]",
    org: "[Another org: CTLC, a hackathon, ...]",
    dates: "[dates]",
    blurb: "[One line on what you do there]",
    tint: "sky",
  },
];

/* ───────────────────────── ABOUT ───────────────────────── */

export const ABOUT = {
  story: [
    "[Where I come from: growing up in Ithaca, speaking English and Spanish at home, ...]",
    "[Why product + data: the moment it clicked for you]",
    "[What I'm like on a team / what people come to you for]",
  ],
  facts: [
    "I've been powerlifting for 5+ years and compete with USAPL.",
    "I grew up speaking English and Spanish, and I'm working on my French.",
    "I've led 100+ team-building programs as a challenge course facilitator (yes, the ropes course kind).",
    "I'm studying abroad in Edinburgh in spring 2027.",
    "[A weird or wonderful fact about you]",
  ],
};

/* ───────────────────────── HOBBIES: LIFTING ───────────────────────── */

export const LIFTING = {
  // Banner across the top. TODO: add every meet you've done.
  // (Your plaque says 2026 Ivy League Cup and your résumé says 2025, so check the year!)
  meets: [
    "USAPL Ivy League Cup · [YEAR] · 2nd place women's DOTS",
    "USAPL Ivy League Cup · [YEAR] · 1st Women's 65 kg",
    "NY State · 2025 · Top 5 Female Raw Teen",
    "[MEET NAME] · [YEAR] · [RESULT]",
  ],
  // Your best lifts in kg (lbs + total are worked out for you). null = shows [__]
  prs: { S: null, B: null, D: null },
  bestDots: "392.18",
  bestDotsNote: "Women's DOTS · Ivy League Cup",
  photos: [
    { src: "/images/meet/deadlift-setup.jpg", cap: "deadlift setup", alt: "Sophia setting up for a deadlift" },
    { src: "/images/meet/medal-plaque.jpg", cap: "hardware!", alt: "Sophia holding her medal and 2nd place plaque" },
    { src: "/images/meet/squat-bottom.jpg", cap: "squat depth", alt: "Sophia at the bottom of a squat" },
    { src: "/images/meet/celebrate-arms-up.jpg", cap: "we did it!!", alt: "Sophia celebrating with both arms up" },
    { src: "/images/meet/chalk-up.jpg", cap: "chalk up", alt: "Sophia chalking up before an attempt" },
    { src: "/images/meet/team-smiles.jpg", cap: "the team", alt: "Sophia smiling with teammates" },
    { src: "/images/meet/squat-unrack.jpg", cap: "walking it out", alt: "Sophia unracking a squat" },
    { src: "/images/meet/wraps-laugh.jpg", cap: "wraps on", alt: "Sophia putting on wrist wraps, laughing" },
    { src: "/images/meet/walkout.jpg", cap: "focus mode", alt: "Sophia walking to the platform" },
    { src: "/images/meet/celebrate-side.jpg", cap: "pure joy", alt: "Sophia celebrating after a lift" },
    { src: "/images/meet/deadlift-setup-2.jpg", cap: "second pull", alt: "Sophia stepping up to the bar" },
    { src: "/images/meet/wraps-hype.jpg", cap: "one more", alt: "Sophia hyped up in her wrist wraps" },
  ],
  // The barbell timeline: each year loads a heavier plate.
  timeline: [
    { year: "2022", note: "[where it all started]" },
    { year: "2023", note: "[milestone]" },
    { year: "2024", note: "[milestone]" },
    { year: "2025", note: "Top 5 in NY State · Female Raw Teen" },
    { year: "2026", note: "Ivy League Cup · 2nd place women's DOTS", now: true },
  ],
  brands: [
    { cat: "APPAREL", name: "[BRAND]", why: "[why I love it]" },
    { cat: "BELT", name: "[BRAND]", why: "[why I love it]" },
    { cat: "SHOES", name: "[BRAND]", why: "[why I love it]" },
    { cat: "WRAPS", name: "[BRAND]", why: "[why I love it]" },
    { cat: "SLEEVES", name: "[BRAND]", why: "[why I love it]" },
    { cat: "WILDCARD", name: "[BRAND]", why: "[why I love it]" },
  ],
};

/* ───────────────────────── HOBBIES: TRAVEL ───────────────────────── */

export const TRAVEL = {
  // TODO: set this to your actual arrival date in Edinburgh
  edinburghDate: "2027-01-10",
  pins: [
    { id: "ithaca", name: "Ithaca, NY", tag: "home base", note: "Gorges, Cornell, and the best study cafés.", x: 22, y: 36 },
    { id: "edi", name: "Edinburgh, Scotland", tag: "spring 2027 · coming soon!", note: "Studying abroad. Send me your recs!", x: 62, y: 18 },
    { id: "beach", name: "[THE BEACH IN MY PHOTO]", tag: "a sunset I loved", note: "[Where it was + why it was special]", x: 72, y: 62 },
    { id: "dream", name: "[DREAM DESTINATION]", tag: "next on the list", note: "[Why you want to go]", x: 38, y: 68 },
  ],
  postcards: [
    { place: "Edinburgh, Scotland", note: "Spring 2027: castles, closes, and new routines.", stamp: "pink" },
    { place: "[A FAVORITE TRIP]", note: "[What made it special]", stamp: "mint" },
    { place: "[ANOTHER TRIP]", note: "[A memory from it]", stamp: "sky" },
    { place: "[DREAM DESTINATION]", note: "[Why it's on the list]", stamp: "butter" },
  ],
  otherHobbies: ["🧗 ropes courses", "🎧 making playlists", "🎨 designing posters", "[+ add more]"],
};

/* ───────────────────────── FUN ───────────────────────── */

// The gumball machine reads your Listening Log repo live (it updates every ~30 min).
export const LISTENING_LOG = {
  dataUrl: "https://raw.githubusercontent.com/sophiaescalante/listening-log/main/data/hourly",
  repoUrl: "https://github.com/sophiaescalante/listening-log",
  appUrl: "", // TODO: your live Listening Log link (GitHub Pages) once it's up
  gumballs: 24, // how many genres go in the machine (the rest are too tiny to see)
};

// Paste Spotify share links straight in (Share → Copy link). The site turns
// them into players. Empty "" shows a "coming soon" slot.
export const MUSIC = {
  // Your recommendations board: one note per genre. TODO: fill in!
  recs: [
    { genre: "[GENRE]", color: "pink", songs: [{ spotify: "", note: "" }, { spotify: "", note: "" }, { spotify: "", note: "" }] },
    { genre: "[GENRE]", color: "butter", songs: [{ spotify: "", note: "" }, { spotify: "", note: "" }, { spotify: "", note: "" }] },
    { genre: "[GENRE]", color: "lilac", songs: [{ spotify: "", note: "" }, { spotify: "", note: "" }, { spotify: "", note: "" }] },
    { genre: "[GENRE]", color: "sky", songs: [{ spotify: "", note: "" }, { spotify: "", note: "" }, { spotify: "", note: "" }] },
  ],
  // Your playlists. The quiz matches people to one of these (keep the ids).
  playlists: [
    { id: "meet", name: "[meet day playlist]", vibe: "for heavy singles + loud gyms", spotify: "" },
    { id: "study", name: "[study playlist]", vibe: "for long library nights", spotify: "" },
    { id: "espanol", name: "[en español]", vibe: "for the car, windows down", spotify: "" },
    { id: "night", name: "[going out playlist]", vibe: "for getting ready with friends", spotify: "" },
  ],
};

// "Which of my playlists do you match?" Each answer points at a playlist id.
export const PLAYLIST_QUIZ = [
  {
    q: "Pick your perfect Saturday:",
    a: [
      { t: "heavy squat day 🏋️", p: "meet" },
      { t: "café + laptop + a long to-do list ☕", p: "study" },
      { t: "a road trip with family 🚗", p: "espanol" },
      { t: "getting ready with friends 💄", p: "night" },
    ],
  },
  {
    q: "Your go-to drink is…",
    a: [
      { t: "pre-workout, obviously", p: "meet" },
      { t: "iced latte", p: "study" },
      { t: "café con leche", p: "espanol" },
      { t: "something sparkly", p: "night" },
    ],
  },
  {
    q: "Pick a vacation:",
    a: [
      { t: "a training camp, honestly", p: "meet" },
      { t: "a cozy cabin with a book", p: "study" },
      { t: "a beach with a speaker", p: "espanol" },
      { t: "a big city at night", p: "night" },
    ],
  },
  {
    q: "How loud is your music?",
    a: [
      { t: "so loud my headphones hurt", p: "meet" },
      { t: "background, I'm focusing", p: "study" },
      { t: "loud enough to sing along", p: "espanol" },
      { t: "loud enough to dance", p: "night" },
    ],
  },
  {
    q: "Pick an emoji:",
    a: [
      { t: "💪", p: "meet" },
      { t: "📚", p: "study" },
      { t: "☀️", p: "espanol" },
      { t: "✨", p: "night" },
    ],
  },
];

export const FOODS = [
  { emoji: "🍜", prompt: "Comfort food from home", answer: "[TODO]" },
  { emoji: "🥩", prompt: "Post-meet meal", answer: "[TODO]" },
  { emoji: "📍", prompt: "Best bite in Ithaca", answer: "[TODO]" },
  { emoji: "🍰", prompt: "Sweet tooth pick", answer: "[TODO]" },
  { emoji: "🌍", prompt: "Can't wait to try in Edinburgh", answer: "[TODO]" },
  { emoji: "🍎", prompt: "Gym bag snack", answer: "an apple, obviously" },
];

export const QUOTES = [
  "you're stronger than you were yesterday ♡",
  "light weight, baby!",
  "progress, not perfection.",
  "eat the meal. take the rest day. hit the PR.",
  "you got this!",
  "small plates add up.",
  "[add your own favorite quote]",
];
