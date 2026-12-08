export const PROFILE = {
  name: 'BALAJI R',
  role: 'Software & Mobile App Developer',
  roles: [
    'Software & Mobile App Developer',
    'Flutter, Riverpod & Supabase Architect',
    'Next.js & Offline-First AI Builder',
  ],
  subRole: 'Flutter • Dart • Next.js • Supabase',
  location: 'Ponneri, Chennai, Tamil Nadu',
  phone: '+91 93843 32235',
  phoneRaw: '919384332235',
  whatsappUrl: 'https://wa.me/919384332235',
  email: 'itzbalajir@gmail.com',
  github: 'https://github.com/balajidot',
  website: 'https://meenmart.in',
  playStore: 'https://play.google.com/store/apps/details?id=com.meenmart.app',
  myPurseRepo: 'https://github.com/balajidot/my-purse-app',
  resumeUrl: '/Balaji_R_Resume.pdf',
  photoUrl: '/balaji-profile.webp',
  summary:
    'B.Sc. Computer Science graduate (2024) building and shipping production mobile and web software with Flutter, Riverpod, Supabase (PostgreSQL), and Next.js. Sole architect of MeenMart (live on Google Play) and My Purse (offline-first AI finance app with ML Kit OCR), backed by 1.5 years of corporate client operations.',
};

export const HERO_METRICS = [
  { target: 500, decimals: 0, suffix: '+', label: 'Play Store Downloads' },
  { target: 454, decimals: 0, suffix: '', label: 'Registered Users' },
  { target: 5.0, decimals: 1, suffix: '★', label: 'Rating (56 Orders)' },
  { target: 6, decimals: 0, suffix: ' Apps', label: 'Shipped Systems' },
];

export const MEENMART_MODULES = [
  {
    id: 'customer',
    name: 'Customer App',
    badge: 'v1.0.0+30 • Play Store',
    summary:
      'Bilingual Tamil/English storefront with voice search, smart portion calculator, live market feed, GPS tracking, PDF invoices, Cashfree/Razorpay, and atomic wallet.',
    stack: ['Flutter', 'Riverpod', 'GoRouter', 'Razorpay', 'Cashfree', 'FCM'],
  },
  {
    id: 'admin',
    name: 'Admin App',
    badge: 'v1.0.1+3 • Split APKs',
    summary:
      'Biometric-locked operations control center featuring interactive growth charts, order heatmaps, item-wise weighing scale proof upload, live customer radar, and push broadcasts.',
    stack: ['Flutter', 'fl_chart', 'local_auth', 'flutter_map', 'Image Compress'],
  },
  {
    id: 'store',
    name: 'Store & Partner App',
    badge: 'v2.1.0+3 • Role-Based',
    summary:
      'Store Manager, Delivery Partner & Marketing Staff operations with packing verification, dual scale photo proof, selfie + GPS check-in attendance, and COD cashflow.',
    stack: ['Flutter', 'Geolocator', 'Role Access', 'Audio Alerts'],
  },
  {
    id: 'web',
    name: 'Next.js Web Storefront',
    badge: 'meenmart.in • Live SSR',
    summary:
      'SEO-optimized Next.js 16 SSR commerce site with dynamic fish/category routes, Cashfree server checkout API, live order tracking, and Google OAuth compliant legal pages.',
    stack: ['Next.js 16', 'React 19', 'Tailwind 4', 'Leaflet', 'Supabase'],
  },
  {
    id: 'hub',
    name: 'Partners Hub & Cloud',
    badge: 'Edge Functions + RLS',
    summary:
      'React + Firebase 3-partner settlement ledger backed by Deno/TypeScript Supabase Edge Functions (HMAC-SHA256 webhooks, refunds) and PostgreSQL Row-Level Security.',
    stack: ['React 19', 'Vite', 'Firebase', 'Deno Edge Functions', 'PostgreSQL RLS'],
  },
];

