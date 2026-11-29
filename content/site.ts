export const email = "kriish2205@gmail.com";
export const identity = {
  name: "Kriish Tiwari",
  title: "Software Engineer",
  place: "Buffalo, NY",
  status: "Open to software engineering and PM roles",
  intro:
    "I study computer science at the University at Buffalo and build web and mobile products, from the frontend to the systems behind it.",
};
export const supportingRoles = [
  { label: "Designer", href: "/work/dart-academy" },
  { label: "Project leadership", href: "#project-leadership" },
] as const;
const managedProjects = [
  {
    label: "AstroGames",
    href: "https://cattle.cse.buffalo.edu/CSE442/2026-Fall/cse-442h/games",
    detail:
      "A game discovery and discussion hub with a searchable, genre-filtered library, game ratings, and community features.",
  },
  {
    label: "Clock It",
    href: "https://cattle.cse.buffalo.edu/CSE442/2026-Fall/cse-442i/",
    detail:
      "A beauty discovery app that matches products to a shopper’s undertone, skin type and budget, with tools for tracking products they want or own.",
  },
] as const;
export const leadership = {
  title: "Project leadership",
  examples: [
    {
      title: "Coordinated two five-person teams",
      context: "University at Buffalo · CSE 442 · Fall 2026",
      detail:
        "I managed both teams’ delivery, tracking work against the roadmap, maintaining the Scrum board, and writing progress reports and lessons learned.",
      links: managedProjects,
    },
    {
      title: "Helped shape the product roadmap",
      context: "Studio23labs · Software engineering internship",
      detail:
        "Sat in on customer conversations, brought what I learned to the product manager, and helped shape the roadmap before building and shipping the platform.",
      links: [{ label: "Studio23labs case study", href: "/work/studio23labs" }],
    },
  ],
} as const;
// TODO(kriish): Confirm availability date, graduation date, and GPA before publication.
type ResearchStatus = "submitted" | "accepted" | "presented";
export const research: {
  status: ResearchStatus;
  title: string;
  copy: string;
  collaboration: string;
} = {
  status: "submitted",
  title: "Could a phone make sobriety testing more objective?",
  copy: "Field sobriety tests rely in part on an observer’s judgment. I built ImpairMate to explore a more objective alternative. Nine phone-based tasks measure coordination, working memory, reaction time and fine motor control.",
  collaboration:
    "ImpairMate is also built for researchers studying alcohol, cannabis and smoking. The current ACMT 2027 abstract focuses on alcohol-related impairment and draws on a study with UB’s Department of Emergency Medicine. I’m a co-author.",
};
export function statusLabel() {
  return {
    submitted: "Under review",
    accepted: "Accepted · ACMT 2027",
    presented: "Presented · ACMT 2027",
  }[research.status];
}
export const sections = ["Work", "Research", "About", "Contact"];
export const highlights = [
  {
    value: "ACMT 2027",
    label: "Research abstract co-author",
    project: statusLabel(),
    href: "/work/impairmate",
  },
  {
    value: "3rd",
    label: "Place at Dogathon SF",
    project: "PawMatch",
    href: "/work/pawmatch",
  },
  {
    value: "100+",
    label: "Desktop app downloads",
    project: "Tangent",
    href: "/work/tangent",
  },
  {
    value: "30,000+",
    label: "Conversations a month",
    project: "Studio23labs",
    href: "/work/studio23labs",
  },
] as const;
export const work = [
  {
    slug: "studio23labs",
    name: "Studio23labs",
    hook: "Four channels. One real-time inbox.",
    role: "Software engineering intern",
    when: "2026",
    tech: "Next.js / Supabase",
    proof: "30,000+",
    caption: "Conversations a month",
    detail:
      "Small businesses were juggling chat, email, SMS and phone calls across tools. I built and shipped a single real-time inbox for 50+ businesses.",
    href: "/work/studio23labs",
  },
  {
    slug: "impairmate",
    name: "ImpairMate",
    hook: "A neurocognitive testing lab on a phone.",
    role: "Mobile & data systems",
    when: "2026",
    tech: "React Native / Firebase",
    proof: "ACMT 2027",
    caption: "Clinical research co-author",
    detail:
      "I engineered the nine-game research app behind a clinical abstract from UB.",
    href: "/work/impairmate",
  },
  {
    slug: "pawmatch",
    name: "PawMatch",
    hook: "From a shelter record to a real-life meetup.",
    role: "Hackathon team",
    when: "2026",
    tech: "Next.js / Arcade.dev",
    proof: "3rd",
    caption: "Place at Dogathon SF",
    detail:
      "Abhi and I built a pet adoption app in one day. We placed third at an event that drew senior engineers from Google, Anthropic, YC companies and beyond.",
    href: "/work/pawmatch",
  },
  {
    slug: "tangent",
    name: "Tangent",
    hook: "Catch a thought without breaking your flow.",
    role: "Design & engineering",
    when: "Shipped",
    tech: "Rust / React",
    proof: "100+",
    caption: "Desktop app downloads",
    detail:
      "One shortcut parks a thought with the app or file you were in. Local-first on Windows and macOS.",
    href: "/work/tangent",
  },
  {
    slug: "trailmap",
    name: "Trailmap",
    hook: "Architecture diagrams with the code behind every box.",
    role: "Developer tool",
    when: "Building",
    tech: "TypeScript / Supabase",
    href: "/work/trailmap",
  },
  {
    slug: "loophole",
    name: "LOOPHOLE",
    hook: "Eight machines for making looping motion posters.",
    role: "Design & engineering",
    when: "Beta",
    tech: "Browser / Motion",
    href: "/work/loophole",
  },
  {
    slug: "dart-academy",
    name: "DART Academy",
    hook: "Digital literacy tools for 1,000+ older adults.",
    role: "Frontend & UX research",
    when: "2024–26",
    tech: "React / Next.js",
    href: "/work/dart-academy",
  },
];
export const archive = [
  ["Drishya.ai", "https://drishya-ai-henna.vercel.app", "Drishya.ai"],
  ["ICIBM 2026", "https://icibm-design.vercel.app", "ICIBM-Design"],
  [
    "AI Career Coach",
    "https://ai-career-coach-vert.vercel.app",
    "AI-Career-Coach",
  ],
  [
    "Receipt Tracker",
    "https://receipt-tracker-xi.vercel.app",
    "Receipt-Tracker-SaaS",
  ],
];
export const building = [
  [
    "In stealth",
    "Tools for archaeology",
    "I interviewed 8+ archaeology professors, mapped their field workflow, and I’m building the first version now.",
  ],
  [
    "In development",
    "Trailmap",
    "Reads repos and draws source-linked diagrams for security and compliance reviews. Maps update on push. Pull requests get dependency-impact summaries.",
  ],
  [
    "In beta",
    "LOOPHOLE",
    "Eight animated layout machines turn your pictures into seamless looping posters, entirely in the browser.",
  ],
];
export const experience = [
  {
    id: "studio23labs",
    org: "Studio23labs",
    role: "Software Engineering Intern",
    period: "May–Jul 2026",
    location: "Toronto, Canada",
    points: [
      "Sat in on customer conversations and used what I heard to shape the roadmap with the product manager. Built and shipped the platform solo on Next.js and Supabase.",
      "Built a shared WebSocket inbox so staff could see new conversations and hand them to the right person. Role-based assignment cut manual assignment time by 40%.",
      "Built an admin console for configuring website chatbots and Retell AI voice calls. Integrated Twilio for messaging and SendGrid for email.",
    ],
    links: [
      { label: "Case study", href: "/work/studio23labs" },
      { label: "Company website", href: "https://studio23labs.com/" },
    ],
  },
  {
    id: "esc-lab",
    org: "ESC Lab, UB",
    role: "Software Engineering Intern, Mobile & Data Systems",
    period: "Jan 2026–present",
    location: "Buffalo, NY",
    points: [
      "Built ImpairMate’s nine tasks in React Native. Added offline media capture so a session could continue without a connection, then sync to Firebase for cloud processing.",
      "Unified REDCap, wearable and app records into one dataset, cutting preparation time by 50%.",
      "Extended Sense2Quit with Firebase-backed watch-gesture capture, collecting 5,000+ labeled recordings for its existing model.",
    ],
    links: [
      { label: "ImpairMate case study", href: "/work/impairmate" },
      {
        label: "Sense2Quit on Google Play",
        href: "https://play.google.com/store/apps/details?id=com.esclab.sense2quit&hl=en_US",
      },
    ],
  },
  {
    id: "dart-ux",
    org: "DART Collective, UB",
    role: "UX Researcher",
    period: "Jan 2026–present",
    location: "Buffalo, NY",
    points: [
      "Ran usability sessions with 60+ older adults using digital literacy and scam-awareness courses.",
      "Identified 12 usability issues and turned the findings into recommendations for the team improving the learning interface.",
    ],
    links: [{ label: "DART Academy case study", href: "/work/dart-academy" }],
  },
  {
    id: "dart-frontend",
    org: "DART Collective, UB",
    role: "Frontend Engineering Intern",
    period: "Sep 2024–Aug 2025",
    location: "Buffalo, NY",
    points: [
      "Shipped React and Next.js interfaces for a learning platform serving 1,000+ older adults.",
      "Built CSV enrollment with live validation and rollback, cutting administrative time by 85%.",
      "Built real-time presenter-note sync between the presentation and speaker-notes views.",
    ],
    links: [{ label: "DART Academy case study", href: "/work/dart-academy" }],
  },
  {
    id: "project-manager",
    org: "University at Buffalo",
    role: "Project Manager",
    period: "Fall 2026 · CSE 442",
    location: "Buffalo, NY",
    points: [
      "Coordinated two five-person teams working on AstroGames and Clock It, using Agile and Scrum to track progress against the roadmap.",
      "Maintained the Scrum board and wrote progress reports and lessons learned.",
    ],
    links: managedProjects,
  },
] as const;
export const dogathon = {
  stats: [
    ["~300", "builders"],
    ["1", "day"],
    ["3rd", "place"],
  ],
  story: [
    "August 22, 2026. Dogathon SF brought senior engineers from Google, Anthropic and YC companies together with vet techs, shelter volunteers and rescue dogs. The shelter problem became clear quickly: monthly PetPoint exports could leave adoption listings stale.",
    "Abhi and I placed third with PawMatch, built in one day. It turns those exports into trustworthy profiles. Adopters swipe, chat with a pet’s AI persona and book a meetup. Shelter staff get a desktop console with live KPIs and prioritised applications.",
  ],
  pipeline: [
    "PetPoint export · 23 columns",
    "Validate fields · score trust from 0–100",
    "Write a pet profile",
    "Swipe & match",
    "Chat with the dog",
    "Book via Google Calendar & confirm via Gmail",
  ],
  links: [
    ["Live demo", "https://pawmatch-lemon.vercel.app"],
    ["Shelter console", "https://pawmatch-lemon.vercel.app/shelter"],
    ["GitHub", "https://github.com/abhinxx/pawmatch"],
    [
      "AI Valley project",
      "https://www.aivalley.io/events/ai-valley-x-pet-zen-dog-a-thon/projects/831917c9-f6e9-46ec-82a3-3a28c42ad122",
    ],
  ],
};
// TODO(kriish): Which parts of PawMatch did you personally build or design?
export const about =
  "I got into programming by trying to figure out how the games I played worked. These days I study computer science at the University at Buffalo and build across the stack. I especially enjoy taking a rough interface from sketch to working software and sweating the details once it’s in someone’s hands.";
