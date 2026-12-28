import type { PageContent } from '../../types/types';

export default {
  "meta": {
    "title": "Capabilities | AI, Software, SaaS, ERP and Platforms",
    "description": "One team delivers all five: AI and automation, custom software, SaaS products, ERP and CRM systems, and digital platforms, designed to work as one system rather than five separate purchases."
  },
  "blocks": [
    {
      "kind": "hero",
      "id": "capabilities-1",
      "title": "Five areas of work. One team behind all of them.",
      "copy": [
        "AI and automation, custom software, SaaS products, ERP and CRM, and digital platforms. Which one a problem needs is a technical decision; what breaks if we get it wrong comes first."
      ],
      "image": "route-cap-overview",
      "actions": [
        {
          "label": "Discuss a project",
          "href": "/contact"
        }
      ],
      "variant": "compact",
      "fade": "soft"
    },
    {
      "kind": "features",
      "id": "capabilities-2",
      "title": "Find your situation.",
      "copy": [
        "These five are written the way clients describe them, not the way agencies do. One of them is probably yours."
      ],
      "variant": "illustrated",
      "items": [
        {
          "title": "Someone re-types the same data between two systems.",
          "description": "We build the workflow that reads, extracts and routes it, with a checkpoint wherever a wrong answer would cost you. The model is the smallest part of it; the handling around it is the work.",
          "image": "home-cap-ai",
          "action": {
            "label": "AI and automation",
            "href": "/capabilities/ai-and-automation"
          }
        },
        {
          "title": "The business runs on a spreadsheet three people understand.",
          "description": "We turn it into an internal tool with jobs, approvals and one version of the truth, shaped around how the team already works so nobody has to relearn their job.",
          "image": "home-cap-software",
          "action": {
            "label": "Custom software",
            "href": "/capabilities/custom-software"
          }
        },
        {
          "title": "You have a product idea and customers waiting to pay for it.",
          "description": "We build the first release worth charging for: accounts, billing, onboarding and the path that keeps people using it past week three.",
          "image": "home-cap-saas",
          "action": {
            "label": "SaaS products",
            "href": "/capabilities/saas-products"
          }
        },
        {
          "title": "Sales and operations keep different versions of the same customer.",
          "description": "We implement and customise the system that makes pipeline, orders and stock agree with each other, without rebuilding your process around the software.",
          "image": "home-cap-erp",
          "action": {
            "label": "ERP and CRM",
            "href": "/capabilities/erp-and-crm"
          }
        },
        {
          "title": "Your site has to keep working after the visitor clicks.",
          "description": "Portals, platforms and marketing sites engineered for speed and for whoever maintains them next, because that is where most of these quietly fail.",
          "image": "home-cap-web",
          "action": {
            "label": "Websites and digital platforms",
            "href": "/capabilities/websites-and-digital-platforms"
          }
        }
      ]
    },
    {
      "kind": "enquiry",
      "id": "capabilities-3",
      "title": "Start with the one problem that costs you the most.",
      "copy": [
        "Describe the process that is slowing you down. If a different area of the business is the real problem, we will tell you before you spend anything."
      ],
      "form": {
        "briefLabel": "What are you trying to build?",
        "error": "That did not send. Please try again."
      }
    }
  ]
} satisfies PageContent;