export const MY_PURSE_HIGHLIGHTS = [
  {
    title: 'Google ML Kit OCR Scanner',
    detail: 'Extracts amounts, merchants, and UPI references automatically from GPay, PhonePe, and Paytm screenshots with duplicate detection.',
  },
  {
    title: 'Syncfusion PDF Statement Importer',
    detail: 'Parses multi-page bank & UPI PDF statements directly into structured transactions with smart duplicate filtering.',
  },
  {
    title: 'Offline-First Isar + Cloud Firestore Sync',
    detail: 'Instant local persistence with Isar NoSQL paired with bidirectional Cloud Firestore synchronization and Google Sign-In.',
  },
  {
    title: 'Biometric Lock, Charts & AI Chat',
    detail: 'PIN/biometric security (local_auth), interactive fl_chart analytics, voice input (speech_to_text), and an AI financial chat assistant.',
  },
];

export const MEENMART_ARCH_STEPS = [
  {
    layer: 'Client Surfaces',
    title: '3 Flutter Apps + Next.js SSR Web',
    detail: 'Customer App, Admin App, Store/Partner App & meenmart.in storefront synced with Riverpod & GoRouter.',
  },
  {
    layer: 'Security & API',
    title: 'Deno Edge Functions + HMAC-SHA256',
    detail: 'Server-side Cashfree session creation, Razorpay signature verification, and automated refund workflows.',
  },
  {
    layer: 'Database & Realtime',
    title: 'PostgreSQL RLS + Live Order CDC',
    detail: 'Row-Level Security policies per user/staff role with instant order status streaming & FCM push alerts.',
  },
  {
    layer: 'Release & Ops',
    title: 'Play Store (.aab) + Scale Proof',
    detail: 'ProGuard/R8 obfuscated builds, item-wise compressed weighing scale proofs & automated PDF invoices.',
  },
];

export const MY_PURSE_ARCH_STEPS = [
  {
    layer: 'Input Layer',
    title: 'UPI Screenshots & Bank PDFs',
    detail: 'Accepts shared images from GPay/PhonePe/Paytm plus multi-page PDF bank statements.',
  },
  {
    layer: 'On-Device Parsing',
    title: 'Google ML Kit OCR + Syncfusion PDF',
    detail: 'Extracts amounts, merchants, dates & UPI Ref IDs offline with duplicate transaction filtering.',
  },
  {
    layer: 'Storage & Sync',
    title: 'Isar Local NoSQL ⇄ Cloud Firestore',
    detail: 'Zero-latency local reads/writes paired with bidirectional Firebase Auth & Firestore cloud backup.',
  },
  {
    layer: 'Intelligence & Lock',
    title: 'Biometric Auth, Charts & AI Chat',
    detail: 'Protected via local_auth PIN/biometrics with fl_chart insights, voice input & AI financial chat.',
  },
];

export const SKILL_PROOFS = {
  Flutter: 'Built 4 production Flutter apps across MeenMart (Customer, Admin, Store) and My Purse.',
  Dart: 'Engineered modular Riverpod state controllers, offline parsers, and typed domain models.',
  Riverpod: 'Managed reactive cart-to-auth state sync, live order streams, and provider invalidation.',
  GoRouter: 'Implemented auth-guarded deep linking and shell navigation across mobile screens.',
  'Google ML Kit OCR': 'Built an automated UPI receipt scanner extracting amount, merchant & ref IDs in My Purse.',
  'Local Auth': 'Added biometric/PIN security gates in both MeenMart Admin and My Purse.',
  'Play Console (.aab)': 'Published signed, R8-obfuscated Android App Bundles with 500+ Play Store downloads.',
  'Next.js 16': 'Built SEO-indexed dynamic fish/category SSR storefront pages at meenmart.in.',
  'React 19': 'Developed interactive storefront components and the MeenMart Partners Settlement Hub.',
  'Tailwind CSS': 'Crafted responsive mobile-first interfaces across Next.js and Vite web apps.',
  Vite: 'Bundled the React + Firebase Partners Hub and high-speed SPA deployments.',
  'REST APIs': 'Integrated Cashfree/Razorpay payment APIs, geocoding, and server verification endpoints.',
  'Leaflet / Maps': 'Built interactive delivery zone pin-drop pickers and live fleet tracking maps.',
  Supabase: 'Powered MeenMart auth, PostgreSQL database, storage buckets, and live CDC streams.',
  'PostgreSQL & RLS': 'Configured table-level Row-Level Security and composite B-tree performance indexes.',
  'Deno Edge Functions': 'Wrote TypeScript Edge Functions for payment verification, webhooks, refunds & push.',
  'Firebase (FCM, Crashlytics)': 'Handled push notifications, live crash diagnostics, and RTDB partner ops.',
  'Cloud Firestore': 'Engineered bidirectional cloud sync for My Purse transactions and settings.',
  'Isar NoSQL': 'Delivered instant offline-first local database persistence in My Purse.',
  OOPs: 'Applied clean encapsulation, model abstraction, and modular repository patterns (B.Sc. CS).',
  DBMS: 'Designed normalized relational schemas, foreign keys, triggers, and indexed queries.',
  SQL: 'Wrote PostgreSQL queries, RPC functions, and security policy checks.',
  'Data Structures': 'Used maps, sets, trees, and deduplication filters for fast catalog & PDF parsing.',
  'Razorpay & Cashfree PG': 'Integrated dual online payment gateways with server-side HMAC verification.',
  'Git & GitHub': 'Maintained multi-repo version history across 5+ production repositories.',
  'Client & KYC Operations': '1.5 years at Shriram Finance handling lead generation, client onboarding & KYC.',
};

