import type { PageContent } from '../../types/types';

export default {
  "meta": {
    "title": "Software Development Services | Vector Space Dynamics",
    "description": "Explore custom software, AI automation, SaaS development, ERP and CRM integration, and websites. Find examples ranging from invoice workflows to customer portals."
  },
  "blocks": [
    {
      "kind": "hero",
      "id": "capabilities-1",
      "title": "Software services that work together.",
      "copy": [
        "Build a new product, automate repetitive work or connect existing systems. Our five engineering services can be delivered individually or together, by one accountable team."
      ],
      "image": "route-cap-overview",
      "actions": [
        {
          "label": "Discuss your project",
          "href": "/contact"
        }
      ],
      "variant": "compact",
      "fade": "soft"
    },
    {
      "kind": "features",
      "id": "capabilities-2",
      "title": "What are you looking to build?",
      "copy": [
        "A website that generates enquiries. A SaaS product customers subscribe to. An ERP system that connects your operations. Explore the software development and automation services behind each of them."
      ],
      "variant": "illustrated",
      "items": [
        {
          "title": "Custom Software Development",
          "description": "Build software around the way your business operates. From internal management tools to customer-facing applications, we develop solutions tailored to your workflows, teams and business requirements.",
          "image": "home-cap-software",
          "action": {
            "label": "Explore custom software development",
            "href": "/services/custom-software-development"
          },
          "examples": [
            "Business management software",
            "Internal tools and admin dashboards",
            "Human resource management systems (HRMS)",
            "Learning management systems (LMS)",
            "Inventory and order management systems",
            "Customer and vendor portals",
            "Workflow and approval systems"
          ]
        },
        {
          "title": "AI & Business Process Automation",
          "description": "Automate repetitive tasks, extract insights from your data and give your team intelligent tools to make faster, more informed decisions.",
          "image": "home-cap-ai",
          "action": {
            "label": "Explore AI & automation",
            "href": "/services/ai-automation"
          },
          "examples": [
            "AI chatbots and virtual assistants",
            "AI agents and autonomous workflows",
            "Document processing and data extraction",
            "Lead qualification and sales automation",
            "Customer support automation",
            "Internal knowledge assistants",
            "Business process automation"
          ]
        },
        {
          "title": "SaaS Product Development",
          "description": "Take your product from concept to commercial launch. We engineer subscription-based platforms with the architecture, billing and infrastructure to support your growth.",
          "image": "home-cap-saas",
          "action": {
            "label": "Explore SaaS development",
            "href": "/services/saas-development"
          },
          "examples": [
            "Minimum viable products (MVPs)",
            "B2B and B2C SaaS platforms",
            "Multi-tenant applications",
            "Subscription-based platforms",
            "White-label software products",
            "Industry-specific SaaS solutions",
            "SaaS administration and analytics dashboards"
          ]
        },
        {
          "title": "ERP & CRM Development",
          "description": "Bring sales, finance, inventory and customer relationships into a connected business environment, giving every department access to the information it needs.",
          "image": "home-cap-erp",
          "action": {
            "label": "Explore ERP & CRM solutions",
            "href": "/services/erp-crm"
          },
          "examples": [
            "Custom ERP systems",
            "Customer relationship management systems",
            "Sales and pipeline management",
            "Procurement management systems",
            "Warehouse and inventory management",
            "Billing and finance automation",
            "Third-party ERP and CRM integrations"
          ]
        },
        {
          "title": "Website & Digital Platform Development",
          "description": "Build a digital presence that attracts customers, generates enquiries and supports your business operations through fast, responsive and search-optimised websites.",
          "image": "home-cap-web",
          "action": {
            "label": "Explore website development",
            "href": "/services/web-development"
          },
          "examples": [
            "Corporate and business websites",
            "E-commerce websites and online stores",
            "Portfolio and personal brand websites",
            "Landing pages and microsites",
            "Booking and reservation platforms",
            "Educational and institutional websites",
            "CMS-based websites",
            "Web applications and customer portals"
          ]
        }
      ]
    },
    {
      "kind": "enquiry",
      "id": "capabilities-3",
      "title": "Have a project in mind?",
      "copy": [
        "Tell us what you're looking to build, improve or automate. We'll help you identify the right technology, define the scope and recommend a practical way forward."
      ],
      "form": {
        "briefLabel": "What are you trying to build?",
        "error": "That did not send. Please try again.",
        "note": "A short description is enough to get started.",
        "submitLabel": "Discuss your project"
      }
    }
  ]
} satisfies PageContent;
