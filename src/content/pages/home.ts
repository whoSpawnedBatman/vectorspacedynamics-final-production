import type { PageContent, PageSection } from '../../types/types';

export default {
  "meta": {
    "title": "Custom Software Development in India | Vector Space Dynamics",
    "description": "Vector Space Dynamics builds SaaS products, connects ERP and CRM systems, and uses AI to automate tasks like entering orders and updating stock records."
  },
  "blocks": [
    {
      "kind": "hero",
      "id": "home-title",
      "title": "We build the software your customers use and your business runs on.",
      "copy": [
        "From launching your first digital product to modernising complex operations, Vector Space Dynamics combines custom software development, AI automation and enterprise integration in one engineering team. Every system we build is designed to work with the rest."
      ],
      "image": "home-hero",
      "actions": [
        {
          "label": "Discuss your project",
          "href": "#project-enquiry"
        },
        {
          "label": "Explore our capabilities",
          "href": "#capabilities"
        }
      ],
      "variant": "home",
      "fade": "soft"
    },
    {
      "kind": "split-intro",
      "id": "point-of-view",
      "title": "Knowing what to build is half the engineering.",
      "copy": [
        "Before we recommend custom software, AI automation or a new platform, we examine how your business works and where technology can make a measurable difference.",
        "We identify what to build, what to connect, what to automate and what to leave alone. Every recommendation comes with a reason, and every engineering decision serves a business purpose."
      ]
    },
    {
      "kind": "bento",
      "id": "capabilities",
      "title": "From the interface to the infrastructure.",
      "copy": [
        "We engineer digital products, automate business processes and connect enterprise systems. Across five core capabilities, our expertise covers everything from the platforms your customers interact with to the technology that powers your operations."
      ],
      "action": {
        "label": "Explore all five capabilities",
        "href": "/capabilities"
      },
      "items": [
        {
          "title": "Custom software development",
          "description": "When a spreadsheet becomes your order tracker, approval queue and reporting tool, it’s easy to miss a handoff. We build one place for your team to see what’s waiting, who’s responsible and what happens next.",
          "image": "home-cap-software",
          "action": {
            "label": "Explore custom software",
            "href": "/capabilities/custom-software"
          }
        },
        {
          "title": "AI & Business Process Automation",
          "description": "From processing invoices to qualifying leads, we build AI-powered workflows that handle repetitive tasks, reduce manual errors and keep your team in control of critical decisions.",
          "image": "home-cap-ai",
          "action": {
            "label": "Explore AI automation",
            "href": "/capabilities/ai-and-automation"
          }
        },
        {
          "title": "SaaS Product Development",
          "description": "Launch your SaaS product with the foundations to grow. We engineer everything from user onboarding and subscription billing to analytics and multi-tenant architecture, so your product can evolve alongside your customers.",
          "image": "home-cap-saas",
          "action": {
            "label": "Explore SaaS development",
            "href": "/capabilities/saas-products"
          }
        },
        {
          "title": "ERP & CRM Development and Integration",
          "description": "When a deal closes, your inventory, invoicing and customer records should update automatically. We build and integrate ERP and CRM systems that keep departments connected and reduce manual reconciliation.",
          "image": "home-cap-erp",
          "action": {
            "label": "Explore ERP & CRM solutions",
            "href": "/capabilities/erp-and-crm"
          }
        },
        {
          "title": "Website & Digital Platform Development",
          "description": "A website should do more than look good. We build high-performance websites and customer portals that connect with your CRM, automate enquiries and turn online interactions into measurable business opportunities.",
          "image": "home-cap-web",
          "action": {
            "label": "Explore web development",
            "href": "/capabilities/websites-and-digital-platforms"
          }
        }
      ]
    },
    {
      "kind": "partners",
      "id": "partners-title",
      "title": "Organisations we’ve worked with.",
      "copy": [
        "From delivering software for businesses to collaborating on technology events, hackathons and community initiatives, our work spans industries and institutions."
      ],
      "variant": "row",
      "marks": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]
    },
    // Replace with approved case studies before launch.
    ...(process.env.VSD_SHOW_EXAMPLES === "true" ? [{
      "kind": "projects",
      "id": "selected-work",
      "title": "The problems we solved. The difference we made.",
      "copy": [
        "Explore how we’ve helped businesses launch digital products, automate operations and connect complex systems through custom software engineering."
      ],
      "items": [
        {
          "title": "StockFlow",
          "image": "home-work-01",
          "description": "A centralised inventory management platform connecting purchasing, warehouse operations and sales across multiple locations, giving teams a unified view of stock movement.",
          "category": "ERP & Inventory Management"
        },
        {
          "title": "HireOrbit",
          "image": "home-work-02",
          "description": "A recruitment platform that brings candidate sourcing, interview scheduling and hiring workflows into one workspace for growing recruitment teams.",
          "category": "SaaS Product Development"
        },
        {
          "title": "InvoiceIQ",
          "image": "home-work-03",
          "description": "An intelligent invoice processing system that extracts financial data, validates entries and routes exceptions for human approval.",
          "category": "AI & Business Process Automation"
        }
      ]
    } satisfies Extract<PageSection, { kind: "projects" }>] : []),
    {
      "kind": "media",
      "id": "research-direction",
      "title": "Our ambitions extend beyond Earth.",
      "copy": [
        "We started Vector Space Dynamics with a vision that reaches far beyond the software we build today. Every product we engineer, every system we connect and every problem we solve brings us closer to our long-term ambition of contributing to space exploration through technology."
      ],
      "image": "home-research",
      "position": "right"
    },
    {
      "kind": "enquiry",
      "id": "project-enquiry",
      "title": "Let's talk about your next move.",
      "copy": [
        "Tell us what you're building, improving or trying to solve. We'll review your requirements and come back with a recommended approach and practical next steps."
      ],
      "form": {
        "briefLabel": "Project details",
        "error": "Your enquiry could not be delivered. Please try again later.",
        "note": "A short description is all we need to get started."
      }
    }
  ]
} satisfies PageContent;