export const SKILL_GROUPS = [
  {
    code: '01 / MOBILE',
    title: 'Mobile & Cross-Platform',
    items: ['Flutter', 'Dart', 'Riverpod', 'GoRouter', 'Google ML Kit OCR', 'Local Auth', 'Play Console (.aab)'],
  },
  {
    code: '02 / WEB',
    title: 'Web & Frontend',
    items: ['Next.js 16', 'React 19', 'Tailwind CSS', 'Vite', 'REST APIs', 'Leaflet / Maps'],
  },
  {
    code: '03 / CLOUD & DB',
    title: 'Backend, Cloud & Databases',
    items: ['Supabase', 'PostgreSQL & RLS', 'Deno Edge Functions', 'Firebase (FCM, Crashlytics)', 'Cloud Firestore', 'Isar NoSQL'],
  },
  {
    code: '04 / CORE & OPS',
    title: 'CS Fundamentals, Payments & Ops',
    items: ['OOPs', 'DBMS', 'SQL', 'Data Structures', 'Razorpay & Cashfree PG', 'Git & GitHub', 'Client & KYC Operations'],
  },
];

export const EXPERIENCE = [
  {
    role: 'Founder & Lead Mobile App Developer',
    org: 'MeenMart Ecosystem',
    period: 'Feb 2026 – Dec 2026',
    location: 'Ponneri / Chennai',
    points: [
      'Architected, built, and shipped a 5-product seafood commerce platform (3 Flutter apps, Next.js storefront, React/Firebase Partner Hub) to Google Play Store.',
      'Implemented server-verified Cashfree & Razorpay HMAC-SHA256 webhooks via Deno Supabase Edge Functions under PostgreSQL Row-Level Security.',
      'Scaled to 454 registered users, 500+ Play Store downloads, 56 fulfilled orders, and a 5.0★ rating.',
    ],
  },
  {
    role: 'Relationship Executive',
    org: 'Shriram Finance Ltd',
    period: 'Jul 2024 – Jan 2026',
    location: 'Ponneri, Tamil Nadu',
    points: [
      'Lead Generation & Client Acquisition: Prospected retail and small-business leads, explained financial products, and converted prospects to achieve monthly branch growth targets.',
      'Client Handling & Onboarding: Acted as primary customer point of contact, resolving queries promptly and guiding clients smoothly through onboarding.',
      'KYC & Documentation Compliance: Executed end-to-end KYC verification, eligibility checks, and loan documentation processing with high accuracy.',
    ],
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Science (B.Sc.) in Computer Science',
  college: 'L.N. Government College, Ponneri – 601204',
  period: '2021 – 2024',
  score: 'Aggregate: 73%',
  languages: ['Tamil (Native)', 'English (Working Proficiency)', 'Telugu (Beginner)'],
};
