import { projectImages } from "./assets";

export const PROJECTS = [
  {
    title: "Automotive Parts Management Platform",
    image: projectImages.automotiveParts,
    description: {
      summary:
        "Production CRM/ERP for a European vehicle dismantler: every used part is born from a donor VIN, sits in a scanned bin, and only leaves stock when a marketplace line can be tied to a real OEM—not a similar make and model.",
      features: [
        "Donor intake captures VIN, generation, engine code, body, fuel, transmission, and mileage before any stock exists",
        "Dismantling orders create warehouse positions only from that vehicle's units, and a second run never duplicates them",
        "Search is OEM-first, then internal number; compatibility is treated as a hint, never as identity",
        "External warehouse sync keeps in-stock, reserved, and sold states aligned with location, price, and photos",
        "Marketplace orders, including eBay, match on part number; unconfirmed lines stay unmatched instead of being glued to a nearby SKU",
        "Bin-level storage with barcode scanning at the warehouse and the pickup counter",
        "Role-based view/create/edit/delete enforced in the data layer, across a three-language operator UI",
      ],
    },
    url: "",
    technologies: {
      main: ["TypeScript", "React", "PostgreSQL", "RBAC"],
      others: ["Barcode", "Marketplace Sync", "Inventory"],
    },
  },
  {
    title: "AI Content Moderation Platform",
    image: projectImages.aiContentModeration,
    description: {
      summary:
        "Multi-tenant moderation path for image and text uploads: each item is auto-approved, rejected, or held for a human before it can reach a community. A Go edge fronts Python inference workers; operators work from a policy and appeals console.",
      features: [
        "Presigned object-store uploads keep large media off the gateway",
        "Redis Streams fan out NSFW, hate-speech, and CLIP-embedding work in parallel",
        "pgvector catches re-uploaded abuse after filenames, crops, and light edits change",
        "Per-tenant thresholds, appeals, and HMAC-signed webhooks back into the product",
        "Circuit breakers and DLQ replay so a stalled worker does not stall the queue",
        "Prometheus through CloudWatch for latency, verdict mix, and tenant load",
        "Terraform-managed ECS Fargate so capacity follows upload volume",
      ],
    },
    url: "",
    technologies: {
      main: ["Go", "Python", "FastAPI", "PyTorch", "PostgreSQL"],
      others: ["Laravel", "Redis", "AWS ECS", "Terraform"],
    },
  },
  {
    title: "iARPT Audio Sessions (Retail)",
    image: projectImages.iarptAudio,
    description: {
      summary:
        "Android-first React Native storefront for curated audio-therapy sessions. Catalog, cart, and playback-ready screens follow the iARPT design system, and the client stays navigable while backend contracts were still moving.",
      features: [
        "Stack and tab navigation that keep purchase and playback as separate, recoverable journeys",
        "MobX stores for catalog, session, and cart so UI state stays deterministic under incomplete APIs",
        "Typed TypeScript screens aligned to the supplied red/white Figma package",
        "Playback-ready layouts shipped before media endpoints were fully frozen",
        "Cart-oriented purchase flow that can attach to the API without rewriting navigation",
        "Documented Metro/Android pipeline for repeatable QA builds",
      ],
    },
    url: "",
    technologies: {
      main: ["React Native", "TypeScript", "MobX", "React Navigation"],
      others: ["Android", "Figma"],
    },
  },
  {
    title: "Orbix — Intelligent Command Center",
    image: projectImages.orbix,
    description: {
      summary:
        "Operator command plane across Telegram, a NestJS API, and a web console: tasks, timed delivery, governed GPT-4 assistance, and webhook automations share one identity instead of living inside a single fragile bot.",
      features: [
        "One operator identity across the messenger and the console",
        "Channel adapter with Telegram in production and Discord attachable without rewriting the core",
        "Precision scheduling so reminders leave on time, not on the next poll",
        "GPT-4 as a governed assistant, with capabilities scoped per operator role",
        "BullMQ jobs on Redis, durable state in PostgreSQL through Prisma",
        "Outbound automations through signed webhooks, with a bilingual operator console",
      ],
    },
    url: "",
    technologies: {
      main: ["NestJS", "PostgreSQL", "Redis", "Prisma", "BullMQ"],
      others: ["Telegram", "Discord", "GPT-4"],
    },
  },
  {
    title: "Brown & White Noise Sleep",
    image: projectImages.whiteNoiseSleep,
    description: {
      summary:
        "Fall asleep faster with relaxing brown noise, white noise, and sleep sounds. A free sleep sounds app designed to help you sleep better, reduce stress, and block distractions using calming background noise.",
      features: [
        "Integrated Firebase for real-time analytics and user behavior tracking",
        "UXCam for session recording and UX optimization",
        "In-app purchase functionality with resolved performance issues",
        "Maintained 4.5-star rating on Google Play",
      ],
    },
    url: "https://play.google.com/store/apps/details?id=com.arthologicsoftware.relaxedsleep",
    technologies: {
      main: ["Flutter", "Firebase", "UXCam"],
      others: [],
    },
  },
  {
    title: "AI-Powered Personalized Recommendation App",
    image: projectImages.snaply,
    description: {
      summary:
        "A mobile app that provides personalized content recommendations based on user behavior. Analyzes clicks, views, and likes to deliver tailored content, helping users find what they want faster and increasing engagement.",
      features: [
        "Collaborative filtering and content-based recommendation algorithms",
        "Collected and processed user interaction data to train AI models",
        "Real-time recommendation updates based on user feedback",
        "Increased user engagement time by 30%",
        "Recommendation click-through rate improved by 25%",
      ],
    },
    url: "",
    technologies: {
      main: ["Flutter", "Python", "PostgreSQL"],
      others: [],
    },
  },
  {
    title: "SmartDoc – AI Productivity Assistant",
    image: projectImages.smartDocImg,
    description: {
      summary:
        "A mobile app that automates document classification and summarization to improve workplace productivity. Helps users quickly organize documents, extract key insights, and generate concise summaries.",
      features: [
        "AI-powered document classification using NLP techniques",
        "Automatic summarization for large documents and PDFs",
        "Dashboard with processed documents, summary highlights, and category insights",
        "Keyword search and quick export options",
        "Reduced document processing time by 30%",
        "Capable of summarizing 100+ pages in seconds",
      ],
    },
    url: "",
    technologies: {
      main: ["React", "Node.js", "Flutter", "Python", "PostgreSQL"],
      others: [],
    },
  },
  {
    title: "Custom API-Based Workflow Automation",
    image: projectImages.customApi,
    description: {
      summary:
        "An automated workflow to connect multiple SaaS applications that could not be handled with standard integrations. Manual processes caused delays and inconsistencies in data handling.",
      features: [
        "Custom workflow using n8n and Make.com with API integrations",
        "Connected multiple apps via REST APIs and Webhooks",
        "Automated data transfers, transformations, and multi-step actions",
        "Reduced manual work by 60%",
        "Ensured data consistency across systems",
      ],
    },
    url: "",
    technologies: {
      main: ["n8n", "Webhooks", "JSON", "Workflow Automation", "API Integration"],
      others: ["Multi-SaaS Automation", "Custom Triggers", "Data Transformation"],
    },
  },
  {
    title: "Data Integration & Reporting Automation",
    image: projectImages.reportingAutomation,
    description: {
      summary:
        "An automated workflow to collect data from multiple channels (Google Sheets, Airtable, Shopify, etc.) and generate weekly reports, eliminating manual data gathering and processing inefficiencies.",
      features: [
        "Automated workflow using n8n connecting multiple data sources",
        "Filtering, formatting, and consolidation into Google Sheets",
        "Automated weekly report delivery via email",
        "Reduced report preparation time by 80%",
        "Eliminated data errors completely",
      ],
    },
    url: "",
    technologies: {
      main: ["n8n", "Google Sheets", "Airtable", "Workflow Automation", "API Integration"],
      others: ["Webhooks", "Automated Reporting"],
    },
  },
  {
    title: "CartForge",
    image: projectImages.cartForgeCover,
    description: {
      summary:
        "Full retail stack with checkout, inventory variants, and ops dashboards—Redis-backed reads for snappy catalog pages.",
      features: [
        "Stripe Checkout and webhook-driven order state",
        "Variant matrix (size, color, bundle) without spreadsheet hacks",
        "Redis layer for hot product and cart fragments",
        "Sales snapshots and funnel-friendly analytics widgets",
      ],
    },
    url: "https://mern-e-commerce-store-8w0a.onrender.com/",
    technologies: {
      main: ["React", "Node.js", "MongoDB", "Stripe"],
      others: ["Redis", "Zustand", "Cloudinary"],
    },
  },
  {
    title: "CycleBill",
    image: projectImages.cycleBillCover,
    description: {
      summary:
        "Subscription lifecycle console—plans, trials, dunning-friendly webhooks, and customer portal flows on Next.js.",
      features: [
        "Stripe Billing primitives for monthly and annual plans",
        "Webhook idempotency and audit-friendly event log",
        "Theme-aware customer area (light / dark)",
        "Kinde-handled identities with minimal custom auth code",
      ],
    },
    url: "",
    technologies: {
      main: ["Next.js", "Stripe", "Prisma", "Kinde"],
      others: ["PostgreSQL", "Vercel", "Webhooks"],
    },
  },
  {
    title: "NestMap",
    image: projectImages.mernEstate,
    description: {
      summary:
        "Property discovery portal with map-aware search, rich galleries, and lead capture tuned for agents and renters.",
      features: [
        "Compound filters: price, beds, amenities, pet rules",
        "Map and list dual mode with geotagged listings",
        "Drag-and-drop media ordering for open houses",
        "Lead forms routed to CRM-friendly payloads",
      ],
    },
    url: "",
    technologies: {
      main: ["React", "Node.js", "MongoDB", "Firebase"],
      others: ["Map APIs", "Tailwind CSS", "Express"],
    },
  },
  {
    title: "PlayAxis",
    image: projectImages.gameHub,
    description: {
      summary:
        "Arcade lobby for quick sessions—TypeScript game shell with saved progress and shareable score cards.",
      features: [
        "Touch and keyboard controls with responsive canvas layouts",
        "Local progress checkpoints between sessions",
        "Social share hooks for highlights",
        "Vercel-friendly static + edge delivery",
      ],
    },
    url: "https://game-hub-two-zeta.vercel.app/",
    technologies: {
      main: ["React", "TypeScript", "Vite", "Vercel"],
      others: ["Canvas API", "PWA-ready"],
    },
  },
];
