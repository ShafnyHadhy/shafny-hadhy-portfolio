import type { Screenshot } from './models'

export const screenshots = {
  "job-board": {
    src: "/work/job-board.png",
    alt: "Job Board SaaS Platform browse jobs page with job title and location search, work-type filters, and opening cards",
    caption: "Browse jobs",
    width: 1366,
    height: 768
  },
  revolve: {
    src: "/work/revolve.webp",
    alt: "Revolve product lifecycle application interface",
    caption: "Revolve",
    width: 1440,
    height: 900
  },
  cocosmart: {
    src: "/work/cocosmart.webp",
    alt: "CocoSmart landing page: navigation bar above a coconut palm banner with Shop Now and Learn More buttons",
    caption: "Landing page",
    width: 1440,
    height: 900
  }
} satisfies Record<string, Screenshot>
