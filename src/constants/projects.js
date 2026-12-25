import { projectImages } from "./assets";

export const PROJECTS = [
  {
    title: "Metajive — Enterprise Digital Agency Platform",
    image: projectImages.metajive,
    description: {
      summary:
        "Next.js App Router flagship site for an enterprise digital agency delivering applied AI, agentic commerce, and brand systems for clients like Google, Nike, Lyft, and HP—built to serve heavy motion and case-study media without stalling first paint.",
      features: [
        "Next.js App Router architecture with code-split case-study routes across 24+ enterprise projects",
        "Split-screen hero and interactive video reels with play/pause controls backed by AWS S3 media delivery",
        "Modular service and capability showcases covering Applied AI, Shopify E-Commerce, and HubSpot CRM",
        "HubSpot CRM lead capture, newsletter forms, and analytics wired into the contact funnel",
        "Microsoft Clarity, GTM, and OneSignal integrated with clean client-side script loading",
        "SEO and answer-engine optimization (SEO/AEO) metadata with responsive editorial typography",
      ],
    },
    url: "https://www.metajive.com/",
    technologies: {
      main: ["Next.js", "React", "TypeScript", "AWS S3"],
      others: ["HubSpot", "Clarity", "GTM", "SEO/AEO"],
    },
  },
  {
    title: "Goodee — Curated Sustainable Marketplace",
    image: projectImages.goodee,
    description: {
      summary:
        "Shopify storefront for a B Corp home and lifestyle marketplace: products from independent makers are sold alongside the impact values behind them, across currencies and languages, without the storefront turning into a plugin graveyard.",
      features: [
        "Symmetry theme extended with custom Liquid sections for maker stories, value badges, and editorial collections",
        "Per-maker impact attributes (natural materials, heritage craft, carbon reduction) surfaced on product and collection pages",
        "Multi-currency pricing and Weglot translation without duplicating catalog data",
        "Yotpo reviews and wishlist state kept consistent on cards, product pages, and quick views",
        "Klaviyo flows, Gorgias support, and Klarna checkout wired in through the theme instead of hard-coded scripts",
        "Consent-gated tag loading for GTM, Meta, and affiliate pixels to protect page speed and compliance",
      ],
    },
    url: "https://www.goodeeworld.com/",
    technologies: {
      main: ["Shopify", "Liquid", "JavaScript", "Klaviyo"],
      others: ["Weglot", "Yotpo", "Gorgias", "Klarna"],
    },
  },
  {
    title: "Lyxen — Independent Digital Studio",
    image: projectImages.lyxen,
    description: {
      summary:
        "Next.js studio site for an independent design and engineering practice. Case studies, expertise, a short journal, and a project brief sit on one restrained layout, with custom scroll motion and a studio assistant rather than a stack of third-party widgets.",
      features: [
        "App Router routes for Home, About, Work, Expertise, Thinking, Contact, and query-driven case studies",
        "Sticky showreel with pause and mute controls over a mapped route still",
        "Expertise menu covering websites, software, mobile apps, commerce, research, and design systems",
        "Work index and case pages keyed by project id, from Harbor House through Glasshouse",
        "Project brief form posting JSON to a contact endpoint, with typed failure states and a mail fallback",
        "Studio assistant wired to a chat endpoint, including copy for when the model is unavailable",
        "Custom wheel smoothing, scroll-linked background color, and View Transitions between pages",
      ],
    },
    url: "https://lyxensite-zeta.vercel.app/",
    technologies: {
      main: ["Next.js", "React", "JavaScript", "CSS"],
      others: ["View Transitions", "Vercel", "REST"],
    },
  },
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
];