export const toolkit = [
  ["Design", "Figma, usability research, interaction design"],
  ["Frontend & mobile", "React, Next.js, React Native, Tauri"],
  ["Backend & data", "WebSockets, PostgreSQL, Supabase, Firebase"],
  ["Languages", "TypeScript, Python, Java, C, Rust"],
  ["Tools", "Git, Docker, Vercel, Playwright"],
];
export const social = [
  ["LinkedIn", "https://www.linkedin.com/in/kriishtiwari"],
  ["GitHub", "https://github.com/KriishT"],
  ["Résumé", "/resume.pdf"],
];

export const headings = {
  proof: {
    label: "Proof",
    title: "The receipts.",
  },
  project: {
    label: "Project index",
    title: "Selected work.",
  },
  dogathon: {
    label: "Dogathon SF · August 22, 2026",
    title: "PawMatch.",
  },
  building: {
    label: "In progress",
    title: "Now building.",
  },
  timeline: {
    label: "Timeline",
    title: "Experience.",
  },
  about: {
    label: "About",
    title: "About me.",
  },
  contact: {
    label: "Contact",
    title: "Let’s build something.",
  },
} as const;
export const copy = {
  customer:
    "I sat in on customer conversations, brought what I heard to the PM, and we shaped the roadmap together. Then I built it.",
  affiliation: "Kriish Tiwari · Engineering & co-authorship",
  dataset:
    "I also unified REDCap, Empatica wearable data and app records into one research dataset, cutting dataset-prep time by 50%.",
  researchKicker: "Research · ESC Lab, University at Buffalo",
  game: {
    label: "Choice reaction task",
    title: "Take one of the nine tests.",
    instructions:
      "Respond to the left or right stimulus. Eight trials record your reaction time.",
    footnote: "Simplified demo. Not a medical or impairment test.",
  },
  challenge:
    "We built for Arcade.dev’s “Best Agent That Actually Does the Work” challenge at AI Valley × PetZen’s Dogathon SF. Each external call has a demo-mode fallback.",
  honours: "2x hackathon winner · Grace Capen Scholar · Dean’s List 2023–2026",
} as const;
