// Pre-cached answers for common questions
// These don't require any API calls - works offline!

const CONTACT = `📞 Call/WhatsApp: +91 7892808101\n📧 Email: sushiluideveloper@gmail.com`;

export const precachedAnswers = {
  skills: {
    answer: `Sushil Sharma's core skills are React.js, Next.js, React Native (Expo), TypeScript, JavaScript (ES6+), HTML5 and CSS3. For UI and state he uses Tailwind CSS, NativeWind, Shadcn UI, TanStack Query, Zustand, Recharts, Storybook and Figma. On quality and performance he works with Lighthouse and Core Web Vitals, code splitting, virtualization, client-side caching, WCAG 2.1 AA and ARIA, i18n (English and Arabic RTL), PWAs, Jest and React Testing Library. His integrations include REST, WebSocket, OAuth, Algolia, Razorpay, Stripe, Firebase, Clerk, the WhatsApp Cloud API and Google Calendar and Sheets APIs. With AI coding tools he also builds backend and AI features: Supabase (Auth, Postgres, RLS, Edge Functions), Gemini Flash models via the Vercel AI SDK, structured output, prompt engineering, TanStack AI and MCP. His tools are Claude Code, Cursor, Codex, Git and Chrome extensions.`,
    sources: ["Resume - Technical Skills"],
  },

  experience: {
    answer: `Sushil Sharma has 7 years of experience as a Front-end Developer. Most recently he worked at Keuro Health and Technology LLP (Keuro Digital, September 2024 - September 2026, Hybrid) on the Riyaah e-commerce storefront and the OMS admin panel, where he cut a ~50 MB API response to under 300 KB and reached Lighthouse Performance 80 and SEO 100. Before that he was at FLOOID (Remote, August 2023 - August 2024), building out Centrum Wealthverse (web and mobile apps live on the Play Store and App Store) and HerKey, and leading the team on EV-Ready India dashboards. Earlier he worked at Cloudberry360 in Bengaluru (September 2021 - July 2023), where he led front-end on the Apexx payment dashboard and built a reusable React component library, and at NVEST in Bengaluru (September 2019 - July 2021) on an Ethereum Chrome extension and crypto payments.`,
    sources: ["Resume - Professional Experience"],
  },

  projects: {
    answer: `Sushil has delivered the Riyaah e-commerce storefront (English and Arabic RTL, Algolia search) and the OMS admin panel at Keuro, and Centrum Wealthverse (fintech, web and mobile), HerKey (offline-first PWA) and EV-Ready India dashboards at FLOOID. His private projects (demos on request) are NeeedFit, a React Native (Expo) marketplace for gym instructors with AI workout and diet plans, food-photo scanning and a Next.js admin, and a WhatsApp Doctor Appointment Agent (booking, cancellation, prescriptions, Google Calendar and Sheets sync, admin dashboard) built with the WhatsApp Cloud API, Next.js and Supabase. The backend and AI parts of both were built with AI coding tools.`,
    sources: ["Resume - Projects"],
  },

  whatsapp: {
    answer: `Sushil built a WhatsApp Doctor Appointment Agent on the WhatsApp Cloud API with Next.js and Supabase. Patients book, view and cancel appointments with interactive lists and buttons and live slot availability. Doctors register and manage their schedule from chat, block time, mark visits complete and send prescription PDFs with a unique Rx number. Every booking syncs to Google Calendar and Google Sheets, and an admin dashboard shows the calendar and analytics. The backend was built with AI coding tools, and a demo is available on request.\n\nWant one for your business?\n${CONTACT}`,
    sources: ["Resume - WhatsApp Projects"],
  },

  ai: {
    answer: `Sushil designs and builds AI features with LLM APIs, using AI coding tools alongside his own coding, testing and review. In NeeedFit he built AI workout and diet plan generation and food-photo scanning on Supabase Edge Functions with Gemini Flash models and the Vercel AI SDK, with schema-validated structured output and guardrails such as checks for invalid AI-returned exercise IDs, medical-condition safety rules and per-user scan credits. He also works with prompt engineering, TanStack AI and MCP, and uses Claude Code, Cursor and Codex.`,
    sources: ["Resume - AI Skills"],
  },

  education: {
    answer: `Sushil Sharma holds a Master of Computer Applications (MCA) from New Horizon College of Engineering, Bengaluru (2018) and a Bachelor of Computer Applications (BCA) from Asian Institute of Management And Science, Guwahati (2014).`,
    sources: ["Resume - Education"],
  },

  contact: {
    answer: `You can reach Sushil Sharma at:\n📧 Email: sushiluideveloper@gmail.com\n📞 Phone: +91-7892808101\n🔗 LinkedIn: linkedin.com/in/sushil-sharma-ui-developer\n🌐 Portfolio: sushildev.vercel.app\n\nHe is based in Guwahati, India.`,
    sources: ["Resume - Contact Information"],
  },

  about: {
    answer: `Sushil Sharma is a Front-end Developer with 7 years of experience building React, Next.js and React Native products for fintech, e-commerce and SaaS. He works across performance, accessibility (WCAG 2.1 AA), multilingual and RTL interfaces, payment flows and real-time dashboards, and is comfortable owning a project from the first commit and working directly with clients, managers and designers. He also designs and builds backend and AI features with Supabase and LLM APIs, using AI coding tools alongside his own coding, testing and review. He is open to new front-end opportunities.`,
    sources: ["Resume - Professional Summary"],
  },

  payments: {
    answer: `Sushil has worked with payment integrations including Razorpay and Stripe. At NVEST he integrated multi-cryptocurrency payments (Bitcoin, Ethereum and others) with real-time exchange rates over WebSocket APIs. At Cloudberry360 he built a payment system dashboard for high-volume monthly transactions.`,
    sources: ["Resume - Technical Skills & Experience"],
  },

  frontend: {
    answer: `Sushil's primary stack is React.js, Next.js and React Native, with JavaScript (ES6+), HTML5, CSS3 and TypeScript. He styles with Tailwind CSS, NativeWind and Shadcn UI with a focus on responsive design, and uses TanStack Query for data fetching. He optimizes performance with code splitting, Lighthouse auditing and client-side caching.`,
    sources: ["Resume - Frontend Development Skills"],
  },

  backend: {
    answer: `While primarily a front-end developer, Sushil also designs and builds backend and AI features, using AI coding tools alongside his own coding, testing and review. He works with Supabase (Auth, Postgres, row-level security, Edge Functions), Firebase and Clerk, and integrates REST, WebSocket, the WhatsApp Cloud API, Google Calendar and Sheets APIs, and Gemini Flash models via the Vercel AI SDK. He built the backends for NeeedFit and his WhatsApp Doctor Appointment Agent this way.\n\nFor more details, contact Sushil at +91 7892808101 (WhatsApp available).`,
    sources: ["Resume - Backend Skills"],
  },

  devops: {
    answer: `Sushil uses Git and GitLab for version control and works with Supabase and Firebase as managed backends. He is always open to learning new tools based on project requirements.\n\nLet's discuss your project needs!\n${CONTACT}`,
    sources: ["Resume - Technical Skills"],
  },

  fullstack: {
    answer: `Sushil is a front-end developer who also designs and builds backend and AI features. He has 7 years of front-end experience with React, Next.js and React Native, and with AI coding tools alongside his own coding, testing and review he has built NeeedFit (Supabase Auth, Postgres with row-level security, Edge Functions and Gemini-based AI features, plus a Next.js admin) and a WhatsApp Doctor Appointment Agent (WhatsApp Cloud API, Next.js, Supabase, Google Calendar and Sheets sync).\n\nLet's discuss your project!\n${CONTACT}`,
    sources: ["Resume - Professional Summary"],
  },

  current: {
    answer: `Sushil's most recent role was Front-end Developer at Keuro Health and Technology LLP (September 2024 - September 2026), where he worked on the Riyaah e-commerce and OMS projects. He is now open to new opportunities in front-end and full-stack roles.\n\n${CONTACT}`,
    sources: ["Resume - Current Position"],
  },

  keuro: {
    answer: `At Keuro Health and Technology LLP (Keuro Digital, September 2024 - September 2026, Hybrid), Sushil worked on the Riyaah and OMS projects after they transitioned from FLOOID. Riyaah is a responsive, multi-language storefront whose mobile web experience matches the native app, with Algolia-powered search and full English and Arabic (RTL) support. He optimized data and image loading, bringing a ~50 MB API response down to under 300 KB and moving images to WebP, and reached Lighthouse Performance 80 and SEO 100. OMS is an admin panel for high-volume orders, the product catalog, dynamic banners and inventory, where he added client-side image and video compression to cut payload size and storage and bandwidth cost. He also improved accessibility to WCAG 2.1 AA, worked with managers and the design and backend teams in Agile sprints, and reviewed team pull requests.`,
    sources: ["Resume - Keuro Experience"],
  },

  flooid: {
    answer: `At FLOOID (Remote, August 2023 - August 2024), Sushil took over and built out Centrum Wealthverse, a fintech platform for real-time investment tracking, portfolio management and wealth analytics, with web and mobile apps live on the Play Store and App Store. He used list virtualization on web and mobile and code splitting for smooth, fast screens. He also built HerKey, an offline-first Progressive Web App for women professionals with strong Lighthouse scores, live on the Play Store and App Store, and was team lead for EV-Ready India (OMI Foundation), interactive EV dashboards for government stakeholders across multiple states.`,
    sources: ["Resume - FLOOID Experience"],
  },

  cloudberry: {
    answer: `At Cloudberry360 (September 2021 - July 2023), Sushil worked on the Apexx payment system dashboard in React.js for high-volume monthly transactions. He built a library of reusable React components used across projects, improved website performance and Lighthouse scores, delivered responsive cross-browser websites, and converted Figma designs into pixel-accurate code.`,
    sources: ["Resume - Cloudberry360 Experience"],
  },

  nvest: {
    answer: `At NVEST (September 2019 - July 2021), Sushil developed a Chrome browser extension for Ethereum transactions. He improved the interface for complex crypto transactions, integrated with the Ethereum blockchain and multiple DApps, implemented secure private key storage using AES encryption, and integrated multi-cryptocurrency payments with real-time exchange rates over WebSocket APIs.`,
    sources: ["Resume - NVEST Experience"],
  },

  crypto: {
    answer: `Sushil gained cryptocurrency and blockchain experience at NVEST. He developed a Chrome browser extension for Ethereum transactions, integrated it with multiple DApps, implemented secure private key storage and recovery using AES encryption, and built multi-cryptocurrency payments (Bitcoin, Ethereum and others) with real-time exchange rates over WebSocket APIs.`,
    sources: ["Resume - Crypto Experience"],
  },

  accessibility: {
    answer: `Sushil follows WCAG 2.1 AA guidelines and uses ARIA roles for better screen reader support. At Keuro he improved accessibility across platforms, expanding reach and supporting inclusive design.`,
    sources: ["Resume - Accessibility"],
  },

  testing: {
    answer: `Sushil has experience with Jest and React Testing Library for unit and component testing in React applications.`,
    sources: ["Resume - Testing Skills"],
  },

  agile: {
    answer: `Sushil works in Agile and Scrum teams, collaborating with design and backend teams and delivering releases on schedule.`,
    sources: ["Resume - Methodologies"],
  },

  location: {
    answer: `Sushil Sharma is based in Guwahati, Assam, India (PIN 781020). He has worked remotely and in hybrid setups, and previously in Bengaluru at Cloudberry360 and NVEST.`,
    sources: ["Resume - Location"],
  },

  hire: {
    answer: `Sushil Sharma is a Front-end Developer with 7 years of experience in React, Next.js and React Native, and has delivered projects for fintech, e-commerce, SaaS and government stakeholders. He is open to new front-end opportunities. Contact him at sushiluideveloper@gmail.com or +91-7892808101, or connect on LinkedIn: linkedin.com/in/sushil-sharma-ui-developer.`,
    sources: ["Resume - Contact & Summary"],
  },

  strengths: {
    answer: `Sushil's strengths include deep experience in the React ecosystem (React.js, Next.js, React Native), a strong focus on performance and accessibility (WCAG 2.1 AA), complex integrations (payments, blockchain, WhatsApp Cloud API, AI/LLM APIs), and Agile collaboration. He has delivered projects across fintech, e-commerce, government and SaaS.`,
    sources: ["Resume - Professional Summary"],
  },

  default: {
    answer: `I don't have specific information about that topic. However, you can reach out to Sushil directly for more details!\n\n${CONTACT}\n\nOr ask me about his skills, work experience, projects, education, or contact information.`,
    sources: ["Assistant"],
  },
};

