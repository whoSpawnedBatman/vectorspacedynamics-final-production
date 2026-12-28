import type { PageContent } from '../../types/types';

export default {
  "meta": {
    "title": "SaaS Product Development | VSD",
    "description": "VSD designs and builds SaaS products from MVP to production: architecture, multi-tenancy, billing, and the workflows customers keep using."
  },
  "blocks": [
    {
      "kind": "hero",
      "id": "capabilities--saas-products-1",
      "title": "From an idea people want to the first release they pay for.",
      "copy": [
        "We build that release, including the parts founders usually meet late: accounts, billing, onboarding, and the path that keeps customers using it.",
        "The goal is a clean, dependable foundation you can sell on immediately — and extend without throwing away the first year of engineering."
      ],
      "image": "route-cap-saas",
      "actions": [
        {
          "label": "Discuss a project",
          "href": "/contact"
        }
      ],
      "variant": "viewport",
      "fade": "soft"
    },
    {
      "kind": "features",
      "id": "capabilities--saas-products-2",
      "title": "What a first release actually needs.",
      "copy": [
        "The core product gets people interested; these foundations are what make it ready for paying accounts."
      ],
      "variant": "cards",
      "items": [
        {
          "title": "Product architecture",
          "description": "Multi-tenancy, roles, permissions and data model decided once, properly, so adding enterprise customers or new modules in year two is not a rewrite."
        },
        {
          "title": "Billing and plans",
          "description": "Subscriptions, trials, seat changes, upgrades and failed-payment recovery wired cleanly to the plan structure you intend to sell."
        },
        {
          "title": "Onboarding",
          "description": "A focused first session designed so a new account reaches a useful result quickly without needing a hand-holding call or walkthrough demo."
        },
        {
          "title": "Operational tooling",
          "description": "Admin views, account inspection and support screens built early, so helping a paying customer does not require an engineer on standby."
        }
      ]
    },
    {
      "kind": "features",
      "id": "capabilities--saas-products-foundation",
      "title": "Built for year two, not just the demo.",
      "copy": [
        "Good SaaS engineering stays quiet as usage grows. We build the operational habits in before launch day."
      ],
      "variant": "ruled",
      "items": [
        {
          "title": "Tenant isolation and security",
          "description": "Clear access boundaries between customer accounts, secure authentication flows and sensible defaults across APIs and storage."
        },
        {
          "title": "Monitoring and error visibility",
          "description": "Structured logs and alerts around core billing, signup and background jobs so issues surface before customers write in."
        },
        {
          "title": "Staged releases",
          "description": "Preview environments and repeatable deployments so shipping new features weekly stays calm and predictable."
        },
        {
          "title": "Documentation for your next hire",
          "description": "Architecture notes and clean module boundaries so your in-house team can take ownership smoothly when you grow."
        }
      ]
    },
    {
      "kind": "contact-prompt",
      "id": "capabilities--saas-products-3"
    }
  ]
} satisfies PageContent;
