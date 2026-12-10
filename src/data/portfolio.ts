export interface StopCommit {
  hash: string;
  text: string;
}

export interface CareerStop {
  id: number;
  x: number;
  y: number;
  label: string;
  dateShort: string;
  labelPos: "above" | "below";
  commitsDir: "up" | "down";
  branch: string;
  yellow: boolean;
  head?: boolean;
  hash: string;
  dates: string;
  title: string;
  desc: string;
  metrics: [string, string][];
  bullets: string[];
  pills: string[];
  stack: string[];
  takeaway: string;
  commits: StopCommit[];
}

export interface BuildPost {
  hash: string;
  title: string;
  summary: string;
  date: string;
  href: string;
}

export interface ProjectItem {
  hash: string;
  kind: string;
  title: string;
  desc: string;
  stack: string;
  categories: string[];
  sourceUrl?: string;
  liveUrl?: string;
  privateRepo?: boolean;
}

export const CAREER_STOPS: CareerStop[] = [
  {
    id: 1,
    x: 110,
    y: 165,
    label: "RGUKT",
    dateShort: "2022",
    labelPos: "above",
    commitsDir: "down",
    branch: "main",
    yellow: false,
    hash: "a1f4c09",
    dates: "2022 to 2026",
    title: "B.E., RGUKT Srikakulam",
    desc: "Started my Bachelor of Engineering at Rajiv Gandhi University of Knowledge Technologies after Pre-University MPC (2020–2022) and began shipping real web products.",
    metrics: [
      ["2022", "started B.E."],
      ["360°", "campus tour"],
      ["Web", "from day one"],
    ],
    bullets: [
      "Built the RGUKT SKLM Virtual Tour with a clickable SVG campus map and 360° Pannellum panoramas",
      "Created department profiles and an admissions helper deployed on Vercel",
      "Built strong fundamentals across Java, TypeScript, Python, databases and networking",
    ],
    pills: ["RGUKT Srikakulam", "360° Virtual Tour", "CS Foundations"],
    stack: ["Next.js", "TypeScript", "Java", "Python", "Pannellum"],
    takeaway: "Shipping real software for real users teaches faster than coursework alone.",
    commits: [
      { hash: "a1f4c09", text: "B.E. Engineering" },
      { hash: "4e9b21d", text: "360° Campus Tour" },
      { hash: "2d8a10f", text: "Web dev since 2022" },
    ],
  },
  {
    id: 2,
    x: 270,
    y: 165,
    label: "SGC",
    dateShort: "Apr 2023",
    labelPos: "above",
    commitsDir: "down",
    branch: "main",
    yellow: false,
    hash: "7c2d88e",
    dates: "Apr 2023 to Jun 2024",
    title: "Asst Web Developer, SGC",
    desc: "First production role at Student Gymkhana Center (Srikakulam, India) — built the official portal, Razorpay payment flow, and admin CMS modules.",
    metrics: [
      ["1 yr 3 mo", "tenure"],
      ["Razorpay", "live checkout"],
      ["CMS", "admin modules"],
    ],
    bullets: [
      "Designed and launched the official SGC website with responsive UI and clean UX",
      "Integrated Razorpay payment gateways for student events and registrations",
      "Built content management modules to simplify event and announcement updates",
      "Collaborated across student teams to ship reliable updates under event deadlines",
    ],
    pills: ["Official Portal", "Razorpay Payments", "Admin CMS"],
    stack: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL", "Razorpay"],
    takeaway: "Real payments and live campus traffic make reliability non-negotiable.",
    commits: [
      { hash: "7c2d88e", text: "SGC official portal" },
      { hash: "b04e11a", text: "Razorpay payments" },
      { hash: "1f9e04c", text: "Admin CMS modules" },
    ],
  },
  {
    id: 3,
    x: 435,
    y: 165,
    label: "ScaleOrange",
    dateShort: "Dec 2024",
    labelPos: "above",
    commitsDir: "down",
    branch: "main",
    yellow: false,
    hash: "9d103fc",
    dates: "Dec 2024 to Apr 2025",
    title: "Full Stack Developer Intern, ScaleOrange",
    desc: "Led end-to-end delivery of a responsive e-commerce platform, shipped a React Native shopping app, modernized legacy SWF content and mentored teammates.",
    metrics: [
      ["4 mos", "full-stack delivery"],
      ["3", "web & mobile products"],
      ["RBAC", "admin dashboard"],
    ],
    bullets: [
      "Built a responsive e-commerce platform with dynamic catalog, interactive cart and role-based admin panel",
      "Shipped a React Native shopping app with product listing, cart and seamless checkout",
      "Migrated legacy SWF-based content into a mobile-compatible web application",
      "Managed WordPress custom themes and mentored teammates on API integration & DB tuning",
    ],
    pills: ["E-commerce platform", "React Native shop", "SWF modernization", "Custom WP themes"],
    stack: ["React Native", "PHP", "MySQL", "Bootstrap", "jQuery", "WordPress"],
    takeaway: "Owning web, mobile and legacy migrations side by side builds range fast.",
    commits: [
      { hash: "9d103fc", text: "E-comm + RBAC" },
      { hash: "e52ab71", text: "RN shopping app" },
      { hash: "c83f20a", text: "SWF -> mobile web" },
    ],
  },
  {
    id: 4,
    x: 600,
    y: 165,
    label: "V. Gems",
    dateShort: "Jun 2025",
    labelPos: "below",
    commitsDir: "up",
    branch: "main",
    yellow: false,
    hash: "3f8c2a1",
    dates: "Jun 2025 to Jul 2025",
    title: "Full Stack Developer Intern, Visakhapatnam Gems",
    desc: "Built an end-to-end Inventory Management System in Next.js, TypeScript, Node.js and MySQL with role-based access control and SSR/ISR optimization.",
    metrics: [
      ["Next.js", "SSR / ISR"],
      ["RBAC", "auth & permissions"],
      ["REST", "inventory APIs"],
    ],
    bullets: [
      "Architected an Inventory Management System covering stock tracking, CRUD operations and reporting",
      "Designed normalized MySQL schemas and REST API endpoints for fast catalog filtering",
      "Implemented authentication, role-based access control and performance-tuned SSR/ISR pages",
    ],
    pills: ["Inventory Management System", "Role-based auth", "SSR/ISR"],
    stack: ["Next.js", "TypeScript", "Node.js", "MySQL", "REST APIs"],
    takeaway: "Clean schemas and predictable APIs keep internal business tools fast and maintainable.",
    commits: [
      { hash: "3f8c2a1", text: "Next.js IMS" },
      { hash: "6a14d90", text: "Role-based auth" },
      { hash: "9c02f1b", text: "SSR/ISR + REST" },
    ],
  },
  {
    id: 5,
    x: 755,
    y: 165,
    label: "Ushnik Tech",
    dateShort: "Nov 2025",
    labelPos: "above",
    commitsDir: "down",
    branch: "main",
    yellow: false,
    hash: "5b1e904",
    dates: "Nov 2025 to Jan 2026",
    title: "Freelance Software Engineer, Ushnik Technologies",
    desc: "Delivered production full-stack features end to end for client engagements — scoping, APIs, database modeling, frontend polish and cloud deployment.",
    metrics: [
      ["3 mos", "client delivery"],
      ["E2E", "schema to deploy"],
      ["Full-Stack", "web & APIs"],
    ],
    bullets: [
      "Scoped and shipped production web applications directly with client stakeholders",
      "Built backend APIs, auth flows and responsive frontend interfaces",
      "Handled deployment pipelines and fast iterative fixes in production",
    ],
    pills: ["Client web apps", "Production deploys", "End-to-end ownership"],
    stack: ["TypeScript", "Next.js", "Node.js", "PostgreSQL", "Vercel"],
    takeaway: "Freelancing sharpens product judgment: ship the simplest thing that solves the real problem.",
    commits: [
      { hash: "5b1e904", text: "Client web apps" },
      { hash: "2e7a8c3", text: "APIs, DBs & auth" },
      { hash: "d40f612", text: "Production deploys" },
    ],
  },
  {
    id: 6,
    x: 955,
    y: 82,
    label: "Systems & AI",
    dateShort: "2026",
    labelPos: "below",
    commitsDir: "up",
    branch: "build",
    yellow: true,
    hash: "4a7b91e",
    dates: "2026 · Independent",
    title: "Systems, Extensions & AI Engineering",
    desc: "Building wire-level networking software, Chrome MV3 extensions, desktop AI tools and serverless AWS pipelines.",
    metrics: [
      ["TLS 1.3", "UltraViewer Java"],
      ["AWS SAM", "CloudPix AI"],
      ["MV3", "Cookie Share Relay"],
    ],
    bullets: [
      "UltraViewer Java & Browser Extension: 128×128 dirty-tile capture, HMAC-SHA256 auth and WebSocket relay",
      "CloudPix AI: S3 → SQS → Lambda WebP thumbnails + Amazon Rekognition labelling & celebrity recognition",
      "InsightPDF: Electron + PDF.js reader with visual Q&A across Gemini, OpenAI, Claude and Ollama",
      "Storage & Cookie Editor: Chrome MV3 + Cloudflare Workers one-time-code cross-browser share",
    ],
    pills: ["UltraViewer Java", "CloudPix AI", "InsightPDF", "Storage & Cookie Editor"],
    stack: ["Java 21", "Netty", "AWS SAM", "Python", "Electron", "Cloudflare Workers"],
    takeaway: "Understanding the protocol underneath makes every layer above it click.",
    commits: [
      { hash: "4a7b91e", text: "UltraViewer TLS 1.3" },
      { hash: "c31e08a", text: "CloudPix AWS SAM" },
      { hash: "82cdc7e", text: "MV3 Cookie Relay" },
    ],
  },
  {
    id: 7,
    x: 1115,
    y: 165,
    label: "Now",
    dateShort: "Nottingham, UK",
    labelPos: "below",
    commitsDir: "down",
    branch: "HEAD",
    yellow: true,
    head: true,
    hash: "82cdc7e",
    dates: "Now · Greater Nottingham, UK",
    title: "Building full-stack & AI products",
    desc: "Based in Greater Nottingham, UK with 1 yr 9 mos of industry experience. Building local mobile apps like NCTX Bus, writing technical breakdowns on LinkedIn, and open to my next engineering role.",
    metrics: [
      ["1 yr 9 mo", "experience"],
      ["39", "GitHub repos"],
      ["UK", "Greater Nottingham"],
    ],
    bullets: [
      "Shipping NCTX Bus (React Native/Expo) and SmartShift (React Native + Firebase)",
      "Publishing deep dives on HLS AES-128 decryption, Selenium automation and AI tooling",
      "Open to full-stack / product engineering roles and end-to-end client builds",
    ],
    pills: ["NCTX Bus", "SmartShift", "Open to roles"],
    stack: ["TypeScript", "Next.js", "Node.js", "Java 21", "Python", "AWS", "React Native"],
    takeaway: "Best work happens when one engineer owns the problem from schema to screen.",
    commits: [],
  },
];

