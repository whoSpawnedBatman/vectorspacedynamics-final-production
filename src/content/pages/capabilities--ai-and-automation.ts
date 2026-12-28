import type { PageContent } from '../../types/types';

export default {
  "meta": {
    "title": "AI and Automation — Intelligent Workflows | VSD",
    "description": "VSD builds AI-powered workflows and intelligent automation for real business processes, with clear scope on where automation pays off."
  },
  "blocks": [
    {
      "kind": "hero",
      "id": "capabilities--ai-and-automation-1",
      "title": "Automate the work nobody wants to own.",
      "copy": [
        "We build the workflow that reads, extracts, checks and routes the work, with a person still deciding wherever a wrong answer would cost you.",
        "The model is usually the smallest part of the build. Most of the value comes from clean inputs, clear exception queues, audit logs and knowing exactly where automation should stop."
      ],
      "image": "route-cap-ai",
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
      "id": "capabilities--ai-and-automation-2",
      "title": "Where automation usually pays off first.",
      "copy": [
        "Each of these replaces something a person is doing by hand between two systems today — without asking your team to trust a black box."
      ],
      "variant": "two",
      "items": [
        {
          "title": "Document and data extraction",
          "description": "Invoices, forms, emails and scans turned into clean, validated records in the right system, instead of a person retyping line items and catching formatting errors later."
        },
        {
          "title": "Workflow routing",
          "description": "Rules and checkpoints that send each case to the right person or system, with missing fields, edge cases and low-confidence matches flagged clearly rather than buried."
        },
        {
          "title": "Answers from your own records",
          "description": "A search that answers from your policies, contracts and operational documents and cites the exact source, so every answer can be verified before anyone acts on it."
        },
        {
          "title": "Model-backed first drafts",
          "description": "Quotes, customer replies and internal summaries drafted from your own templates and past work, ready for a person to review and approve before they leave the building."
        }
      ]
    },
    {
      "kind": "features",
      "id": "capabilities--ai-and-automation-reliability",
      "title": "Built to be supervised, not hoped for.",
      "copy": [
        "A workflow that works nine times out of ten still creates a mess if the tenth failure goes unnoticed. We engineer the guardrails alongside the automation."
      ],
      "variant": "ruled",
      "items": [
        {
          "title": "Human review checkpoints",
          "description": "High-value approvals, ambiguous documents and unusual totals pause for a quick human sign-off inside a queue designed for fast decisions."
        },
        {
          "title": "Full audit trails",
          "description": "Every input, extracted field, rule triggered and override is logged so you can trace why a record ended up where it did months later."
        },
        {
          "title": "Graceful failure handling",
          "description": "When an external API times out or a file arrives unreadable, the step retries safely or alerts the right owner instead of silently dropping work."
        },
        {
          "title": "Clear integration boundaries",
          "description": "Workflows plug into the ERP, CRM, inbox or database you already rely on, so your team stays inside the tools they know."
        }
      ]
    },
    {
      "kind": "contact-prompt",
      "id": "capabilities--ai-and-automation-3"
    }
  ]
} satisfies PageContent;
