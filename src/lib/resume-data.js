// Sushil Sharma's Resume Data for RAG
export const resumeData = `
# Sushil Sharma
## Front-end Developer | React, Next.js, React Native | AI-Assisted Development

**Location:** Guwahati, India 781020
**Phone:** +91-7892808101
**Email:** sushiluideveloper@gmail.com
**LinkedIn:** linkedin.com/in/sushil-sharma-ui-developer
**Portfolio:** sushildev.neeed.in

---

## Professional Summary

Front-end Developer with 7 years of experience building React, Next.js and React Native products for fintech, e-commerce and SaaS. Works across performance, accessibility (WCAG 2.1 AA), multilingual and RTL interfaces, payment flows and real-time dashboards. Comfortable owning a project from the first commit and working directly with clients, managers and designers. Also designs and builds backend and AI features with Supabase and LLM APIs, using AI coding tools alongside his own coding, testing and review. Open to new front-end opportunities.

---

## Technical Skills

- **Core:** React.js, Next.js, React Native (Expo), TypeScript, JavaScript (ES6+), HTML5, CSS3
- **UI and State:** Tailwind CSS, NativeWind, Shadcn UI, TanStack Query, Zustand, Recharts, Storybook, Figma
- **Quality and Performance:** Lighthouse and Core Web Vitals, code splitting, virtualization, client-side caching, WCAG 2.1 AA and ARIA, i18n (English and Arabic RTL), PWA, Jest, React Testing Library
- **Integrations:** REST, WebSocket, OAuth, Algolia, Razorpay, Stripe, Firebase, Clerk, WhatsApp Cloud API, Google Calendar and Sheets APIs
- **Backend and AI (with AI coding tools):** Supabase (Auth, Postgres, RLS, Edge Functions), Gemini Flash models via Vercel AI SDK, structured output, prompt engineering, TanStack AI, MCP
- **Tools:** Claude Code, Cursor, Codex, Git, Chrome extensions

---

## Professional Experience

### Front-end Developer at Keuro Health and Technology LLP (Keuro Digital), Hybrid
**September 2024 - September 2026**
Riyaah and OMS projects, transitioned from FLOOID.

- **Riyaah E-commerce:** Built a responsive, multi-language storefront whose mobile web experience matches the native app, with Algolia-powered search and full English and Arabic (RTL) support.
- Optimized data and image loading, bringing a ~50 MB API response down to under 300 KB and moving images to WebP; reached Lighthouse Performance 80 and SEO 100.
- **OMS Order Management:** Built an admin panel for managing high-volume orders, product catalog, dynamic banners and inventory, with streamlined workflows.
- Optimized image and video uploads with client-side compression (images converted to WebP), reducing payload size and storage and bandwidth cost.
- Improved accessibility to WCAG 2.1 AA standards across platforms, widening reach and supporting inclusive design.
- Worked with managers and the design and backend teams in Agile sprints, reviewed team pull requests and delivered releases on schedule.

---

### Front-end Developer at FLOOID (Remote)
**August 2023 - August 2024**

- **Centrum Wealthverse:** Took over and built out a fintech platform (web and mobile apps, live on the Play Store and App Store) for real-time investment tracking, portfolio management and wealth analytics. Improved performance with list virtualization on web and mobile, making the heaviest screens smooth, and used code splitting for faster loads.
- **HerKey:** Built an offline-first Progressive Web App for women professionals (job matching, mentorship) with strong Lighthouse scores; the product is live on the Play Store and App Store.
- **EV-Ready India (OMI Foundation):** Team lead for interactive dashboards visualizing EV ecosystem metrics, supporting data-driven policy decisions for government stakeholders across multiple states.

---

### Front-end Developer at Cloudberry360 (Bengaluru, India)
**September 2021 - July 2023**

- **Apexx:** Led front-end development of an internal payment dashboard in React.js for high-volume monthly transactions; real-time data visualization cut payment monitoring time.
- Built a library of reusable React components used across projects, reducing development time and keeping UI consistent.
- Improved performance on client websites, raising Lighthouse scores and reducing bounce rates.
- Worked with clients, managers and designers to deliver responsive, cross-browser sites (Chrome, Firefox, Safari, Edge) from Figma designs.

---

### Front-end Developer at NVEST (Bengaluru, India)
**September 2019 - July 2021**

- Developed a Chrome extension for Ethereum transactions serving a growing user base.
- Improved the interface for complex crypto transactions, reducing user errors and transaction completion time.
- Integrated the Ethereum blockchain and multiple DApps; secured private key storage and recovery with AES encryption.
- Integrated multi-cryptocurrency payments (Bitcoin, Ethereum and others) with real-time exchange rates over WebSocket APIs.

---

## Projects

Private working projects: live walkthroughs with a test account available on request.

### NeeedFit: Fitness Instructor Marketplace (demo on request)
React Native (Expo SDK 54), Expo Router, TypeScript, NativeWind, React Query, Zustand, Supabase, Gemini, Next.js. Backend and AI built with AI coding tools.
- Mobile marketplace connecting gym instructors with clients: instructor discovery, applications, enrollment, reviews, a workout plan builder and workout session tracking.
- AI workout and diet plan generation and food-photo scanning on Supabase Edge Functions with Gemini Flash models and the Vercel AI SDK, built with AI coding tools. Output is schema-validated, and code expands AI-generated plan blocks into full plans to keep cost per plan low.
- Guardrails: server-side exercise pre-filtering, checks for invalid AI-returned exercise IDs, medical-condition safety rules, per-user scan credits with atomic updates, and body photos analyzed and discarded.
- Supabase Auth (Google OAuth), row-level security on every table and media uploads through Cloudinary. Next.js admin dashboard with money actions (refunds, wallet credit, payouts) kept manual behind a two-step confirm.

### WhatsApp Doctor Appointment Agent (demo on request)
WhatsApp Cloud API, Next.js, Supabase, Google Calendar API, Google Sheets API. Backend built with AI coding tools.
- Patients book, view and cancel appointments using interactive lists and buttons, with live slot availability and returning-patient recognition.
- Doctors register (registration number and signature) and manage their schedule from chat: view today or the week, block time, mark visits complete and send prescriptions.
- Generates a prescription PDF with a unique Rx number and the doctor's signature, delivered to the patient on WhatsApp.
- Next.js and Supabase admin dashboard with a calendar view and analytics on appointments, patient status and show-up rate; syncs bookings to Google Calendar and logs them to Google Sheets through a service account.

---

## Education

### Master of Computer Applications (MCA)
New Horizon College of Engineering, Bengaluru | 2018

### Bachelor of Computer Applications (BCA)
Asian Institute of Management And Science, Guwahati | 2014
`;