export const BUILD_POSTS: BuildPost[] = [
  {
    hash: "82cdc7e",
    title: "Storage & Cookie Editor v2 — Share sessions across browsers with a 6-char code",
    summary: "Chrome MV3 extension + Cloudflare Workers one-time relay with auto-expire.",
    date: "Latest build",
    href: "https://github.com/prem573/storage-cookie-editor",
  },
  {
    hash: "4a7b91e",
    title: "UltraViewer Java — Remote desktop with TLS 1.3, HMAC-SHA256 & dirty-tile encoding",
    summary: "Java 21 + Netty binary wire protocol, JavaFX viewer and browser extension relay.",
    date: "Systems",
    href: "https://github.com/prem573/ultraviewer-java",
  },
  {
    hash: "c31e08a",
    title: "HLS Video Downloader & Real-Time AES-128 Decryption in pure Python",
    summary: "Async segment downloader with real-time AES-128 decryption and ffmpeg muxing.",
    date: "LinkedIn",
    href: "https://www.linkedin.com/posts/premchand-dasari_python-webscraping-ffmpeg-activity-7410085685094270976-9w3I",
  },
  {
    hash: "5aca02c",
    title: "Automating eSewa Punjab data entry with Python, Selenium & pandas",
    summary: "Handles floating overlays, SweetAlert dialogs and logs every record to CSV.",
    date: "LinkedIn",
    href: "https://www.linkedin.com/posts/premchand-dasari_python-selenium-automation-activity-7392300772039606273-sG-X",
  },
  {
    hash: "36d8b91",
    title: "AI coding workflows & shipping full-stack apps faster",
    summary: "Practical engineering notes on building products from protocol to UI.",
    date: "LinkedIn",
    href: "https://www.linkedin.com/posts/premchand-dasari_googlestudentambassador-googlegemini-ai-activity-7383610858881163264-1h5I",
  },
];

