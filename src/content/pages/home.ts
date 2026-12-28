import type { PageContent } from '../../types/types';

export default {
  "meta": {
    "title": "Vector Space Dynamics | Software, AI and ERP in India",
    "description": "One team builds the AI automation, custom software, ERP and CRM systems and digital platforms a business runs on, so the pieces hold together instead of being stitched up later."
  },
  "blocks": [
    {
      "kind": "hero",
      "id": "home-title",
      "title": "Run a bigger business with the team you already have.",
      "copy": [
        "VSD builds the automation, systems and platforms that take manual work off your team: orders, stock and customer records handled by software instead of by whoever remembers. Five capability areas, one team accountable for all of them, and the work judged by whether it still holds up in year two."
      ],
      "image": "home-hero",
      "actions": [
        {
          "label": "Discuss a project",
          "href": "/contact"
        },
        {
          "label": "Explore our work",
          "href": "/selected-work"
        }
      ],
      "variant": "home",
      "fade": "soft"
    },
    {
      "kind": "split-intro",
      "id": "point-of-view",
      "title": "Your team should not be the integration layer between your own systems.",
      "copy": [
        "Most software is designed for an average company that does not exist, so the real work happens around it: in spreadsheets, in inboxes, in the head of the one person who knows the process. We start from how your work actually happens — the orders, the exceptions, the two people holding it together — then build the smallest system that removes the manual part and connect it to everything around it, so decisions stop depending on someone remembering."
      ]
    },
    {
      "kind": "bento",
      "id": "capabilities-title",
      "title": "Whatever is slowing you down, it is one of these five things.",
      "copy": [
        "Most of the work sits where two of them meet: automation reading the data, ERP holding it, a platform showing it. One team builds all five, so the joins have an owner — and we would rather tell you which one you actually need than sell you all five."
      ],
      "action": {
        "label": "See all five in detail",
        "href": "/capabilities"
      },
      "items": [
        {
          "title": "Custom software",
          "description": "One version of the truth instead of five spreadsheets, in tools shaped around how your team already works.",
          "image": "home-cap-software",
          "action": {
            "label": "Replace a spreadsheet",
            "href": "/capabilities/custom-software"
          }
        },
        {
          "title": "AI and automation",
          "description": "The copying, checking and re-keying goes back to your team, with a person deciding wherever a wrong answer would cost you.",
          "image": "home-cap-ai",
          "action": {
            "label": "Automate a workflow",
            "href": "/capabilities/ai-and-automation"
          }
        },
        {
          "title": "SaaS products",
          "description": "Idea to paying customers without rebuilding the product in year two: architecture, billing and onboarding handled by one team.",
          "image": "home-cap-saas",
          "action": {
            "label": "Ship a product",
            "href": "/capabilities/saas-products"
          }
        },
        {
          "title": "ERP and CRM",
          "description": "Pipeline, orders and stock that agree with each other, so nobody spends the end of the month reconciling them by hand.",
          "image": "home-cap-erp",
          "action": {
            "label": "Join up sales and stock",
            "href": "/capabilities/erp-and-crm"
          }
        },
        {
          "title": "Websites and digital platforms",
          "description": "A site that stays fast and easy for your own team to update, so small changes stop turning into invoices.",
          "image": "home-cap-web",
          "action": {
            "label": "Build a platform",
            "href": "/capabilities/websites-and-digital-platforms"
          }
        }
      ]
    },
    {
      "kind": "partners",
      "id": "partners-title",
      "title": "Trusted partners",
      "copy": [
        "The platforms and specialist teams we bring into a project when it needs them, so the coordinating stays with us instead of landing on your team."
      ],
      "variant": "row",
      "marks": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]
    },
    {
      "kind": "projects",
      "id": "selected-work",
      "title": "The work, once the client is happy to be named.",
      "copy": [
        "Every entry follows the same three parts: the situation we walked into, what we built, and what changed afterwards. Nothing goes up without the client's agreement, so what you read here has been checked by the business it happened to."
      ],
      "action": {
        "label": "View all work",
        "href": "/selected-work"
      },
      "items": [
        {
          "title": "Project placeholder 01",
          "image": "home-work-01",
          "description": "Placeholder. A verified record goes here: the client, the situation before we started, what we built, and what changed as a result."
        },
        {
          "title": "Project placeholder 02",
          "image": "home-work-02",
          "description": "Placeholder. Reserved for a custom software or platform build, told the same way: the context, what we built, and a result the client has agreed to publish."
        },
        {
          "title": "Project placeholder 03",
          "image": "home-work-03",
          "description": "Placeholder. Reserved for an AI or automation engagement, with the outcome kept concrete — hours removed, errors reduced, cycle time cut — wherever the client can verify it."
        }
      ]
    },
    {
      "kind": "media",
      "id": "research-direction",
      "title": "Our ambitions extend beyond Earth.",
      "copy": [
        "Today, we build software and AI systems for businesses. Our long-term goal is to bring that engineering experience to space research."
      ],
      "image": "home-research",
      "position": "right"
    },
    {
      "kind": "enquiry",
      "id": "project-enquiry",
      "title": "Tell us what is slowing you down. We will tell you what it would take.",
      "copy": [
        "A short description is enough to start: what the business does, what is still being done by hand, and roughly when you need it fixed. What comes back is questions and a view on the approach — including when the honest answer is that you do not need us."
      ],
      "form": {
        "briefLabel": "What is still being done by hand?",
        "error": "That did not send. Please try again, or email us directly."
      }
    }
  ]
} satisfies PageContent;
