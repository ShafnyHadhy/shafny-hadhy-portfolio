import type { CaseStudy } from './models'
import { screenshots } from './screenshots'
import { profile } from './profile'

export const caseStudies: CaseStudy[] = [
  {
    slug: "cocosmart",
    projectId: 4,
    title: "CocoSmart",
    summary: "A coconut plantation management and e-commerce platform, built by a team of five.",
    meta: {
      title: `CocoSmart Case Study | ${profile.name}`,
      description: `CocoSmart, a coconut plantation management and e-commerce platform built by a team of five, with ${profile.name} as Team Lead and Full-Stack Developer.`
    },
    sections: [
      {
        id: "overview",
        label: "Overview",
        text: [
          "CocoSmart brings a marketplace and the management of coconut plantation operations, including their finances, into one web application."
        ],
        facts: [
          ["My role", "Team Lead & Full-Stack Developer"],
          ["Team", "5 members"],
          ["Stack", "React, Node.js, Express, MongoDB, Supabase Storage"]
        ],
        screenshots: [
          screenshots['cocosmart']
        ]
      },
      {
        id: "features",
        label: "What it does",
        text: [
          "The complete platform, built by the team."
        ],
        groups: [
          {
            heading: "Marketplace",
            text: "Customers browse products, fill a cart and place orders. Administrators manage products and orders."
          },
          {
            heading: "Finance",
            text: "Administrators record income and expenses and produce finance reports."
          },
          {
            heading: "Operations",
            text: "Further modules cover plantations, inventory and suppliers, workers and tasks, deliveries and customer feedback."
          }
        ]
      },
      {
        id: "contribution",
        label: "My contribution",
        text: [
          "I led the team and also developed parts of the application. This section covers my own work."
        ],
        groups: [
          {
            heading: "Engineering",
            items: [
              "Aligned the system architecture and database schema across team modules.",
              "Set up the initial authentication; a teammate later wrote or extended most of the current implementation.",
              "Built backend validation connected to RESTful APIs.",
              "Developed marketplace features: product catalogue, cart, checkout and order creation.",
              "Developed the finance module for income, expenses and reports."
            ]
          },
          {
            heading: "Leadership",
            items: [
              "Coordinated the five-member team.",
              "Reviewed pull requests.",
              "Resolved merge conflicts.",
              "Integrated the team’s work."
            ]
          }
        ],
        note: "The platform as a whole was the work of the five-person team."
      },
      {
        id: "engineering",
        label: "Engineering decisions",
        text: [
          "The checkout crosses two modules. I had to keep the order total and the income calculation consistent while the team integrated its work."
        ],
        groups: [
          {
            heading: "Sign-in and roles",
            items: ["Passwords are hashed with bcrypt, and sign-in returns a JSON Web Token.", "Middleware reads the token, and role checks restrict actions such as changing finance records to administrators."]
          },
          {
            heading: "Orders",
            items: ["The server prices each order from the stored products, not from amounts sent by the browser.", "An order is rejected if a product is missing or has too little stock; accepted orders reduce stock."]
          },
          {
            heading: "Keeping finances consistent",
            items: [
              "Creating an expense also creates a linked finance record, and later edits or deletions apply to both.",
              "The finance endpoints refuse to edit or delete those linked records, so changes go through the expense.",
              "After checkout, the margin on the order (price minus cost) is recorded as income.",
              "The finance page filters by type and month, and exports a PDF report for a date range with expenses grouped by category."
            ]
          },
          {
            heading: "Product images",
            items: [
              "Images upload to Supabase Storage; MongoDB keeps their addresses with the product."
            ]
          }
        ]
      },
      {
        id: "status",
        label: "Current status",
        facts: [
          ["Frontend", "Deployed on Vercel"],
          ["Previous backend host", "Railway"]
        ],
        groups: [
          {
            heading: "Known limitations",
            items: [
              "Saving an order and reducing stock are separate writes, not one database transaction. The same applies to an expense and its finance record.",
              "The income entry for an order is a second request from the checkout page, so an order can be saved without it.",
              "I would prioritize a checkout integration test that interrupts the second request, then verify that a retry cannot duplicate income."
            ]
          }
        ]
      }
    ]
  },
  {
    slug: "job-board",
    projectId: 10,
    title: "Job Board SaaS Platform",
    summary: "A REST API and React frontend for a job board, where employers publish jobs and job seekers apply.",
    meta: {
      title: `Job Board SaaS Platform Case Study | ${profile.name}`,
      description: `A Node.js and Express job board API with PostgreSQL full-text search, Prisma, Redis caching, rate limiting and Docker, built by ${profile.name}.`
    },
    sections: [
      {
        id: "overview",
        label: "Overview",
        text: ["I built this personal project to deepen backend fundamentals alongside my day-to-day full-stack work. It focuses on what sits behind a job board: two kinds of user with different permissions, search, and protection against repeated requests.", "I independently developed the frontend, backend, API, database integration and infrastructure."],
        facts: [
          ["My role", "Solo Developer"],
          ["Built", "June–July 2026"],
          ["Stack", "Node.js, Express, PostgreSQL, Prisma, Redis, Docker, JWT; React frontend"]
        ],
        screenshots: [
          screenshots['job-board']
        ]
      },
      {
        id: "features",
        label: "What it does",
        groups: [
          {
            heading: "Anyone",
            text: "Browses open jobs page by page, reads their details and searches titles and descriptions. Without a search term, the API also filters by location and job type."
          },
          {
            heading: "Employers",
            text: "Create and update their company profile, manage their own job listings, review applicants and set the status of each application."
          },
          {
            heading: "Job seekers",
            text: "Apply to open jobs with an optional cover letter and track their applications."
          }
        ]
      },
      {
        id: "engineering",
        label: "Engineering decisions",
        groups: [
          {
            heading: "API design",
            items: [
              "REST routes are grouped by resource: auth, companies, jobs and applications, plus a health check.",
              "The public job list and application lists are paginated: 10 results by default and 50 at most, with total and page counts.",
              "Controllers check required fields and allowed values, and failures return specific status codes such as 400, 403, 404 and 409.",
              "Unknown routes and unhandled errors go through central handlers; stack traces are returned only in development."
            ]
          },
          {
            heading: "Authentication and access",
            items: [
              "Passwords are hashed with bcrypt (cost factor 12), and sign-in returns a JSON Web Token valid for seven days.",
              "A failed sign-in gives the same message whether the email or the password was wrong.",
              "Middleware checks the token and the route’s required role; ownership checks stop employers changing another company’s data."
            ]
          },
          {
            heading: "Data model",
            items: ["The database itself enforces one application per user per job and one company per employer, so a repeat application returns 409.", "Indexes on title, location, status and company give the database alternatives to scanning every listing for a filter. The planner decides when to use them."]
          },
          {
            heading: "Full-text search",
            items: ["Parameterised SQL matches open jobs containing every search word, ranked with ts_rank and backed by a GIN index.", "The GIN index covers the same English text expression used in the query. SQL sorts matches by relevance before applying limit and offset. Prisma loads jobs and companies by ID, then the controller restores that order."]
          },
          {
            heading: "Caching",
            items: [
              "Redis keeps job list responses for five minutes, keyed by the full request URL.",
              "Job writes start a scan for cached listings. Deletion runs at the end of the scan, so invalidation can finish after the response.",
              "A failed cache read passes through to the controller. A failed cache write is logged without preventing a response."
            ]
          },
          {
            heading: "Rate limiting",
            items: [
              "Fixed-window counters in Redis: 10 requests per 15 minutes per IP address for register and sign-in combined, and 5 applications per 15 minutes per user.",
              "Responses carry rate limit headers, and requests over the limit receive 429.",
              "The app trusts one proxy hop, so that per-IP limits see the client’s address behind a hosting proxy.",
              "If Redis returns an error, the limiter lets the request through, favouring availability over strict limiting."
            ]
          },
          {
            heading: "Running it",
            items: [
              "A multi-stage Dockerfile, and Docker Compose for the API, PostgreSQL 16 and Redis 7.",
              "The container starts the Node server. The repository supplies migrations, but the deployed migration procedure is unverified.",
              "Helmet sets security headers, and each request is logged as one JSON entry with its ID, status and duration."
            ]
          }
        ]
      },
      {
        id: "status",
        label: "Current status",
        facts: [
          ["Frontend", "Deployed on Vercel"],
          ["Infrastructure", "The owner confirms CI/CD and automated deployments on Oracle Cloud Infrastructure (OCI). The frontend and API health endpoint returned HTTP 200 on 16 December 2026."]
        ],
        groups: [
          {
            heading: "Known limitations",
            items: [
              "CI checks schema and syntax. I would add behavioral tests for duplicate submissions, permissions and search before extending the release pipeline.",
              "Joining words with AND works for simple terms. PostgreSQL query punctuation can still cause a parse error, so I would use a plain-text parser for ordinary searches.",
              "Location and job type filters are ignored when a search term is given.",
              "The foreign key restricts deletion of jobs with applications. Closing the listing preserves those records.",
              "Company profile changes do not clear cached job lists, which can show old details for up to five minutes.",
              "The health response confirms a running API process. Database and Redis readiness, rollback and release monitoring need separate checks."
            ]
          }
        ],
        note: "The notification model has no dedicated route. Read replicas, a separate search service and background workers appear in scaling notes only."
      }
    ]
  },
  {
    slug: "carebridge",
    projectId: 1,
    source: { kind: "github", label: "Source code", href: "https://github.com/ShafnyHadhy/health_care_appointment-microservices" },
    title: "CareBridge",
    summary: "A team-built healthcare platform with separate services for appointment scheduling and remote consultations.",
    meta: {
      title: `CareBridge Case Study | ${profile.name}`,
      description: `A team-built healthcare microservices platform. Shafny developed the telemedicine service and most of the appointment service.`
    },
    sections: [
      {
        id: "overview",
        label: "Overview",
        text: [
          "CareBridge is a healthcare web application for patient and doctor workflows, appointment scheduling, and remote consultations. Its backend separates these areas into services behind an API gateway."
        ],
        facts: [
          ["My role", "Appointment and telemedicine services"],
          ["Project", "Team project"],
          ["Stack", "React, Node.js, Express, MongoDB, Docker"]
        ]
      },
      {
        id: "features",
        label: "What it does",
        text: [
          "The team platform includes patient and doctor services alongside appointments and telemedicine. The gateway routes frontend requests to the corresponding backend service."
        ],
        groups: [
          {
            heading: "Appointment scheduling",
            text: "Patients can search doctors by specialty, check available slots, book appointments, and view or cancel their bookings."
          },
          {
            heading: "Remote consultations",
            text: "The telemedicine service creates a Jitsi session for an appointment and lets its authorized participants retrieve the meeting link."
          }
        ]
      },
      {
        id: "contribution",
        label: "My contribution",
        text: [
          "I developed the telemedicine service and implemented most of the appointment service. A teammate also contributed to the appointment controller; the wider platform was built by the team."
        ],
        groups: [
          {
            heading: "Appointment service",
            text: "My work covered most of the service. Its API handles appointment booking, slot lookup, status, and cancellation."
          },
          {
            heading: "Telemedicine service",
            text: "I built this service myself. It creates and stores Jitsi meeting links against appointments and checks who may retrieve a session."
          }
        ]
      },
      {
        id: "engineering",
        label: "Engineering decisions",
        groups: [
          {
            heading: "Service communication",
            text: "The Express gateway proxies configured paths to services. For a booking, the appointment controller calls doctor and patient APIs and posts to notifications over HTTP. Those direct calls simplify coordination but introduce a dependency on upstream response times."
          },
          {
            heading: "Appointment records",
            text: "Mongoose stores appointment records in MongoDB, including the patient, doctor, date, time slot, status, and payment state. Compose declares one MongoDB service. Separate models describe each service’s records without establishing physical database isolation."
          },
          {
            heading: "Jitsi sessions",
            text: "Each session is stored against a unique appointment ID. The service generates a Jitsi URL with a random suffix and records an expiry two hours later. A unique appointment reference prevents duplicate sessions. Retrieval checks for a matching doctor, patient or administrator. The timestamp alone cannot end a Jitsi meeting."
          }
        ]
      },
      {
        id: "status",
        label: "Current status",
        text: [
          "The repository includes Docker Compose configuration for running the frontend, gateway, and backend services. A current public deployment or live availability is not confirmed by the available source."
        ]
      }
    ]
  }
]