export const PROJECT_FILTERS = [
  { key: "all", label: "All", count: 9 },
  { key: "web", label: "Web & Cloud", count: 2 },
  { key: "desktop", label: "Desktop", count: 2 },
  { key: "mobile", label: "Mobile", count: 2 },
  { key: "tools", label: "Extensions & Tools", count: 3 },
];

export const PROJECTS: ProjectItem[] = [
  {
    hash: "4a7b91e",
    kind: "Desktop · Systems",
    title: "UltraViewer Java",
    desc: "Remote-desktop stack written in Java 21 + Netty + JavaFX with a custom binary wire protocol, TLS 1.3, HMAC-SHA256 auth and 128×128 dirty-tile capture.",
    stack: "Java 21 · Netty · JavaFX · TLS 1.3",
    categories: ["desktop"],
    sourceUrl: "https://github.com/prem573/ultraviewer-java",
  },
  {
    hash: "82cdc7e",
    kind: "Extension · Edge",
    title: "Storage & Cookie Editor",
    desc: "Chrome MV3 DevTools extension for cookies, localStorage and sessionStorage with a Cloudflare Workers relay for one-time 6-char cross-browser session sharing.",
    stack: "JavaScript · Chrome MV3 · Cloudflare Workers",
    categories: ["tools"],
    sourceUrl: "https://github.com/prem573/storage-cookie-editor",
  },
  {
    hash: "c31e08a",
    kind: "Serverless · AI",
    title: "CloudPix AI",
    desc: "Private cloud photo library built on AWS SAM: S3 → SQS → Lambda WebP thumbnailing plus Amazon Rekognition object labelling & celebrity recognition.",
    stack: "Next.js · Python · AWS SAM · DynamoDB · Rekognition",
    categories: ["web"],
    sourceUrl: "https://github.com/prem573/hack-the-trent",
  },
  {
    hash: "36d8b91",
    kind: "Desktop · AI",
    title: "InsightPDF",
    desc: "Acrobat-style desktop PDF reader with tabbed workspaces, AI summaries and visual Q&A for scanned pages across Gemini, OpenAI, Claude, Ollama and NVIDIA NIM.",
    stack: "Electron · PDF.js · JavaScript · LLMs",
    categories: ["desktop"],
    sourceUrl: "https://github.com/prem573/InsightPDF",
  },
  {
    hash: "90f2b4c",
    kind: "Extension",
    title: "UltraViewer Browser Extension",
    desc: "Browser-native remote-support workflow: host and viewer Chrome extensions, a native messaging helper bridging to the OS, and a WebSocket relay.",
    stack: "JavaScript · Chrome Extensions · Native Messaging · WebSockets",
    categories: ["tools"],
    sourceUrl: "https://github.com/prem573/ultraviewer-browser-extension",
  },
  {
    hash: "e14c52b",
    kind: "Android · Expo",
    title: "NCTX Bus",
    desc: "Unofficial Android app for Nottingham City Transport with live bus map, timetables, account login and wallet powered by live network data.",
    stack: "React Native · Expo · TypeScript",
    categories: ["mobile"],
    privateRepo: true,
  },
  {
    hash: "77b2d19",
    kind: "Web app",
    title: "RGUKT SKLM Virtual Tour",
    desc: "Interactive campus guide for RGUKT Srikakulam with a clickable SVG map, 360° panorama tour, department profiles and an admissions helper.",
    stack: "Next.js · TypeScript · Pannellum",
    categories: ["web"],
    liveUrl: "https://virtual-tour-lake.vercel.app",
    privateRepo: true,
  },
  {
    hash: "5d8a091",
    kind: "React Native",
    title: "SmartShift",
    desc: "Mobile shift scheduling and staff coordination app built in bare React Native and TypeScript with a Firebase backend.",
    stack: "React Native · TypeScript · Firebase",
    categories: ["mobile"],
    privateRepo: true,
  },
  {
    hash: "5aca02c",
    kind: "Automation",
    title: "eSewa Punjab Automation",
    desc: "Automated Excel-to-web data-entry pipeline using Python, Selenium and pandas — handles floating overlays, SweetAlert dialogs and logs every record to CSV.",
    stack: "Python · Selenium · pandas · openpyxl",
    categories: ["tools"],
    sourceUrl: "https://github.com/prem573/eseva-punjab-automation",
  },
];

export const CONTACT_TOPICS = [
  "A job or a role",
  "A product to build",
  "A question about a project",
  "Just saying hi",
  "Something else",
] as const;
