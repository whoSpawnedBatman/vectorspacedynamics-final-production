import type { PageContent } from '../../types/types';

export default {
  "meta": {
    "title": "AI Workflow Automation Services | Vector Space Dynamics",
    "description": "AI workflow automation for invoice processing, lead routing and customer support. See where your team can review, correct or approve each result."
  },
  "blocks": [
    {
      "kind": "hero",
      "id": "capabilities--ai-and-automation-1",
      "title": "AI automation with human review built in.",
      "copy": [
        "We build AI assistants that read invoices, qualify leads and draft replies. Your team decides when a person needs to review the result."
      ],
      "image": "route-cap-ai",
      "actions": [
        {
          "label": "Discuss a workflow",
          "href": "/contact?service=ai-automation"
        }
      ],
      "variant": "viewport",
      "fade": "soft"
    },
    {
      "kind": "features",
      "id": "capabilities--ai-and-automation-2",
      "title": "What can your team hand over to AI?",
      "copy": [
        "Look for tasks you repeat often and decisions you can check against clear rules."
      ],
      "variant": "two",
      "items": [
        {
          "title": "Invoice processing",
          "description": "Extract totals and supplier details, match them to orders and flag discrepancies for a reviewer."
        },
        {
          "title": "Lead qualification",
          "description": "Capture requirements from incoming enquiries and route each lead to the right salesperson."
        },
        {
          "title": "Internal knowledge assistants",
          "description": "Let staff ask questions about policies and check the source behind an answer."
        },
        {
          "title": "Customer support automation",
          "description": "Group similar tickets, draft replies and escalate sensitive requests to a person."
        }
      ]
    },
    {
      "kind": "features",
      "id": "capabilities--ai-and-automation-reliability",
      "title": "Who checks the output?",
      "copy": [
        "We agree which tasks can run automatically, when someone should step in and how to recover from a failed step."
      ],
      "variant": "ruled",
      "items": [
        {
          "title": "Human review checkpoints",
          "description": "High-value approvals, ambiguous documents and unusual totals pause for a quick human sign-off inside a queue designed for fast decisions."
        },
        {
          "title": "Decision history",
          "description": "Choose which approvals, corrections and exceptions to record so reviewers can trace how the workflow handled a request."
        },
        {
          "title": "Recovery after errors",
          "description": "A failed connection can trigger a retry. An unreadable invoice can go to a reviewer with the original file attached."
        },
        {
          "title": "Clear integration boundaries",
          "description": "Workflows plug into the ERP, CRM, inbox or database you already rely on, so your team stays inside the tools they know."
        }
      ]
    },
    {
      "kind": "cta",
      "id": "capabilities--ai-and-automation-3",
      "title": "Which task takes up your team’s week?",
      "copy": [
        "Describe one repetitive task, how often it happens and what would make you pause for a second opinion."
      ],
      "action": {
        "label": "Discuss a workflow",
        "href": "/contact?service=ai-automation"
      }
    }
  ]
} satisfies PageContent;
