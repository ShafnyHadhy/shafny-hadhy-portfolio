import type { Project } from './models'
import { screenshots } from './screenshots'

export const featuredIds = [10, 4, 1, 12, 13, 11]

export const projects: Project[] = [
  {
    id: 11,
    slug: "atlas-workflow-automation",
    title: "Atlas Workflow Automation",
    context: "Personal project · In development",
    does: "Multi-tenant workflow automation platform currently in active development with Laravel, React, and PostgreSQL.",
    category: "Automation & AI",
    eyebrow: "In active development",
    problem: "Teams need repeatable business automations where each organization's workflows, documents, and execution records stay strictly scoped to its own workspace.",
    solution: "I’m building a workspace editor where teams can change a workflow draft without replacing the published version. Execution is still planned.",
    tech: ["Laravel", "React", "TypeScript", "Inertia.js", "PostgreSQL", "Docker"],
    implementation: "in-development",
    deployment: {
      state: "unknown"
    },
    links: [
      {
        kind: "github",
        href: "https://github.com/ShafnyHadhy/atlas-workflow-automation",
        label: "Source code"
      }
    ],
    contribution: {
      kind: "solo"
    },
    details: [
      {
        heading: "Implemented foundation",
        items: [
          "Configured the Laravel 13, Inertia.js, and React (TypeScript) application backed by PostgreSQL in Docker Compose.",
          "Set up authentication along with two-factor authentication and passkey schema support.",
          "Built workspace creation, active-workspace selection, and route-level access checks through workspace.access middleware.",
          "Connected a React Flow editor to Laravel through Inertia. The editor supports graph changes, saving drafts and publishing versions."
        ]
      },
      {
        heading: "Planned next",
        items: [
          "The initial execution design calls for a linear, synchronous run. Execution history, queued workers and AI/OCR nodes remain future work."
        ]
      }
    ]
  },
  {
    id: 12,
    slug: "solar-link-co-op",
    title: "Solar Link Co-op",
    context: "Team project",
    does: "Mobile app for coordinating shared community solar assets, energy allocations, and maintenance tickets.",
    category: "Mobile App",
    eyebrow: "Community energy",
    problem: "Shared solar co-operatives involve multiple participant roles that require separate views and permissions across asset tracking, energy offers, allocation requests, and fault reporting.",
    solution: "Built an Expo and React Native application with Expo Router, Clerk authentication, Zustand state management, and a PostgreSQL schema managed via Drizzle ORM.",
    tech: ["React Native", "Expo", "TypeScript", "PostgreSQL", "Drizzle ORM"],
    implementation: "implemented",
    deployment: {
      state: "unknown"
    },
    links: [
      {
        kind: "github",
        href: "https://github.com/ShafnyHadhy/solar-link-co-op-app",
        label: "Source code"
      }
    ],
    contribution: {
      kind: "team-only"
    },
    details: [
      {
        heading: "What the team implemented",
        items: [
          "Modeled four role workflows (manager, solar owner, household, technician) in PostgreSQL using enum-constrained Drizzle ORM schemas for assets, offers, requests, tickets, and notifications.",
          "Integrated Clerk authentication with secure token storage and file-based navigation via Expo Router.",
          "Added automated test scripts covering auth and roles, per-role workflows, input validations, and database integrity."
        ]
      }
    ]
  },
  {
    id: 13,
    slug: "invoice-reader",
    title: "Invoice Reader",
    context: "Solo project",
    does: "Web application that extracts structured fields from uploaded invoice images using the Google Gemini API.",
    category: "Automation & AI",
    eyebrow: "Document extraction",
    problem: "Invoice details often arrive as document images that someone has to read and re-type into accounting or tracking logs by hand.",
    solution: "Built a Laravel and React application where users upload an invoice file, inspect fields extracted through the Gemini API, and save the confirmed record to MySQL.",
    tech: ["Laravel", "React", "Inertia.js", "MySQL", "Tailwind CSS", "Gemini API"],
    implementation: "implemented",
    deployment: {
      state: "unknown"
    },
    links: [
      {
        kind: "github",
        href: "https://github.com/ShafnyHadhy/invoice-reader-laravel",
        label: "Source code"
      }
    ],
    contribution: {
      kind: "solo"
    },
    details: [
      {
        heading: "What I built",
        items: [
          "Implemented invoice upload handling and a dedicated GeminiInvoiceExtractor service in Laravel to parse structured invoice data.",
          "Built a React review flow via Inertia.js so extracted fields can be checked before saving.",
          "Persisted confirmed entries as structured MySQL transactions displayed in a dashboard view."
        ]
      }
    ]
  },
  {
    id: 10,
    slug: "job-board",
    title: "Jobboard SaaS Platform",
    context: "Solo project",
    popupContext: "Solo project · Backend API",
    does: "Multi-role job board REST API with PostgreSQL full-text search, Redis caching, and Docker Compose.",
    category: "Web App",
    eyebrow: "Backend API",
    problem: "Job boards combine public filtered listings, separate employer and applicant permissions, duplicate-application checks, and rate protection on auth and submission endpoints.",
    solution: "Developed a Node.js and Express REST API backed by PostgreSQL and Prisma, adding Redis for query caching and route-specific rate limits alongside JWT authentication.",
    tech: ["Node.js", "Express", "JavaScript", "PostgreSQL", "Prisma", "Redis", "Docker", "JWT"],
    implementation: "implemented",
    deployment: {
      state: "owner-confirmed",
      backend: "active"
    },
    links: [
      {
        label: "Open frontend",
        href: "https://jobboard-api-navy.vercel.app/",
        frontendCheckedOn: "2026-12-16",
        kind: "site"
      },
      {
        label: "Source code",
        href: "https://github.com/ShafnyHadhy/jobboard-api",
        kind: "github"
      }
    ],
    contribution: {
      kind: "solo"
    },
    screenshot: screenshots['job-board'],
    details: [
      {
        heading: "Implementation details",
        items: [
          "Modeled Users, Companies, Jobs, Applications, and Notifications in PostgreSQL via Prisma 7, enforcing one application per user per job with a database unique constraint.",
          "Implemented JWT authentication (bcryptjs) and middleware separating EMPLOYER and JOBSEEKER permissions.",
          "Added PostgreSQL tsvector full-text search with a GIN index, plus single-column indexes on job title, location, status and company.",
          "Added Redis cache-aside on GET /api/jobs (5-minute TTL with write invalidation) and fixed-window rate limits on auth and application routes.",
          "Added structured JSON request logs capturing method, path, status, latency, request ID, and user context, packaged with a Dockerfile and Docker Compose."
        ]
      }
    ]
  },
  {
    id: 1,
    slug: "carebridge",
    title: "CareBridge",
    context: "Team project · Appointment & telemedicine services",
    does: "Microservices healthcare web application routing patient, doctor, appointment, and telemedicine services via an API gateway.",
    category: "Web App",
    eyebrow: "Team project",
    problem: "Healthcare portals span distinct domains—patient profiles, doctor availability, bookings, video consultations, and payments—that quickly tangle together inside a single monolith.",
    solution: "The platform's backend is structured as independent Node.js and Express services behind an Express API gateway, backed by MongoDB and packaged with Docker Compose.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Docker", "Tailwind CSS"],
    implementation: "implemented",
    deployment: {
      state: "unknown"
    },
    links: [
      {
        label: "Source code",
        href: "https://github.com/ShafnyHadhy/health_care_appointment-microservices.git",
        kind: "github"
      }
    ],
    contribution: {
      kind: "team",
      responsibilities: [
        "Developed the telemedicine service and implemented most of the appointment service. A teammate also contributed to its controller; the services communicate through REST APIs."
      ]
    }
  },
  {
    id: 2,
    slug: "finflow",
    title: "FinFlow",
    context: "Team project",
    does: "Personal finance dashboard for tracking income and expenses with automated transaction categorization.",
    category: "Web App",
    eyebrow: "Finance tracker",
    problem: "Tracking personal income and expenses across categories requires repetitive manual entry when transactions and bank updates live in separate tools.",
    solution: "Built a React and TypeScript dashboard backed by Laravel and MySQL, using n8n workflows to categorize transactions and trigger alerts.",
    tech: ["React", "TypeScript", "Laravel", "MySQL", "Tailwind CSS", "n8n"],
    implementation: "implemented",
    deployment: {
      state: "unknown"
    },
    links: [],
    contribution: {
      kind: "team-only"
    },
    details: [
      {
        heading: "What was built",
        items: [
          "Implemented responsive income and expense views in React, TypeScript, and Tailwind CSS with chart-based spending breakdowns.",
          "Built REST endpoints and relational models in Laravel (Eloquent ORM) and MySQL.",
          "Connected n8n workflows to automate transaction categorization and notification rules."
        ]
      }
    ]
  },
  {
    id: 3,
    slug: "revolve",
    title: "Revolve",
    context: "Team project",
    does: "Product lifecycle app for tracking owned items, requesting repairs, and finding certified recyclers.",
    category: "Web App",
    eyebrow: "Service platform",
    problem: "Product owners rarely have one place to keep warranty or service history and connect with nearby repair shops or certified recyclers.",
    solution: "ReVolve pairs a React frontend with Express and MongoDB workflows, supporting OTP-verified accounts, service request forms, provider dashboards, and Google Maps provider lookup.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Google Maps API"],
    implementation: "implemented",
    deployment: {
      state: "unknown"
    },
    links: [
      {
        kind: "site",
        href: "https://revolve-af.vercel.app/",
        label: "Project website"
      },
      {
        kind: "github",
        href: "https://github.com/ShafnyHadhy/AF-frontend-react",
        label: "Source code"
      }
    ],
    contribution: {
      kind: "team",
      responsibilities: [
        "Developed repairer-facing workflows and screens.",
        "Implemented map-related functionality.",
        "Contributed to the MERN-stack application."
      ]
    },
    screenshot: screenshots['revolve'],
    details: [
      {
        heading: "What was built",
        items: [
          "Implemented user registration, login, and OTP verification along with role-based dashboards for customers, service providers, and admins.",
          "Built product lifecycle views and request forms to submit and track repair or recycling jobs.",
          "Integrated the Google Maps API for location selection and nearby service provider discovery."
        ]
      }
    ]
  },
  {
    id: 4,
    slug: "cocosmart",
    title: "CocoSmart",
    context: "Team project · Team Lead",
    does: "Team-built coconut plantation management web app covering inventory, marketplace orders, and finance tracking.",
    category: "Web App",
    eyebrow: "Team project",
    solution: "A MERN web application that combines a product marketplace with plantation operations, including a finance module for income, expenses and reports.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Supabase Storage"],
    implementation: "implemented",
    deployment: {
      state: "owner-confirmed",
      backend: "active"
    },
    links: [
      {
        label: "Open frontend",
        href: "https://cocosmart.vercel.app/",
        frontendCheckedOn: "2026-12-16",
        kind: "site"
      },
      {
        label: "Frontend source",
        href: "https://github.com/ShafnyHadhy/cocosmart-frontend",
        kind: "github"
      },
      {
        label: "Backend source",
        href: "https://github.com/ShafnyHadhy/cocosmart-backend",
        kind: "github"
      }
    ],
    contribution: {
      kind: "team",
      responsibilities: [
        "Led the five-member team: coordination, pull request reviews, merge conflicts and integration.",
        "Aligned the system architecture and database schema across team modules.",
        "Set up the initial authentication; a teammate later wrote or extended most of the current implementation.",
        "Built backend validation connected to RESTful APIs.",
        "Developed marketplace features and the finance module."
      ]
    },
    screenshot: screenshots['cocosmart']
  },
  {
    id: 5,
    slug: "billout",
    title: "BillOut",
    context: "Academic · Team project",
    does: "PHP and MySQL web app for organizing recurring bills, payment statuses, and upcoming event reminders.",
    category: "Web App",
    eyebrow: "Academic project",
    problem: "Tracking recurring utility bills and scheduled obligations manually makes it easy to miss upcoming due dates.",
    solution: "A server-rendered PHP and MySQL web application with user authentication and CRUD workflows for bills and event reminders.",
    tech: ["PHP", "MySQL", "HTML", "CSS", "Bootstrap"],
    implementation: "implemented",
    deployment: {
      state: "unknown"
    },
    links: [
      {
        kind: "github",
        href: "https://github.com/ShafnyHadhy/online-bill-and-event-reminder",
        label: "Source code"
      }
    ],
    contribution: {
      kind: "team",
      responsibilities: [
        "User account management",
        "Authentication",
        "Database operations and integration"
      ]
    },
    details: [
      {
        heading: "What was built",
        items: [
          "Implemented server-side request handling and session-based user authentication in PHP.",
          "Implemented MySQL database operations for user accounts, recurring bills, and event schedules.",
          "Built responsive pages and forms using HTML, CSS, and Bootstrap."
        ]
      }
    ]
  },
  {
    id: 6,
    slug: "ibank",
    title: "iBank",
    context: "Academic · Team project",
    does: "Java MVC online banking web application for managing accounts, fund transfers, bill payments, and offers.",
    category: "Web App",
    eyebrow: "Academic project",
    problem: "Academic banking coursework project modeling account management, fund transfers, bill payments, and administrative maintenance inside a structured MVC architecture.",
    solution: "A Java web application with JSP views, Servlet controllers, and MySQL persistence covering customer transactions and admin management.",
    tech: ["Java", "JSP", "Servlets", "MySQL", "HTML", "CSS", "Bootstrap"],
    implementation: "implemented",
    deployment: {
      state: "unknown"
    },
    links: [
      {
        kind: "github",
        href: "https://github.com/ShafnyHadhy/online-banking-system",
        label: "Source code"
      }
    ],
    contribution: {
      kind: "team",
      responsibilities: [
        "User management and authentication",
        "Account management functionality",
        "Java, JSP and MySQL implementation"
      ]
    },
    details: [
      {
        heading: "What was built",
        items: [
          "Separated business logic, routing, and presentation using the MVC pattern with Java Servlets and JSP.",
          "Implemented user management, accounts, fund transfers, bill payments, bill categories, and promotional offers backed by MySQL.",
          "Built separate session views for regular banking users and administrators."
        ]
      }
    ]
  },
  {
    id: 7,
    slug: "taskify",
    title: "Taskify",
    context: "Solo project",
    does: "Server-rendered task and category manager built with Laravel, Blade templates, and MySQL.",
    category: "Web App",
    eyebrow: "Web application",
    problem: "Needed a straightforward task tracker with user authentication, categorized task ownership, and an administrative overview.",
    solution: "Built a Laravel application using Eloquent ORM, resource controllers, Blade views, and MySQL to manage categories and tasks.",
    tech: ["Laravel", "Blade", "MySQL"],
    implementation: "implemented",
    deployment: {
      state: "unknown"
    },
    links: [
      {
        kind: "github",
        href: "https://github.com/ShafnyHadhy/task-management-laravel",
        label: "Source code"
      }
    ],
    contribution: {
      kind: "solo"
    },
    details: [
      {
        heading: "What I built",
        items: [
          "Set up Laravel authentication, profile editing, and role-protected user and admin dashboards.",
          "Implemented RESTful resource controllers for tasks and categories using Eloquent relationships in MySQL.",
          "Built server-rendered views using Blade templates and Tailwind CSS."
        ]
      }
    ]
  },
  {
    id: 8,
    slug: "mindly",
    title: "Mindly",
    context: "Solo project",
    does: "Native Android personal wellness app built in Kotlin with mood charts, habit lists, and scheduled reminders.",
    category: "Mobile App",
    eyebrow: "Android app",
    problem: "Personal wellness trackers need fast local logging, visual mood summaries, and background reminders that continue working offline.",
    solution: "Built a native Android app in Kotlin using XML layouts, RecyclerView lists, local Gson persistence, MPAndroidChart visualizations, and WorkManager reminders.",
    tech: ["Kotlin", "XML", "Android Studio", "RecyclerView", "WorkManager", "MPAndroidChart"],
    implementation: "implemented",
    deployment: {
      state: "unknown"
    },
    links: [
      {
        kind: "github",
        href: "https://github.com/ShafnyHadhy/mindly-personal-wellness-app",
        label: "Source code"
      }
    ],
    contribution: {
      kind: "solo"
    },
    details: [
      {
        heading: "What I built",
        items: [
          "Implemented multi-screen navigation with Android Fragments, Navigation component, and Material UI components.",
          "Saved user logs locally on device using Gson serialization and displayed mood trends with MPAndroidChart.",
          "Scheduled background reminder notifications using Android WorkManager."
        ]
      }
    ]
  },
  {
    id: 9,
    slug: "trekkiemate",
    title: "TrekkieMate",
    context: "Solo project",
    does: "Android travel planner interface translated from Figma prototypes into native Kotlin and XML screens.",
    category: "Mobile App",
    eyebrow: "Android UI",
    problem: "Travel planning screens often crowd itinerary details, destination previews, and actions onto a small mobile viewport.",
    solution: "Designed the mobile flows in Figma and implemented the Android interface in Kotlin using XML layouts, ConstraintLayout, and Material Design components.",
    tech: ["Figma", "Kotlin", "XML", "Android Studio", "Material Design"],
    implementation: "interface",
    deployment: {
      state: "unknown"
    },
    links: [
      {
        kind: "github",
        href: "https://github.com/ShafnyHadhy/trekkieMate-travel-app",
        label: "Source code"
      }
    ],
    contribution: {
      kind: "solo"
    },
    details: [
      {
        heading: "What I built",
        items: [
          "Designed wireframes and high-fidelity mobile screens in Figma before writing Android layouts.",
          "Implemented responsive XML screens in Android Studio with ConstraintLayout, Material components, and Kotlin navigation."
        ]
      }
    ]
  }
]
