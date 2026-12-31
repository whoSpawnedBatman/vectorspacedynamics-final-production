import type { PageContent } from '../../types/types';

export default {
  "meta": {
    "title": "SaaS Product Development | Vector Space Dynamics",
    "description": "Scope your SaaS MVP with Vector Space Dynamics. Explore customer onboarding, multi-tenant workspaces, subscription billing and tools for your support team."
  },
  "blocks": [
    {
      "kind": "hero",
      "id": "capabilities--saas-products-1",
      "title": "SaaS development from MVP to paid plans.",
      "copy": [
        "We build subscription products around the first task your customers need to complete, from signing up to inviting their team and choosing a plan."
      ],
      "image": "route-cap-saas",
      "actions": [
        {
          "label": "Discuss your SaaS product",
          "href": "/contact?service=saas-development"
        }
      ],
      "variant": "viewport",
      "fade": "soft"
    },
    {
      "kind": "features",
      "id": "capabilities--saas-products-2",
      "title": "What belongs in your first release?",
      "copy": [
        "Follow one customer from sign-up to the moment they get value. Build that journey first."
      ],
      "variant": "cards",
      "items": [
        {
          "title": "A focused MVP",
          "description": "Test the core task with early users before committing to a longer feature list."
        },
        {
          "title": "Team workspaces",
          "description": "Give each business its own data, roles and invitations in a shared application."
        },
        {
          "title": "Plans and subscriptions",
          "description": "Handle trials, upgrades, renewals and failed payments so customers can manage their own plans."
        },
        {
          "title": "Admin and analytics",
          "description": "See where users stop during onboarding and give support staff tools to resolve account issues."
        }
      ]
    },
    {
      "kind": "features",
      "id": "capabilities--saas-products-foundation",
      "title": "How the product grows after launch",
      "copy": [
        "As new customers join, your team needs to spot issues early and release changes without disrupting existing accounts."
      ],
      "variant": "ruled",
      "items": [
        {
          "title": "Tenant isolation and security",
          "description": "Clear access boundaries between customer accounts, secure authentication flows and sensible defaults across APIs and storage."
        },
        {
          "title": "Monitoring and error visibility",
          "description": "Track sign-up, subscription and payment failures so support staff can investigate a specific customer issue."
        },
        {
          "title": "Staged releases",
          "description": "Test a release in a preview environment and agree how to roll back if a change affects existing accounts."
        },
        {
          "title": "Documentation for your next hire",
          "description": "Architecture notes and clean module boundaries so your in-house team can take ownership smoothly when you grow."
        }
      ]
    },
    {
      "kind": "cta",
      "id": "capabilities--saas-products-3",
      "title": "What should your first customer be able to do?",
      "copy": [
        "Describe the first task your product should solve, who will pay for it and what you want to test before launch."
      ],
      "action": {
        "label": "Discuss your SaaS product",
        "href": "/contact?service=saas-development"
      }
    }
  ]
} satisfies PageContent;
