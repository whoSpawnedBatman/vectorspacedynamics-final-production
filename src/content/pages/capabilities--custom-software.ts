import type { PageContent } from '../../types/types';

export default {
  "meta": {
    "title": "Custom Software Development | Vector Space Dynamics",
    "description": "Plan a custom dashboard, HR system or customer portal with Vector Space Dynamics. See how we handle permissions, data migration and handover."
  },
  "blocks": [
    {
      "kind": "hero",
      "id": "capabilities--custom-software-1",
      "title": "Custom software built around your business.",
      "copy": [
        "We build order trackers, approval tools and customer portals that follow your business rules and connect to the software you already use."
      ],
      "image": "route-cap-software",
      "actions": [
        {
          "label": "Discuss your project",
          "href": "/contact?service=custom-software-development"
        }
      ],
      "variant": "viewport",
      "fade": "soft"
    },
    {
      "kind": "features",
      "id": "capabilities--custom-software-2",
      "title": "What would you like to manage in one place?",
      "copy": [
        "Start with the work that moves between teams. Here are four ways to give everyone the information they need."
      ],
      "variant": "two",
      "items": [
        {
          "title": "Orders and inventory",
          "description": "Track orders from purchase to dispatch. Flag stock shortages before a team promises delivery."
        },
        {
          "title": "HR and training systems",
          "description": "Manage onboarding, leave approvals and training records. Give managers a view of outstanding tasks."
        },
        {
          "title": "Customer and vendor portals",
          "description": "Let customers check progress and suppliers upload documents without chasing updates by email."
        },
        {
          "title": "Internal tools and dashboards",
          "description": "Route requests to the right reviewer and show who approved each change, when and why."
        }
      ]
    },
    {
      "kind": "features",
      "id": "capabilities--custom-software-ownership",
      "title": "How we move your team onto the new system",
      "copy": [
        "We map one real job, test it with your team and use the exceptions you uncover to shape the next release."
      ],
      "variant": "ruled",
      "items": [
        {
          "title": "Roles, approvals and history",
          "description": "Decide who can submit, review and approve changes. Keep a record of key decisions for managers and finance."
        },
        {
          "title": "Structured data migration",
          "description": "Legacy spreadsheets and exports are cleaned, reconciled and moved in with clear fallback checks before the old process is retired."
        },
        {
          "title": "Clear integrations",
          "description": "Define what accounting tools, ERP systems and customer portals exchange and which system owns each record."
        },
        {
          "title": "Documentation and handover",
          "description": "Setup notes, source code and operating instructions help your engineers maintain the system after launch."
        }
      ]
    },
    {
      "kind": "cta",
      "id": "capabilities--custom-software-3",
      "title": "Where does work get stuck?",
      "copy": [
        "Tell us how a request moves through your team today, who approves it and where people have to enter the same details twice."
      ],
      "action": {
        "label": "Discuss your project",
        "href": "/contact?service=custom-software-development"
      }
    }
  ]
} satisfies PageContent;