// Check if question matches a pre-cached answer
export function getPrecachedAnswer(question) {
  const normalized = question.toLowerCase().trim();

  const patterns = [
    // Role-based questions (check FIRST)
    { match: /full.?stack|fullstack/i, key: "fullstack" },

    // Specific Technologies (check these before general skills)
    { match: /whatsapp|chatbot|chat.?bot|appointment|booking|institute|enquiry/i, key: "whatsapp" },
    { match: /\bai\b|llm|openai|gpt|vercel ai|tanstack ai|prompt|cursor|codex|claude/i, key: "ai" },
    { match: /devops|ci\/cd|docker|kubernetes|jenkins|aws|azure|gcp|cloud|deploy|infrastructure/i, key: "devops" },
    { match: /supabase|firebase|backend|database|server|postgres/i, key: "backend" },
    { match: /react|next\.?js|javascript|typescript|html|css|tailwind|frontend|front-end/i, key: "frontend" },
    { match: /test|jest|testing/i, key: "testing" },
    { match: /access|wcag|aria|screen.?reader|inclusive/i, key: "accessibility" },
    { match: /payment|razorpay|stripe|transaction|pay/i, key: "payments" },
    { match: /crypto|bitcoin|ethereum|blockchain|web3|dapp/i, key: "crypto" },

    // Experience (check before general skills)
    { match: /experience|work|job|career|history|years|how long/i, key: "experience" },
    { match: /keuro|riyaah|oms/i, key: "keuro" },
    { match: /flooid|herkey|centrum|ev.?ready/i, key: "flooid" },
    { match: /current|now|present|today|working|remote/i, key: "current" },
    { match: /cloudberry|apexx/i, key: "cloudberry" },
    { match: /nvest|chrome.?extension/i, key: "nvest" },

    // Projects
    { match: /project|built|develop|create|portfolio/i, key: "projects" },

    // Personal Info
    { match: /education|degree|college|university|study|qualification|mca|bca/i, key: "education" },
    { match: /contact|email|phone|reach|linkedin|connect|talk/i, key: "contact" },
    { match: /location|where|city|based|live|guwahati|bengaluru/i, key: "location" },

    // General
    { match: /^(who|about|tell|introduce|summary|describe|what does)/i, key: "about" },
    { match: /agile|scrum|methodology|team|collaborate/i, key: "agile" },
    { match: /hire|recruit|opportunity|job|position|available/i, key: "hire" },
    { match: /strength|good at|best|excel|strong/i, key: "strengths" },

    // General Skills (check LAST - this is a catch-all for skill-related questions)
    { match: /skill|tech|stack|expertise|technologies|proficient|capable/i, key: "skills" },

    // Catch-all for greetings and unclear questions
    { match: /^(hi|hello|hey|help|what can)/i, key: "default" },
  ];

  for (const pattern of patterns) {
    if (pattern.match.test(normalized)) {
      return precachedAnswers[pattern.key];
    }
  }

  // Return default response for unknown questions
  return precachedAnswers.default;
}
